/* Roland V-80HD menu, from the Reference Manual (pages 113 to 162). Used by the guide and by the practice panel.
   = number|Category|page|what       > Submenu name(s), split by ;|page
   - Name|values|what|page|only when Item=a,b&Other=c (! = asks before it runs)     + Name... belongs to the ENTER item above it
   values: a,b*,c (* = default)   ~a (no default printed, this is what the manual's picture shows)   r:min:default:max:step:unit (min INF = silent, default ~x or empty)
   BY:Item:TABLE (the choices depend on that item)   ENTER   EXEC   INFO:text */
{
const N=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)),L=(a,b,f)=>N(a,b,f).join('\n'),J=(a,b,f)=>N(a,b,f).join(',');
const d=(s,v)=>s.split(',').map(x=>x==v?x+'*':x).join(','),s=(l,v)=>l.split(',').map(x=>x==v?'~'+x:x).join(',');
const OO='OFF,ON',OF='~OFF,ON',ON='OFF,~ON',DE='Disable,Enable',DEn='Disable,~Enable',C8='White,Yellow,Cyan,Green,Magenta,Red,Blue,Black,Custom';
const HS=J(1,4,i=>'HDMI '+i)+','+J(1,4,i=>'SDI '+i),ST=J(1,32,i=>'Still '+i),INP=J(1,16,i=>'Input '+i),SRC=HS+','+ST+',V.Player/SRT In,'+INP,ASN=HS+','+ST+',V.Player/SRT In,Stream&Record Status 1,Stream&Record Status 2,Date&Time,N/A';
const BUS='Program,Sub Program,Preview,AUX 1,AUX 2,DSK Source,Multi-View,Input-View 1,Input-View 2,Quad-View';
const AI='Audio In 1,Audio In 2,Audio In 3/4,USB In,Bluetooth In,Audio Player',AIN=AI+','+HS+',V.Player/SRT In',AL=[...AI.split(','),...N(1,4,i=>'HDMI In '+i),...N(1,4,i=>'SDI In '+i),'Video Player/SRT In'],AO='Main Bus,AUX 1 Bus,AUX 2 Bus,USB Out,Stream&Record',A3='Main Bus,AUX 1 Bus,AUX 2 Bus';
const RAT='1.00:1,1.12:1,1.25:1,1.40:1,1.60:1,1.80:1,2.00:1,2.50:1,3.20:1,4.00:1,5.60:1,8.00:1,16.0:1,INF:1',T4='r:0::4:.1:sec',LV='r:INF::10:.1:dB',SEC='Off,'+J(1,120,i=>i+' sec'),PAT='Off,Color Bars 75%,Color Bars 100%,Ramp,Step,Hatch,Diamond,Circle,Color Bars 75%-SP,Color Bars 100%-SP,Ramp-SP,Step-SP,Hatch-SP';
const MEM=J(1,32,i=>`${i}: MEMORY${i}`),MAC=J(1,100,i=>`${i}: MACRO${i}`),PTS='Dry,~Pre Fader,Post Fader';
/* ---------- what a foot switch, a GPI, a key or a pad can do ---------- */
const NR='Normal,Reverse',cam='Mode,Pan Left,Pan Right,Tilt Down,Tilt Up,Zoom Wide (Slow),Zoom Wide (Fast),Zoom Tele (Slow),Zoom Tele (Fast),Focus Near,Focus Far,Auto Focus,Auto Exposure,'+J(1,100,i=>`Preset ${i} Recall`),GP='Select Next Content,'+J(1,124,i=>'Select Content '+i)+',Hide Front Contents,Hide Background Contents,ON AIR Switch',YS=J(0,99,i=>'Scene Recall A'+String(i).padStart(2,0))+','+J(0,99,i=>'Scene Recall B'+String(i).padStart(2,0)),GPO=J(1,16,i=>'GPO '+i),M32=J(1,32,i=>'Memory '+i),M100=J(1,100,i=>'Macro '+i);
const CTL={'N/A':'','PGM Channel Select':SRC,'PST Channel Select':SRC,'AUX 1 Channel Select':SRC,'AUX 2 Channel Select':SRC,...Object.fromEntries(N(1,16,i=>[`Input ${i} Assign`,ASN])),'Still Output':ST,'Video Player Output':'','PinP&Key 1 Source':SRC,'PinP&Key 2 Source':SRC,'DSK Source':SRC,
 'Button Control':'CUT Button,AUTO Button,TRANSITION Button,SPLIT 1 Button,SPLIT 2 Button,PinP&KEY 1 PVW Button,PinP&KEY 2 PVW Button,PinP&KEY 1 PGM Button,PinP&KEY 2 PGM Button,DSK PVW Button,DSK PGM Button,'+J(1,8,i=>'Assignable Pad '+i),
 'Audio Input Mute':AIN,'Audio Output Mute':AO,'Audio Input Solo':AIN,'Audio Output Solo':A3,'Voice Changer':'Audio In 1,Audio In 2','Auto Mixing':'','Reverb (Momentary)':'','Reverb (Alternate)':'','Output Fade':'','Load Memory':M32,'Input Scan':NR,'Scene Memory Scan':NR,'PinP&Key 1 Scan':NR,'PinP&Key 2 Scan':NR,'DSK Scan':NR,'Macro Execute':M100,Sequencer:'Mode On/Off,Next,Previous,Auto Sequence','GPO (One Shot)':GPO,'GPO (Alternate)':GPO,'Camera Control':cam,'Graphics Presenter':GP,'Yamaha Mixer Control':'Control,'+YS};
const EXP={'N/A':'','Video Fader':'Fade,Cut','Still Output':ST,'Video Player Output':'','Audio Input Level':AIN,'Audio Output Level':AO,'Voice Changer':J(1,2,i=>`Audio In ${i} Pitch,Audio In ${i} Formant,Audio In ${i} Mix`),'Reverb Level':''};
const PAD={'N/A':{'N/A':''},Video:{Freeze:'','Input Assign':INP,'Still Output':ST,'Video Player Output':'','PinP&Key 1 Source':SRC,'PinP&Key 2 Source':SRC,'DSK Source':SRC},
 Audio:{'Input Mute':AIN,'Output Mute':AO,'Input Solo':AIN,'Output Solo':A3,'HPF On/Off':AIN,'Echo Canceller':'Audio In 1,Audio In 2','Anti-Feedback':'Audio In 1,Audio In 2','Noise Gate':AIN,'De-Esser':'Audio In 1,Audio In 2','Input Compressor':AIN,'Input Equalizer':AIN,'Output Equalizer':AO,'Output GEQ':A3,'Voice Changer':'Audio In 1,Audio In 2','Auto Mixing':'Setup,Switch','Reverb (Momentary)':'','Reverb (Alternate)':'','Output Comp/Limit':A3,'Loudness AGC':'','Adaptive NR':''},
 'Scene Memory':{'':M32},Macro:{'':M100},Sequencer:{Sequencer:'On/Off,Auto Sequence'},'Auto Switching':{'Auto Switching':'','Beat Sync Tap':'','Input Scan':NR,'Scene Memory Scan':NR,'PinP&Key 1 Scan':NR,'PinP&Key 2 Scan':NR,'DSK Scan':NR},
 Control:{'External Rec Control':'','GPO (One Shot)':GPO,'GPO (Alternate)':GPO,'Camera Control':cam+','+J(1,8,i=>`Camera ${i} Select`)},'Stream&Record':{'':'Setup,Start/Stop,Safety Image'},'Video Player/SRT In':{'':'Setup,Start/Pause/Stop'},System:{'Effects Transition Sync':'','Bluetooth Control':'','Panel Operation':'A/B,PGM/PST,Dissolve,PGM/PST(16)'},'Audio Player':{},'Graphics Presenter':{'Graphics Presenter':GP},'Yamaha Mixer Control':{'Yamaha Mixer Control':'','Scene Recall':YS.replace(/Scene Recall /g,'')}};
const T1=o=>(a=>{const l=o[a];return l?l.split(','):['---']});
const TABLE={CTL:T1(CTL),EXP:T1(EXP),PADF:a=>{const k=Object.keys(PAD[a]||{}).filter(Boolean);return k.length?k:['---']},PADV:(f,c)=>{const l=(PAD[c]||{})[f=='---'?'':f];return l?l.split(','):['---']}};
/* ---------- blocks that come back ---------- */
const PIC=(p,a,b,v,w='',c='',q='Its picture')=>['Brightness|How light the picture is.','Contrast|Difference between light and dark.','Saturation|Strength of the colours.'].map(x=>{const [n,t]=x.split('|');return `- ${n}|r:${a}:${v}:${b}:1:|${t}|${p}${w?'|'+w:''}`}).join('\n'),RGB=(p,v,w='')=>['Red','Green','Blue'].map(n=>`- ${n}|r:-64:${v}:63:1:|${n} level.|${p}${w?'|'+w:''}`).join('\n');
const EQ=(p,n='Equalizer')=>`
- ${n}|OFF,ON|Turns the four-band tone control on.|${p}
- Hi Gain|r:-12::12:.1:dB|More or less of the high band.|${p}
- Hi Freq|r:1000::20000:1:Hz|Centre of the high band.|${p}
- Hi-Mid Gain|r:-12::12:.1:dB|More or less of the high-middle band.|${p}
- Hi-Mid Freq|r:20::20000:1:Hz|Centre of the high-middle band.|${p}
- Hi-Mid Q|r:.5::16:.1:|Width of the high-middle band.|${p}
- Lo-Mid Gain|r:-12::12:.1:dB|More or less of the low-middle band.|${p}
- Lo-Mid Freq|r:20::20000:1:Hz|Centre of the low-middle band.|${p}
- Lo-Mid Q|r:.5::16:.1:|Width of the low-middle band.|${p}
- Lo Gain|r:-12::12:.1:dB|More or less of the low band.|${p}
- Lo Freq|r:20::2000:1:Hz|Centre of the low band.|${p}`;
const COMP=(p,x='',t='',w='')=>`
- ${x}Threshold|r:-50:${t}:0:1:dB|Sound above this level is compressed.|${p}${w}
- ${x}Ratio|${RAT}|How strongly it is compressed. 1.00:1 does nothing.|${p}${w}
- ${x}Attack|r:0::100:.1:msec|Time before the compression starts.|${p}${w}
- ${x}Release|r:30::5000:10:msec|Time before the compression stops again.|${p}${w}
- ${x}Makeup Gain|r:-40::40:1:dB|Final volume after the compressor.|${p}${w}`;
const DLY=p=>`- Delay|r:0:~0:500:.1:msec|Delays the sound.|${p}`;
/* one audio input. a = page, b = page of the effects, c = page of the filter and the tone control */
const CH=(a,b,c,k)=>`${k=='mic'?`- Analog Gain|r:0:~0:68:1:dB|Sensitivity of the input, before the sound becomes digital. Set this first.|${a}
`:k=='emb'?`- Embedded Audio Channel|~1/2,3/4,5/6,7/8|Which pair of sound channels in the video signal is used.|${a}
`:''}- Digital Gain|r:-42:~0:42:.1:dB|Extra gain after the sound has become digital.|${a}
- Input Level|r:INF:~0:10:.1:dB|Volume of this input.${k=='mic'?' The AUDIO INPUT LEVEL knob does the same.':''}|${a}
- Input Mute|${OF}|Silences the input for a while.|${a}
${k=='mic'?`- Phantom +48V|${OF}|Feeds +48 V to a condenser microphone through the XLR connector.|${a}
- Pan|Left,~Center,Right|Places the sound left or right. You can stop anywhere in between; the manual does not print those values.|${a}|Stereo Link=OFF
- Stereo Link|${OO}|Makes AUDIO IN 1 and 2 one stereo pair. AUDIO IN 2 takes over the settings of 1, and phantom power goes off.|${a}`:`- Mono|~Off,L Only,R Only,LR Mix|Makes the stereo sound mono: the left channel, the right channel or both mixed.|${a}`}
- Solo|${OF}|You hear only the inputs with solo on, and only in the headphones.|${a}
${DLY(a)}
- Reverb Send|r:0:~0:127:1:|How much of this input goes to the reverb.|${a}
- Main Bus: Send|${ON}|Sends this input to the main mix.|${a}
${L(1,2,i=>`- AUX ${i} Bus: Send Level|r:INF:~INF:10:.1:dB|How much of this input goes to AUX ${i}.${k=='emb'||k=='vp'?' Works when Auto Send (Video) of that bus is OFF.':''}|${a}
- AUX ${i} Bus: Send Point|${PTS}|Dry is the untouched sound. Pre Fader has the effects but ignores Input Level. Post Fader follows Input Level.|${a}`)}
${k=='mic'?`- Echo Canceller|${OF}|Suppresses the echo that web conferences with a loudspeaker and microphone can have.|${a}
- Echo Canceller: Depth|r:1:~5:10:1:|Strength of the echo canceller.|${a}
- Anti Feedback|${OF}|Suppresses audio feedback.|${a}
`:''}- Effect Preset|Default*,Meeting,Interview,Ambient Mic,Windy Field|Ready-made settings of the high-pass filter, compressor and equalizer. Choosing one overwrites those settings.|${a}
- Noise Gate|${OF}|Removes sound below the threshold, such as hiss in the pauses.|${a}
- Noise Gate: Threshold|r:-80:~-48:0:1:dB|Sound below this level is removed.|${a}
- Noise Gate: Release|r:30::5000:10:msec|How long the sound takes to die away.|${a}
${k=='mic'?`- De-Esser|${OO}|Softens sharp "s" sounds.|${b}
- De-Esser: Sens|r:0::100:1:|How easily those sounds are detected.|${b}
- De-Esser: Depth|r:0::100:1:|How strongly they are reduced.|${b}
`:''}- Compressor|${OO}|Makes the difference between loud and soft smaller.|${b}${COMP(b,'Compressor: ')}
- High Pass Filter|${OO}|Cuts off low sound that you do not need.|${c}
- High Pass Filter: Frequency|r:20::1000:1:Hz|Sound below this frequency is cut.|${c}${EQ(c)}${k=='mic'?`
- Voice Changer|${OF}|Changes the pitch or character of a voice.|${b}
- Voice Changer: Pitch|r:-12:~12:12:1:+|Pitch in semitones. 0 is the original.|${b}
- Voice Changer: Formant|r:-10:~4:10:1:+|Lower sounds more masculine, higher more feminine. 0 is the original.|${b}
- Voice Changer: Robot|${OF}|Holds the voice at one pitch, like a robot.|${b}
- Voice Changer: Mix|r:0:~100:100:1:|0 is the plain voice, 100 only the changed voice.|${b}`:''}`;
const GEQ=(p,l)=>`- GEQ|ENTER|Opens the graphic equalizer with 15 bands.|${p}
+ GEQ|${OO}|Turns the graphic equalizer on.|${p}
+ All Flat|EXEC|Sets all bands to 0.0 dB.|${p}
${['25Hz','40Hz',l,'100Hz','160Hz','250Hz','400Hz','630Hz','1kHz','1.6kHz','2.5kHz','4kHz','6.3kHz','10kHz','16kHz'].map(f=>`+ ${f}|r:-15::15:.1:dB|Raises or lowers this band.|${p}`).join('\n')}`;
const CL=(p,t)=>`
- Compressor/Limiter|${OO}|Turns the compressor or limiter on.|${p}
- Compressor/Limiter: Type|Compressor,Limiter|A compressor evens out loud and soft. A limiter keeps the sound below the threshold.|${p}${COMP(p,'Compressor: ',t)}
- Limiter: Threshold|r:-40::0:1:dB|The sound is held below this level.|${p}`;
const CHR=(p,w)=>`
- Chroma: Color|Green,~Blue|The colour to remove. For any other colour, use the Chroma Sampling Marker.|${p}|${w}
- Chroma: Hue Width|r:-30:~0:30:1:|How wide a range of hues is removed.|${p}|${w}
- Chroma: Hue Fine|r:0::360:1:|Moves the centre of that hue range.|${p}|${w}
- Chroma: Saturation Width|r:-128:~0:127:1:|How wide a range of saturation is removed.|${p}|${w}
- Chroma: Saturation Fine|r:0:~0:255:1:|Moves the centre of the saturation range.|${p}|${w}
- Chroma: Value Width|r:-128:~0:127:1:|How wide a range of brightness is removed.|${p}|${w}
- Chroma: Value Fine|r:0:~0:255:1:|Moves the centre of the brightness range.|${p}|${w}
- Chroma: Despill|${ON}|Removes the spill of the key colour near the edges.|${p}|${w}
- Chroma Sampling Marker|ENTER|Puts a marker on the picture, so you can point at the colour to remove. See page 45.|${p}|${w}`;
const EDIT=(n,p,w)=>`- ${n}: Edit|ENTER|Sets your own colour, for when the colour above is Custom.|${p}${w?'|'+w:''}`;
const ENC=(p,w)=>`
- Target Bitrate: Video|r:1000:~6000:20000:100:kbps|Quality of the streamed picture.|${p}|${w}
- Target Bitrate: Audio|32,48,64,96,~128,160,192,224,256|Quality of the streamed sound.|${p}|${w}
- Video Rec|${ON}|Also records an MP4 file.|${p}|${w}
- Browse Video Files|ENTER|Shows the recorded video files.|${p}|${w}
- Audio Rec|${ON}|Also records a WAV file.|${p}|${w}
- Browse Audio Files|ENTER|Shows the recorded sound files.|${p}|${w}
- Encode Profile|~High,Main,Baseline|Profile used to encode the video.|${p}|${w}
- Encode Mode|~Resolution,Motion|Resolution suits presentations. Motion suits sports and games.|${p}|${w}
- Safety Delay|Off,${J(5,60,i=>i+' sec')}|Holds the stream back this long, so you can cover something that goes wrong.|${p}|${w}
- Import Still Image|EXEC|Loads the picture that is shown when you use the safety delay.|${p}|${w}
- File Name|INFO:|File used as the safety picture.|${p}|${w}`;
const CAT=t=>Object.keys(t).map((x,i)=>i?x:'~'+x).join(','),ASG=(h,t,p,w)=>`- ${h}Category|${CAT(t=='EXP'?EXP:CTL)}|Kind of job.|${p}${w}
- ${h}Value|BY:${h}Category:${t}|The exact job.|${p}${w}`;
const MV=(n,w,p)=>['Multi-View','Input-View 1','Input-View 2','Quad-View'].map(v=>`- ${n}: ${v}|${OO}|${w} in the ${v}.|${p}`).join('\n');
/* the locks: menu line|what it locks */
const LK=['All|Everything','PGM/A All|The whole PGM/A row',...N(1,8,i=>`PGM/A ${i} Button|PGM/A ${i}`),'PST/B All|The whole PST/B row',...N(1,8,i=>`PST/B ${i} Button|PST/B ${i}`),'TRANSITION Button|TRANSITION','CUT Button|CUT','AUTO Button|AUTO','Video Fader|The fader','INPUT ASSIGN Button|INPUT ASSIGN','MODE All|MODE and the eight buttons it controls','MODE Button|MODE','AUX 1 Button|The eight buttons, when MODE is on AUX 1','AUX 2 Button|The eight buttons, when MODE is on AUX 2','MEMORY Button|The memory buttons','MACRO Button|The macro buttons','SPLIT All|All of SPLIT','SPLIT 1 Button|SPLIT 1','SPLIT 2 Button|SPLIT 2','PGM/A-CENTER|The PGM/A-CENTER knob','PST/B-CENTER|The PST/B-CENTER knob',
 ...N(1,2,n=>['All|All controls','POSITION H Knob|POSITION H','POSITION V Knob|POSITION V','SOURCE Button|SOURCE','PVW Button|PVW','PGM Button|PGM'].map(x=>`PinP&Key ${n} ${x} of PinP & KEY ${n}`)).flat(),...['All|All controls','LEVEL Knob|LEVEL','GAIN Knob|GAIN','SOURCE Button|SOURCE','PVW Button|PVW','PGM Button|PGM'].map(x=>`DSK ${x} of the DSK`),
 'ASSIGNABLE PADS All|All pads and their SETUP button','ASSIGNABLE PADS SETUP Button|SETUP of the pads',...N(1,8,i=>`ASSIGNABLE PAD ${i}|Pad ${i}`),'AUDIO MIXER All|The whole audio mixer','AUDIO MIXER SETUP Button|SETUP of the audio mixer','Input Knob 1|AUDIO INPUT LEVEL 1','Input Knob 2|AUDIO INPUT LEVEL 2','Input Knob 3/4|AUDIO INPUT LEVEL 3/4','Input Knob USB IN|AUDIO INPUT LEVEL USB IN','Output Knob AUX 1|The AUX 1 knob','Output Knob AUX 2|The AUX 2 knob','Output Knob MAIN|The MAIN knob','MONITOR All|All MONITOR buttons',...N(1,4,i=>`MONITOR ${i} Button|MONITOR ${i}`),'CAPTURE IMAGE Button|CAPTURE IMAGE','AUDIO LEVEL Button|AUDIO LEVEL','OUTPUT FADE Button|OUTPUT FADE','SEQUENCER All|The whole sequencer block','SEQUENCER ON Button|ON of the sequencer','PREVIOUS Button|PREVIOUS','NEXT Button|NEXT'];
const LOADP=[['Video Assign'],['Video Input'],['Video Output'],['Transition','Transition settings'],['Transition Type'],['Mix'],['Wipe'],['Split'],['Split 1'],['Split 2'],['PinP & Key 1'],['PinP & Key 2'],['DSK'],['PGM/A, PST/B','Sources of the PGM/A and PST/B buses'],['Video Fader','How far the change of picture had come'],['AUX 1 Source'],['AUX 2 Source'],['Audio Knob Assign'],['Audio Input'],['Audio Output'],['Audio Follow'],['Audio Auto Mixing']];
const PSD=k=>`
- ${k}Latency|r:80::8000:10:msec|Length of the buffer that repairs lost data. The larger value of the two devices counts.|`;
const src=`= 1|Video Assign|113|Which source sits under each cross-point button, and which picture goes to each output.
${L(1,16,i=>`- Input ${i}|${d(ASN,i<5?'HDMI '+i:i<9?'SDI '+(i-4):'Still '+(i-8))}|Source of cross-point ${i<9?i:i+' (PST/B '+(i-8)+', used in Dissolve and PGM/PST(16) mode)'}.|113`)}
${L(1,3,i=>`- HDMI Out ${i}|${d(BUS,['Program','Preview','Multi-View'][i-1])}|Picture on HDMI OUT ${i}.|113`)}
${L(1,2,i=>`- SDI Out ${i}|${d(BUS,['Program','Preview'][i-1])}|Picture on SDI OUT ${i}.|113`)}
- USB Out|${s(BUS,'Program')}|Picture that goes to the computer over USB STREAM.|113
- Stream&Record|${BUS}|Picture that is streamed and recorded.|114
- LCD Monitor|${BUS}|Picture on the built-in monitor.|114
${['Program','Sub Program'].map(b=>`- ${b} Layer|ENTER|Which layers are part of the ${b.toLowerCase()} picture.|114
${['PinP&Key 1','PinP&Key 2','DSK'].map(x=>`+ ${x}|${DE}|Shows or hides ${x}.|114`).join('\n')}`).join('\n')}
${L(1,2,n=>`- AUX ${n} Source|${SRC}|Picture on the AUX ${n} bus. With MODE on AUX ${n} you can also choose it with buttons 1 to 8.|114
- AUX ${n} Layer|ENTER|Which layers are part of the AUX ${n} picture.|114
${['PinP&Key 1','PinP&Key 2','DSK'].map(x=>`+ ${x}|${DE},Always On|Enable follows the layer, Always On keeps it in the picture.|114`).join('\n')}`)}
= 2|Video Input|115|Corrects and scales every incoming picture.
> HDMI In 1 (Scaler);HDMI In 2 (Scaler);HDMI In 3 (4K Scaler);HDMI In 4 (4K Scaler)|115
- Input Status|ENTER|Shows the format and size of the incoming picture.|115
- Test Pattern|${PAT}|Shows a test pattern in place of the input. The settings from Color Space to Blue then do nothing.|115
- Color Space|Auto,RGB (0-255),RGB (16-235),YPbPr (SD),YPbPr (HD)|How the colours are coded.|115
- Flicker Filter|${OO}|Reduces flicker.|115
- Flip H|${OF}|Mirrors the picture left to right.|115
- Flip V|${OF}|Turns the picture upside down.|115
- EDID|~Internal,Internal-4K,Internal-4K (4:2:0),Internal-2K,SVGA (800 x 600),XGA (1024 x 768),WXGA (1280 x 800),FWXGA (1366 x 768),SXGA (1280 x 1024),SXGA+ (1400 x 1050),UXGA (1600 x 1200),WUXGA (1920 x 1200),720p,1080i,1080p|Tells the connected device which format to send. Internal offers all formats. The three other Internal choices are only for HDMI In 3 and 4.|115
- Zoom|r:10:~100:1000:.1:%|Size of the picture.|115
- Scaling Type|~Full,Letterbox,Crop,Dot By Dot,Manual|How the picture is made to fit: filled, with black bars, cut off, not scaled, or your own size.|115
- Manual Size H|r:-2000::2000:1:|Width of the picture.|115|Scaling Type=Manual
- Manual Size V|r:-2000::2000:1:|Height of the picture.|115|Scaling Type=Manual
- Position H|r:-1920::1920:1:|Moves the picture sideways.|115
- Position V|r:-1200::1200:1:|Moves the picture up or down.|115
${PIC(115,-32,31,'')}
${RGB(115,'')}
> ${N(1,4,i=>'SDI In '+i).join(';')}|115
- Input Status|ENTER|Shows the format and size of the incoming picture.|115
- Flip H|${OO}|Mirrors the picture left to right.|115
- Flip V|${OO}|Turns the picture upside down.|115
${PIC(115,-32,31,'')}
> Video Player/SRT In|115
- Flip H|${OO}|Mirrors the picture left to right.|115
- Flip V|${OO}|Turns the picture upside down.|115
= 3|Video Output|116|Format and colour of every output.
> ${N(1,3,i=>'HDMI Out '+i).join(';')}|116
- Output Status|INFO:Not Connected|Shows whether something is connected, and whether the signal has copy protection.|116
- Color Space|~YPbPr(4:4:4),YPbPr(4:2:2),RGB(0-255),RGB(16-235)|How the colours are coded.|116
- DVI-D/HDMI Signal|~HDMI,DVI-D|Kind of signal.|116
${PIC(116,-64,63,'~0')}
${RGB(116,'~0')}
- External Rec Control|${ON}|Lets a pad start and stop a connected recorder that supports it.|116
> ${N(1,2,i=>'SDI Out '+i).join(';')}|116
- Output Status|INFO:1080/59.94p|Shows the format. With HDCP on it says HDCP MASKED, and nothing comes out.|116
- 3G-SDI Mapping|Level-A,~Level-B|Way in which 1080p is packed into 3G-SDI.|116
${PIC(116,-64,63,'~0')}
> USB Out|116
- Output Status|INFO:Not Connected|Shows USB 2.0 or USB 3.0, or Not Connected. With HDCP on it says HDCP Masked, and nothing comes out.|116
- Output Format|~YUY2 & MJPEG,YUY2|Formats the app on the computer can choose from.|116
- Connection Reset|EXEC|Connects the computer again, when the picture is garbled.|116
= 4|Mix/Wipe|117|Look and speed of the change between two pictures.
> Mix|117
- Mix Type|~Mix,FAM,NAM|Mix blends the pictures. FAM keeps the brightness of both. NAM starts with the brightest parts.|117
- Mix Time|${T4}|How long a mix takes.|117
> Wipe|117
- Wipe Type|~Horizontal,Vertical,Upper Left,Upper Right,Lower Left,Lower Right,H-Center,V-Center|Shape of the wipe.|117
- Wipe Time|${T4}|How long a wipe takes.|117
- Direction|Normal,Reverse,Round Trip|Direction of the wipe.|117
- Border Color|${C8},Soft Edge|Colour of the line along the wipe. Soft Edge blurs it.|117
${EDIT('Border Color',117)}
- Border Width|r:0::14:1:|Width of that line.|117
= 5|Split|117|Two pictures next to or above each other.
> Split 1;Split 2|117
- Split Type|Split V,Split H|Split V puts them side by side, Split H above each other. The default is Split V for Split 1 and Split H for Split 2.|117
- PGM/A Source|${SRC}|Left or upper picture. Follows the PGM/A row.|117
- PST/B Source|${SRC}|Right or lower picture. Follows the PST/B row.|117
- PGM/A Center|r:-50:~0:50:.1:%|Moves the left or upper picture inside its half.|117
- PST/B Center|r:-50:~0:50:.1:%|Moves the right or lower picture inside its half.|117
- Center Position|r:-50::50:.1:%|Moves the line between the two pictures.|117
- Border Color|${C8}|Colour of the line between them.|117
${EDIT('Border Color',117)}
- Border Width|r:0::14:1:|Width of that line.|117
= 6|PinP&Key|118|Two inset pictures, with or without a key.
> PinP&Key 1;PinP&Key 2|118
- Type|~PinP,Luminance-White Key,Luminance-Black Key,Chroma Key|A plain inset, or an inset in which white, black or a colour becomes transparent.|118
- Source|${s(SRC,'HDMI 1')}|Picture shown in the inset.|118
- Time|r:0:~1:4:.1:sec|How long the inset takes to appear or go.|118
- Copy From the other PinP&Key|EXEC|Copies the settings of the other layer to this one.|118
- Swap With the other PinP&Key|EXEC|Swaps the settings of the two layers.|118
- Window: Position H|r:-100:-40:100:.1:%|Moves the inset sideways.|118
- Window: Position V|r:-100:-40:100:.1:%|Moves the inset up or down.|118
- Window: Size|r:0::100:.1:%|Size of the inset.|118
- Window: Cropping H|r:0::100:.1:%|Width of the inset.|118
- Window: Cropping V|r:0::100:.1:%|Height of the inset.|118
- Window: Shape|Rectangle,Circle,Diamond|Shape of the inset.|118|Type=PinP
- Window: Border Color|${C8},Soft Edge|Colour of the line around it. Soft Edge blurs the edge.|118|Type=PinP
${EDIT('Window: Border Color',118,'Type=PinP')}
- Window: Border Width|r:0::14:1:|Width of the line around it.|118|Type=PinP
- View: Position H|r:-50::50:.1:%|Moves the picture sideways inside the inset.|118
- View: Position V|r:-50::50:.1:%|Moves the picture up or down inside the inset.|118
- View: Zoom|r:100::400:1:%|Enlarges the picture inside the inset.|118
${['Key Level|How much becomes transparent.','Key Gain|How soft the edge is.','Mix Level|Overall density of the key.'].map(x=>{const [n,t]=x.split('|');return `- Key: ${n}|r:0::255:1:|${t}|118|Type=Luminance-White Key,Luminance-Black Key,Chroma Key`}).join('\n')}${CHR(119,'Type=Chroma Key')}
= 7|DSK|119|Lays titles, logos and graphics over the picture.
- DSK Mode|~Self Key,Alpha Key,External Key|Self Key removes a brightness or colour. Alpha Key uses the transparency of a still. External Key uses two signals: a shape and a fill.|119
- DSK Source|${s(SRC,'Still 1')}|Title or graphic to lay over. With Alpha Key only Still 1 to 32.|119|DSK Mode=Self Key,Alpha Key
- Key Source|${s(SRC,'HDMI 4')}|Signal with the shape that is cut out. Holding VALUE sets it back to HDMI 3-4.|119|DSK Mode=External Key
- Fill Source|${s(SRC,'HDMI 4')}|Picture that fills the shape. Holding VALUE sets it back to HDMI 3-4.|119|DSK Mode=External Key
- DSK Time|r:0:~1:4:.1:sec|How long the DSK takes to appear or go.|119
- DSK Type|Luminance-White Key,~Luminance-Black Key,Chroma Key|What becomes transparent: white, black or a colour.|119|DSK Mode=Self Key
- DSK Level|r:0:~60:255:1:|How much becomes transparent.|119|DSK Mode=Self Key
- DSK Gain|r:0::255:1:|How soft the edge is.|120|DSK Mode=Self Key
- Mix Level|r:0:~255:255:1:|Overall density of the key.|120
- Fill Type|Bus,Matte|Bus uses the source itself. Matte fills it with one colour.|120|DSK Mode=Self Key
- Matte Color|${C8}|The colour for Matte.|120|DSK Mode=Self Key&Fill Type=Matte
${EDIT('Matte Color',120,'DSK Mode=Self Key&Fill Type=Matte')}
- Edge Type|Off,Border,Drop,Shadow,Outline|Edge around the title.|120|DSK Mode=Self Key
- Edge Color|${C8}|Colour of that edge.|120|DSK Mode=Self Key
${EDIT('Edge Color',120,'DSK Mode=Self Key')}
- Edge Width|r:0:~3:14:1:|Width of that edge.|120|DSK Mode=Self Key${CHR(120,'DSK Mode=Self Key&DSK Type=Chroma Key')}
= 8|Audio Knob Assign|120|Which sound each knob of the audio mixer controls.
- Input Knob 1|${d(AIN,'Audio In 1')}|Sound controlled by this knob.|120
- Input Knob 2|${d(AIN,'Audio In 2')}|Sound controlled by this knob.|120
- Input Knob 3/4|${d(AIN,'Audio In 3/4')}|Sound controlled by this knob.|120
- Input Knob USB IN|${d(AIN,'USB In')}|Sound controlled by this knob.|120
- Output Knob AUX 1|${d(AO,'AUX 1 Bus')}|Sound controlled by this knob.|120
- Output Knob AUX 2|${d(AO,'AUX 2 Bus')}|Sound controlled by this knob.|120
- Output Knob MAIN|${d(AO,'Main Bus')}|Sound controlled by this knob.|120
= 9|Audio Input|121|Gain, level and effects of every sound input.
> Audio In 1;Audio In 2|121
${CH(121,122,122,'mic')}
> Audio In 3/4;USB In;Bluetooth In;Audio Player|123
${CH(123,124,124,'')}
> ${[...N(1,4,i=>'HDMI In '+i),...N(1,4,i=>'SDI In '+i)].join(';')}|125
${CH(125,125,126,'emb')}
> Video Player/SRT In|127
${CH(127,127,128,'vp')}
= 10|Audio Output|129|Which mix goes where, and the effects on each mix.
> Output Assign|129
- Audio Out (XLR)|${s(A3,'Main Bus')},Monitor Bus|Mix on the XLR outputs.|129
- Phones Out/Monitor|${s(A3,'Main Bus')}|Mix in the headphones.|129
- USB Out|~Auto,${A3},Monitor Bus|Mix that goes to the computer. Auto follows the picture on that output.|129
- Stream&Record|~Auto,${A3},Monitor Bus|Mix that is streamed. Auto follows the picture on that output.|129
- Audio Record|${A3},Monitor Bus|Mix that is recorded as a sound file.|129
${L(1,3,i=>`- HDMI Out ${i}|Auto,${A3},Monitor Bus|Mix on HDMI OUT ${i}. Auto follows the picture on that output.|129`)}
${L(1,2,i=>`- SDI Out ${i}|Auto,${A3},Monitor Bus|Mix on SDI OUT ${i}. Auto follows the picture on that output.|129`)}
> Main Bus|129
- Level|r:INF:~0:10:.1:dB|Volume of the main mix. The MAIN knob does the same.|129
- Mute|${OF}|Silences the main mix for a while.|129
- Solo|${OF}|You hear only the mixes and inputs with solo on, and only in the headphones.|129
${DLY(129)}
- Main Send Switch|ENTER|Which inputs go to the main mix.|129
${AL.map(a=>`+ ${a}|${OO}|Sends ${a} to the main mix.|129`).join('\n')}
- Main Send Level|ENTER|How loud each input is in the main mix.|129
${AL.map(a=>`+ ${a}|${LV}|Level of ${a} in the main mix.|129`).join('\n')}
- Reverb|${OF}|Adds the sound of a room.|129
- Reverb: Level|r:0:~127:127:1:|Strength of the reverb.|129
- Reverb: Type|~Room,Hall|Sound of a room or of a concert hall.|129
- Reverb: Size|r:1::20:1:|Size of the room. Larger lasts longer.|129
- Reverb: Return Level|${LV}|How much reverb goes back into the mix.|129${EQ(130)}${CL(130,'')}
- Loudness Auto Gain Control|${OF}|Measures the average loudness and adjusts the volume to the target.|130
- Integrated Gain Control|${DEn}|Slow control over a longer time.|130
- Integrated Gain Control: Sens|r:0:~80:127:1:|How fast it goes to the target.|130
- Momentary Gain Control|${DEn}|Control of short moments.|130
- Momentary Gain Control: Sens|r:0:~80:127:1:|How fast it goes to the target.|130
- Target LKFS|r:-34:~-24:-10:1:dB|Loudness to aim for.|130
- Loudness: Forget Learning|EXEC|Clears what the loudness control has learned.|130
- Adaptive Noise Reduction|${OF}|Learns the noise in the pauses and removes only that.|130
- Adaptive Noise Reduction: Depth|r:0:~80:127:1:|How strongly noise is removed.|130
- Talking Detector|r:0:~80:127:1:|How easily speech is recognised. Raise it in a noisy room.|130
- Auto Learn|${DEn}|Finds the noise by itself.|130
- Manual Measure|EXEC|Measures the noise now.|130
- Noise: Forget Learning|EXEC|Clears what the noise reduction has learned.|130
- Lo Frequency Cut|${OF}|Cuts the low frequencies.|130
${GEQ(131,'63Hz')}
> AUX 1 Bus;AUX 2 Bus|132
- Level|r:INF:~0:10:.1:dB|Volume of this mix. The AUX knob does the same.|132
- Mute|${OF}|Silences this mix for a while.|132
- Solo|${OO}|You hear only the mixes and inputs with solo on, and only in the headphones.|132
${DLY(132)}
- Reverb Return Level|r:INF:~INF:10:.1:dB|How much reverb goes back into this mix.|132
- AUX Bus Send Level|ENTER|How loud each input is in this mix.|132
${AI.split(',').map(a=>`+ ${a}|r:INF:~INF:10:.1:dB|Level of ${a} in this mix.|132`).join('\n')}
+ Auto Send (Video)|${OO}|Sends the sound of the picture on this AUX bus by itself.|132
${AL.slice(6).map(a=>`+ ${a}|${LV}|Level of ${a} in this mix.|132|Auto Send (Video)=OFF`).join('\n')}
- AUX Bus Send Point|ENTER|Where the sound is taken: Dry, Pre Fader or Post Fader.|132
${AL.map(a=>`+ ${a}|${PTS}|Dry is the untouched sound. Pre Fader has the effects but ignores Input Level. Post Fader follows Input Level.|132`).join('\n')}${EQ(132).replace('OFF,ON','~OFF,ON')}${CL(133,'-8')}
${GEQ(133,'60Hz')}
> Monitor Bus|133
- Monitor Level|${LV}|Volume of the monitor mix.|133
> USB Out|133
- Level|${LV}|Volume of the sound that goes to the computer.|133
- Mute|${OO}|Silences it for a while.|133
${DLY(133)}${EQ(133)}
> Stream&Record|134
- Level|${LV}|Volume of the streamed sound.|134
- Mute|${OO}|Silences it for a while.|134
${DLY(134)}${EQ(134)}
> HDMI/SDI Audio Embedded|134
${['HDMI Out 1-3 Send','SDI Out 1-3 Send'].map(o=>['3/4','5/6','7/8'].map(c=>`- ${o}: Channel ${c}|~N/A,Audio In 1/2,Audio In 3/4,USB In,Bluetooth In,Audio Player,${HS},Video Player/SRT In|Input on these channels of the output. Channels 1 and 2 carry the mix set in Output Assign.|134`).join('\n')).join('\n')}
${AL.map(a=>`- ${a}|Off,Dry,~Pre Fader,Post Fader|How the sound of ${a} is sent to channels 3 to 8.|134`).join('\n')}
= 11|Audio Follow|134|Lets the sound switch along with the picture.
- All|${OF}|Turns it on or off for all video inputs at once.|134
${AL.slice(6).map(a=>`- ${a}|${OO}|Its sound is heard only while its picture is chosen.|134`).join('\n')}
${AI.split(',').map(a=>`- ${a}|~Off,${SRC}|This sound is heard only while the chosen picture is on.|134`).join('\n')}
- PinP&Key 1 Follow|${OO}|Also lets the sound follow this inset.|134
- PinP&Key 2 Follow|${OO}|Also lets the sound follow this inset.|134
- DSK Follow|${OO}|Also lets the sound follow the DSK.|134
= 12|Audio Auto Mixing|135|Shares out the volume between microphones by itself.
- Auto Mixing View|ENTER|Opens a screen of its own.|135
- Audio Auto Mixing|${OO}|Turns it on.|135
${AL.map(a=>`- ${a}|${DEn}|Whether this input takes part.|135
- ${a}: Weight|r:0:~100:100:1:%|Priority of this input. At 0 you do not hear it.|135`).join('\n')}
= 13|Still Image|136|Loads, saves and deletes the 32 stills in the switcher.
- Load From Storage|ENTER|Loads a picture from an SD card or USB drive.|136
+ Still Image|${s(ST,'Still 1')}|Place where the loaded picture goes.|136
+ Load|EXEC|Shows a list of picture files. BMP, PNG or JPEG, in the size of the system format.|136
- Save To Storage|ENTER|Saves a still to an SD card or USB drive.|136
+ Still Image|${s(ST,'Still 1')}|The still to save.|136
+ Save|EXEC|Asks for a file name. Not possible for stills made with HDCP on.|136
- Save To Internal Storage|~Enable,Disable|With Disable, captured stills are gone when the power goes off.|136
- Delete Still Image|All,~Still 1,${J(2,32,i=>'Still '+i)}|Deletes one still or all of them.|136|!
= 14|Video Player/SRT In|137|Plays a video from the switcher, or takes in a picture over the network.
- Type|~Video Player,SRT In|Chooses between the two.|137
- Video Player View|ENTER|Opens a screen of its own.|137|Type=Video Player
- Import|ENTER|Loads a video from an SD card or USB drive.|137|Type=Video Player
- Name|INFO:|File name of the loaded video.|137|Type=Video Player
- Duration|INFO:|Length of the loaded video.|137|Type=Video Player
- Skip Forward Time|1 sec,10 sec,30 sec,60 sec|How far one jump forward goes.|137|Type=Video Player
- Skip Backward Time|1 sec,10 sec,30 sec,60 sec|How far one jump back goes.|137|Type=Video Player
- Level|${LV}|Volume.|137|Type=Video Player
- Repeat|${OO}|Plays the video over and over.|137|Type=Video Player
- SRT In View|ENTER|Opens a screen of its own.|137|Type=SRT In
- Start/Stop|~Stopped,Started|Starts or stops the SRT input.|137|Type=SRT In
- Mode|~Caller,Listener|Caller: this unit makes the connection. Listener: it waits for the other device.|137|Type=SRT In
- Capacity|~Standard,High|Standard takes up to 10 Mbps, High up to 20 Mbps. High does not work together with streaming, recording or SRT output.|137|Type=SRT In
- Remote IP Address|INFO:0.0.0.0|Address of the sending device.|137|Type=SRT In&Mode=Caller
- Remote Port|r:0:~5000:65535:1:|Port of the sending device.|137|Type=SRT In&Mode=Caller
- Local Port|r:0::65535:1:|Port on which this unit waits.|137|Type=SRT In&Mode=Listener
- Latency|r:80::8000:10:msec|Length of the buffer that repairs lost data. The larger value of the two devices counts.|137|Type=SRT In
- Stream ID|ENTER|Must match the sending device.|137|Type=SRT In&Mode=Caller
- Passphrase|ENTER|Must match the sending device.|137|Type=SRT In
- Use Web Application|ENTER|Lets you fill in these settings in a web app.|137|Type=SRT In
= 15|Stream&Record|138|Streams to the internet and records files, without a computer.
- Type|~RTMP,SRT Out|Way of sending the picture.|138
- Start/Stop|Stop,On Air|Starts or stops streaming and recording. With SRT Out the second choice is called Streaming. In the manual's pictures this line shows Closed.|138
- Stream&Record View|ENTER|Opens a screen of its own.|138|Type=RTMP
${L(1,2,i=>`- Service ${i} Setup|ENTER|Where stream ${i} goes.|138|Type=RTMP
+ Service|Off,Custom,YouTube Live,Facebook Live,Twitch|The platform, or Custom for another server.|138
+ URL|INFO:|Address of the streaming server.|138
+ Stream Key|ENTER|Key that the platform gives you.|138
+ Use Web Application|ENTER|Lets you fill in the address and key in a web app.|138`)}${ENC(138,'Type=RTMP')}
- SRT Out View|ENTER|Opens a screen of its own.|139|Type=SRT Out
- SRT Out Setup|ENTER|Connection of the SRT output.|139|Type=SRT Out
+ Mode|Caller,Listener|Caller: this unit makes the connection. Listener: it waits for the other device.|139
+ Remote IP Address|INFO:0.0.0.0|Address of the receiving device.|139|Mode=Caller
+ Remote Port|r:0::65535:1:|Port of the receiving device.|139|Mode=Caller
+ Local Port|r:0::65535:1:|Port on which this unit waits.|139|Mode=Listener
+ Latency|r:80::8000:10:msec|Length of the buffer that repairs lost data. The larger value of the two devices counts.|139
+ Stream ID|ENTER|Must match the receiving device.|139|Mode=Caller
+ Encryption|None,AES-128,AES-192,AES-256|Must match the receiving device.|139
+ Passphrase|ENTER|Must match the receiving device.|139|Encryption=AES-128,AES-192,AES-256
+ Use Web Application|ENTER|Lets you fill in these settings in a web app.|139${ENC(139,'Type=SRT Out').replace(/\n- (Target Bitrate: \w+|Video Rec|Browse Video Files|Audio Rec|Browse Audio Files|Encode Profile|Encode Mode|Safety Delay|Import Still Image|File Name)\|/g,(m,a)=>'\n- '+a+' (SRT)|')}
= 16|Scene Memory|140|Saves and recalls 32 complete setups.
- Save/Load|ENTER|Opens the screen with the 32 memories: recall, save, clear and rename.|140
- Start Up|Last Memory,${MEM}|What the switcher starts with. Last Memory is the state just before it was turned off.|140
- Priority|Memory,Panel|Whether a recalled memory or the present position of the controls counts.|140
- Memory Protect|${OF}|Prevents saving and clearing. A factory reset still erases everything.|140
- Load From Storage|ENTER|Loads memories from an SD card or USB drive.|140
- Save To Storage|ENTER|Saves all memories to an SD card or USB drive.|140
- Button Assign|ENTER|Which memory sits under which button.|140
+ Number of MEMORY Button|8,24|With 24, the PGM/A and PST/B rows also become memory buttons.|140
${L(1,24,i=>`+ MEMORY ${i} Button|${d(MEM,`${i}: MEMORY${i}`)}|Memory under this button.${i>8?' For when there are 24 buttons.':''}|140`)}
- Fade Time|${T4}|How long the change takes when you recall a memory.|140
- Fade: Mix/Wipe|${OO}|Uses the mix or wipe when you recall a memory.|140
- Fade: PinP&Key 1|${OO}|Fades the inset in when you recall a memory.|140
- Fade: PinP&Key 2|${OO}|Fades the inset in when you recall a memory.|140
- Fade: DSK|${OO}|Fades the DSK in when you recall a memory.|140
${LOADP.map(([n,w])=>`- Load Parameters: ${n}|${OO}|${w?`Recalls this too: ${w[0].toLowerCase()+w.slice(1)}.`:`Recalls the ${n} settings too.`}|${/^Audio (F|Auto)/.test(n)?141:140}`).join('\n')}
= 17|Macro|141|Records a row of button presses and plays it back.
- Execute|ENTER|Opens the screen where you choose a macro to run.|141
- Edit|ENTER|Opens the screen where you make and change macros.|141
- Load From Storage|ENTER|Loads macros from an SD card or USB drive.|141
- Save To Storage|ENTER|Saves all macros to an SD card or USB drive.|141
- Button Assign|ENTER|Which macro sits under which button.|141
+ Number of MACRO Button|8,24|With 24, the PGM/A and PST/B rows also become macro buttons.|141
${L(1,24,i=>`+ MACRO ${i} Button|${d(MAC,`${i}: MACRO${i}`)}|Macro under this button.${i>8?' For when there are 24 buttons.':''}|141`)}
- Initialize|EXEC|Clears the macros.|141
= 18|Sequencer|142|Plays memories, macros and switches in a fixed order.
- List Edit|ENTER|Opens the list. The lines below belong to one step.|142
+ Name|ENTER|Name of the step.|142
+ Function|PGM Take,Scene Memory,Macro|What the step does.|142
+ Time|Pause,Auto,${J(1,120,i=>i+' sec')}|When the next step comes, with Auto Sequence on.|142
+ Move|ENTER|Moves the step.|142
+ Duplicate|ENTER|Copies the step.|142
+ Delete|ENTER|Deletes the step.|142
- Sequencer|${OO}|Turns the sequencer on.|142
- Repeat Execute|${OO}|Starts again after the last step.|142
- Auto Sequence|${OF}|Plays the steps by itself.|142
- Load From Storage|ENTER|Loads a list from an SD card or USB drive.|142
- Save To Storage|ENTER|Saves the list to an SD card or USB drive.|142
- Initialize|EXEC|Clears the list.|142
= 19|Assignable Pads|143|What the eight pads do, in eight banks.
- Bank|A,B,C,D,E,F,G,H|Set of eight pads that you are editing.|143
- Pad A-1|ENTER|Job of this pad.|143|Bank=A
+ Category|${Object.keys(PAD).join(',')}|Kind of job.|143
+ Function|BY:Category:PADF|The job. Some kinds have none.|143|Category=${Object.keys(PAD).filter(x=>x!='Audio Player').join(',')}
+ Value|BY:Function,Category:PADV|The exact choice.|143|Category=${Object.keys(PAD).filter(x=>x!='Audio Player').join(',')}
+ Import|ENTER|Loads a sound file.|145|Category=Audio Player
+ Name|ENTER|Name of the sound.|145|Category=Audio Player
+ Duration|INFO:|Length of the sound.|145|Category=Audio Player
+ Offset Time|INFO:|Point at which the sound starts. From 0.0 to the length of the clip.|145|Category=Audio Player
+ Level|${LV}|Volume of the sound.|145|Category=Audio Player
+ Fade In Time|r:0::10:.1:sec|How long the sound takes to come up.|145|Category=Audio Player
+ Fade Out Time|r:0::10:.1:sec|How long the sound takes to go away.|145|Category=Audio Player
+ Repeat|${OO}|Plays the sound over and over.|145|Category=Audio Player
+ Pad Mode|Latch,Pause,Replay,Momentary|Latch: press to start, press to stop. Pause: goes on where it stopped. Replay: starts again at every press. Momentary: plays while you hold the pad.|145|Category=Audio Player
+ Pad Color|White,Red,Green,Blue,Yellow,Magenta,Cyan,Dark Orange,Turquoise Green,Purple|Colour of the lit pad.|145|Category=Audio Player
+ Playing Mode|BGM,SE,Solo|BGM: one at a time. SE: plays over the others. Solo: stops all others.|145|Category=Audio Player
+ Copy|ENTER|Copies the settings of this pad to another one.|97
+ Swap|ENTER|Swaps the settings of two pads.|97
= 20|Roland Fill+Key|146|Takes a picture and its key over one HDMI cable.
- Mode|${OF}|Turns it on. It uses HDMI In 1, and sets DSK Mode to Roland Fill+Key.|146
= 21|Freeze|146|Holds the incoming pictures still.
- Freeze|${OF}|Freezes the pictures.|146
- Type|All,~Select|All inputs, or only the ones you choose below.|146
${[...N(1,4,i=>'HDMI '+i)].map(x=>`- ${x}|${DEn}|Whether this input is frozen.|146|Type=Select`).join('\n')}
${[...N(1,4,i=>'SDI '+i)].map(x=>`- ${x}|${DE}|Whether this input is frozen.|146|Type=Select`).join('\n')}
= 22|Auto Switching|146|Changes the picture by itself.
- Auto Switching|${OF}|Turns it on.|146
- Type|~Input Scan,Scene Memory Scan,Beat Sync,Video Follows Audio,PinP&Key 1 Scan,PinP&Key 2 Scan,DSK Scan|What makes the picture change: time, the beat of the music or who is speaking.|146
- Sync Source|${s(AIN,'Audio Player')}|Sound whose beat is followed.|147|Type=Beat Sync
${AL.map((a,i)=>`- ${a} Target|${i<2?s('Off,'+INP,'Input '+(i+1)):'Off,'+INP},${M32},${M100}|Picture, memory or macro for when this input is heard.|147|Type=Video Follows Audio
- ${a}: Threshold|r:-50:${i?'':'~-16'}:0:1:dB|Sound above this level counts.|147|Type=Video Follows Audio`).join('\n')}
- Audio Mix Target|Off,${INP}|Picture for when several microphones are heard. Off follows them in order.|147|Type=Video Follows Audio
- Audio Silent Target|Off,${INP}|Picture for when nobody speaks. Off keeps the last one.|147|Type=Video Follows Audio
- Audio Redetection Time|r:0::30:.1:sec|Time after a change before it listens again.|147|Type=Video Follows Audio
- Scan Sequence|~Normal,Reverse,Random|Order of the pictures.|146|Type=Input Scan,Scene Memory Scan,Beat Sync,PinP&Key 1 Scan,PinP&Key 2 Scan,DSK Scan
- Scan Transition Time|r:0:~1:4:.1:sec|How long the change takes.|146|Type=Input Scan,Beat Sync,Video Follows Audio
- Scan Cycle|r:1::10:1:|Number of beats between two changes.|147|Type=Beat Sync
- Scan Target|~Video Input,PinP&Key 1,PinP&Key 2,DSK|Where the picture changes: the main picture, an inset or the DSK.|146|Type=Input Scan,Beat Sync
${L(1,8,i=>`- Input ${i} Time|${SEC}|How long this input stays on. Off skips it.|146|Type=Input Scan`)}
${L(1,32,i=>`- Memory ${i} Time|${i<2?s(SEC,'5 sec'):SEC}|How long before the next memory. Off skips it.|146|Type=Scene Memory Scan`)}
${L(1,8,i=>`- Input ${i}|${OO}|Whether this input takes part.|147|Type=Beat Sync`)}
${[...HS.split(','),...ST.split(','),'V.Player/SRT In'].map((x,i)=>`- ${x} Time|${i?SEC:s(SEC,'5 sec')}|How long this source stays on. Off skips it.|147|Type=PinP&Key 1 Scan,PinP&Key 2 Scan,DSK Scan`).join('\n')}
= 23|Ctl/Exp|148|Foot switch or pedal on the CTL/EXP jacks.
> Ctl/Exp 1;Ctl/Exp 2|148
- Ctl/Exp Type|Off,~Ctl A & Ctl B,Exp|A foot switch, a pedal or nothing.|148
${['A','B'].map(x=>ASG(`Ctl ${x}: `,'CTL',148,'|Ctl/Exp Type=Ctl A & Ctl B')).join('\n')}
${ASG('Exp: ','EXP',150,'|Ctl/Exp Type=Exp')}
- Exp Calibration|ENTER|Adjusts the pedal. Do this the first time you use one.|150|Ctl/Exp Type=Exp
= 24|RS-232/Tally/GPO/GPI/Keypad|151|Remote control and signals to and from other equipment.
> RS-232|151
- RS-232|${OO}|Allows remote control over RS-232.|151
- Baudrate|9600,38400,115200|Speed. Must match the other device.|151
> Tally/GPO|151
- Template|~HDMI/SDI,HDMI/GPO,SDI/GPO,GPO|Fills in the 16 lines below in one go. Press VALUE to apply it.|151
${(()=>{const q=[...HS.split(',')],all=['PGM','PST'].flatMap(b=>[...HS.split(','),...ST.split(','),'Video Player/SRT In',...INP.split(',')].map(x=>b+' '+x)).concat(GPO.split(',')).join(',');return N(1,16,i=>`- Tally/GPO ${i}|${d(all,(i%2?'PGM ':'PST ')+q[(i-1)>>1])}|Signal on pin ${i} of the TALLY/GPIO connector. PGM: this picture is on air. PST: it is on the preview. GPO: a contact you switch yourself.|151`).join('\n')})()}
${['AUX 1 (PGM)','AUX 2 (PGM)','PinP&Key 1 (PGM/PST)','PinP&Key 2 (PGM/PST)','DSK (PGM/PST)'].map(x=>`- Tally Settings: ${x}|${DE}|Lets the tally lights also follow this bus.|151`).join('\n')}
> GPI|151
${L(1,8,i=>ASG(`GPI ${i}: `,'CTL',151,''))}
> Numeric Keypad|151
${[...'0123456789+-*/.','Enter'].map(k=>ASG(`Keypad ${k}: `,'CTL',151,'')).join('\n')}
= 25|Network|154|Network settings, phone tethering and Yamaha mixer control.
- Priority|LAN,Tethering|Which connection is used first for streaming.|154
- LAN Setup|ENTER|Address of the switcher on the network.|154
+ Configure|Manual,Using DHCP|Fill in the address yourself, or let the network give one.|154
${['IP Address','Subnet Mask','Default Gateway','DNS Server'].map(x=>`+ ${x}|INFO:|Fill in what your network needs.|154|Configure=Manual`).join('\n')}
- Start Tethering|EXEC|Uses the internet connection of your phone.|154
- Stop Tethering|EXEC|Stops using the phone.|154
- Network Information|ENTER|Shows the connection and the addresses in use.|154
- 2D Code for Smart Tally|ENTER|Shows a QR code that opens the tally page on a phone.|154
- User Name|INFO:|Name that other devices need to log in.|154
- Network Password|ENTER|Password of eight characters for devices that connect to the switcher.|154
- Yamaha Mixer Control|ENTER|Links the sound mixer to a Yamaha DM3.|155
+ Control|~OFF,ON|Turns the link on.|155
+ Status|INFO:Off|Off, Not Connected (no cable), Not Found (no answer), Connecting or Connected.|155
+ Mixer IP Address|INFO:192.0.0.0|Address of the mixer. The value is the one in the manual's picture.|155
${[...AL,...AO.split(',')].map(a=>`+ ${a}|${/^Audio In [12]$/.test(a)?'~Off':'Off'},${J(1,16,i=>'CH '+i)},${J(1,6,i=>'MIX '+i)}|Fader on the mixer for this sound.|155`).join('\n')}
- MAC Address|INFO:|Hardware address of the switcher.|155
= 26|Camera Control|156|Controls up to eight network cameras.
- Camera ID|~Camera 1,${J(2,8,i=>'Camera '+i)}|The camera you control.|156
- Protocol|N/A,~JVC,Panasonic,Canon PTZ,VISCA over IP,PTZOptics,Avonic|Language of the camera.|156
- IP Address|INFO:192.168.0.101|Address of the camera. The value is the one in the manual.|156
- Login Name|ENTER|Needed for JVC cameras.|156
- Password|ENTER|Needed for JVC cameras.|156
- Camera Preset|${s(J(1,100,i=>'Preset '+i),'Preset 1')}|Position to recall or store.|156
- Recall|EXEC|Moves the camera to that preset.|156
- All Cameras Recall|${OF}|Recalls the preset on all eight cameras at once.|156
- Store|EXEC|Saves the present position in the camera.|156
- Pan|Left,Right|Moves the camera sideways while you hold VALUE.|156
- Tilt|Down,Up|Moves the camera up or down while you hold VALUE.|156
- Pan/Tilt Speed|r:1::24:1:|How fast it moves.|156
- Zoom|Wide (Fast),Wide (Slow),Tele (Slow),Tele (Fast)|Zooms while you hold VALUE.|156
- Focus|Near,Far|Focuses while you hold VALUE.|156|Auto Focus=OFF
- Auto Focus|${OO}|Lets the camera focus by itself.|156
- Auto Exposure|${OO}|Lets the camera set the exposure by itself.|156
- Tally Channel|${HS},SRT In|Input on which this camera comes in, so its tally light works.|156
= 27|SD Card/USB Flash Drive|156|Ejects, formats and tests storage, and saves all settings.
${['SD Card','USB Flash Drive'].map(x=>`- ${x}: Eject|EXEC|Makes it safe to take it out.|156
- ${x}: Format|EXEC|Erases it and makes it ready for the switcher.|156
- ${x}: Speed Test|EXEC|Measures how fast it can be written.|156`).join('\n')}
- Restore All Settings|ENTER|Loads all settings from a file. The present settings are overwritten.|156
- Backup All Settings|ENTER|Saves all settings to a file.|156
= 28|System|157|Formats, panel, monitor and general settings.
- Language|~English,日本語,简体中文|Language of the menu.|157
- Date&Time|ENTER|Clock of the switcher.|157
+ Configure|Manual,Using NTP|Set it yourself, or get it from the network.|157
+ Time Zone|INFO:|Your time zone.|157
+ Date Format|Month/Day/Year,Day/Month/Year,Year/Month/Day|Order of the date.|157
+ Clock Display Type|Analog,Digital|Look of the clock when you use it as a source.|157
+ NTP Server|INFO:|Server that gives the time.|157|Configure=Using NTP
+ Manual|ENTER|Set date and time.|157|Configure=Manual
- Bluetooth|ENTER|Wireless sound from a phone, or control from an iPad.|157
+ Bluetooth|${OF}|Turns Bluetooth on.|157
+ Pairing|EXEC|Makes the switcher visible for a new device.|157
+ Status|INFO:Off|Off, Pairing Mode, Not Connected or Connected.|157
- HDCP|OFF,~ON|Allows copy-protected sources. With ON, nothing comes out of SDI OUT and USB STREAM.|157
- System Format|ENTER|Formats of the whole switcher.|157
+ System Format|~1080p,720p|Main format. Press VALUE to confirm it.|157
+ Frame Rate|60Hz,~59.94Hz,50Hz,30Hz,29.97Hz,25Hz,24Hz,23.98Hz|Pictures per second. Press VALUE to confirm it.|157
${L(1,3,i=>`+ HDMI Out ${i}|1080p,1080i,720p|Format of HDMI OUT ${i}. The choices depend on the two lines above.|157`)}
${L(1,2,i=>`+ SDI Out ${i}|1080p,1080i,720p|Format of SDI OUT ${i}. The choices depend on the two lines above.|157`)}
+ USB Out|~1080p,720p|Format of the picture to the computer.|157
+ USB Out Frame Rate|30Hz,60Hz,29.97Hz,~59.94Hz,25Hz,50Hz|The choices depend on Frame Rate.|157
+ Stream&Record|~1080p,720p|Format of the stream.|157
+ Stream&Record Frame Rate|30Hz,60Hz,~29.97Hz,59.94Hz,25Hz,50Hz|The choices depend on Frame Rate.|157
- Panel Operation|A/B,PGM/PST*,Dissolve,PGM/PST(16)|How the two rows work. A/B: the fader points at the picture on air. PGM/PST: the top row is always on air. Dissolve: a press puts the source on air. PGM/PST(16): sixteen buttons for the next picture.|157
- CUT Button Assign|◀Auto Take,◀Auto Take▶,◀Cut,~◀Cut▶,◀Transform|Job of the CUT button. An arrow shows the bus it goes to.|158|Panel Operation=A/B
- AUTO Button Assign|Auto Take▶,~◀Auto Take▶,Cut▶,◀Cut▶,Transform▶|Job of the AUTO button.|158|Panel Operation=A/B
- Effects Transition Sync|${OF}|Lets insets and DSK that you see on the preview come along with the next change.|158
- Effects Spot|${OO}|Holding PVW or PGM shows only that layer.|158
- Audio Knob Mode|Catch,Direct|Catch: a knob does nothing until it reaches the present value. Direct: the value jumps to the knob.|158
- Panel Lock|ENTER|Locks buttons, knobs and the fader against accidents.|159
${LK.map(x=>{const [n,w]=x.split('|');return `+ ${n}|${OF}|${w}.|159`}).join('\n')}
- AUX Linked PGM|Off,Auto Link,Manual Link|Sends the picture on air to the AUX buses too. With both links, an AUX button breaks the link. Auto Link restores it at the next change, Manual Link when you press the lit button again.|159
- AUX Linked PGM: AUX 1|${OO}|Whether AUX 1 takes part.|159
- AUX Linked PGM: AUX 2|${OO}|Whether AUX 2 takes part.|159
- Output Fade Time|${T4}|How long OUTPUT FADE takes.|159
- Output Fade Assign: Video Fade|N/A,Black,White,AUX 1,AUX 2|What the picture fades to.|160
- Output Fade Assign: Audio Fade|${OO}|Fades the sound too.|160
${L(1,4,i=>`- Monitor Assign: Monitor ${i}|${d('N/A,Multi-View,Input-View 1,Input-View 2,Quad View,Program,Sub Program,Preview,AUX 1,AUX 2,DSK Source',['Multi-View','Input-View 1','Input-View 2','Program'][i-1])}|Picture behind MONITOR ${i}. The factory setting is on page 6.|160`)}
- LED Dimmer|r:1::8:1:|Brightness of the buttons and lights.|160
- LCD Dimmer|r:1::8:1:|Brightness of the built-in monitor.|160
- LCD Menu|~Left,Right|Side of the monitor where the menu stands.|160
${MV('Tally Frame','Red and green frames',160)}
${MV('AUX/Source Indicator','Yellow, magenta and green marks for insets, DSK and AUX',160)}
${MV('External Rec Indicator','Sign that a connected camera is recording',160)}
${MV('Audio Level Meter','Level meter',161)}
${AL.concat('Main Bus','AUX 1 Bus','AUX 2 Bus','USB Out','Stream&Record').map(x=>`- Level Meter Position: ${x}|Pre Fader(PFL),Post Fader(AFL)|Whether the meter reads before or after the volume control.|161`).join('\n')}
${MV('Preview Label','Names of the pictures',161)}
- Label Edit|ENTER|Changes the names in the pictures.|161
- Label Size|Small,Normal|Size of the names.|161
- Multi-View Layout: Left|${d('Program,Sub Program,Preview,AUX 1,AUX 2,DSK Source,Black','Preview')}|Large picture on the left.|161
- Multi-View Layout: Right|${d('Program,Sub Program,Preview,AUX 1,AUX 2,DSK Source,Black','Program')}|Large picture on the right.|161
${L(1,2,n=>`- Input-View ${n} Layout|ENTER|Which source stands where in the Input-View ${n}.|161
${L(1,16,i=>`+ Input ${i}|N/A,${SRC},Stream&Record Status 1,Stream&Record Status 2,Date&Time|Source in place ${i}.|161`)}`)}
- Quad-View Layout|ENTER|Which source stands where in the Quad-View.|162
${L(1,4,i=>`+ Input ${i}|N/A,${SRC}|Source in place ${i}.|162`)}
- Auto Input Detect|${OO}|Switches to another input when the picture on air is lost.|162
- Auto Fan Control|${OO}|Lets the fan follow the temperature inside.|162
- Test Pattern: Pattern|${PAT}|Sends a test pattern.|162
- Test Pattern: Motion|Off,Slow,Fast|Lets the pattern move.|162
- Test Tone: Level|Off,-20 dB,-10 dB,0 dB|Sends a test tone at this level.|162
- Test Tone: Frequency L|500Hz,1kHz,2kHz|Pitch of the left channel.|162
- Test Tone: Frequency R|500Hz,1kHz,2kHz|Pitch of the right channel.|162
- Video Fader Calibration|ENTER|Adjusts the fader.|162
- Shut Down|EXEC|Turns the switcher off.|162
- Factory Reset|EXEC|Returns everything to the factory settings. Memories, macros, the sequencer and stills are lost.|162
- Information|INFO:ver. 1.02.132|Version of the system program. The number is the one in the manual's picture.|162`;
const cats=[];let c,sb,last;
for(const l of src.split('\n')){if(!l)continue;const k=l[0],f=l.slice(2).split('|');
 if(k=='='){c={no:+f[0],n:f[1],p:+f[2],what:f[3],subs:[]};cats.push(c);sb=null}
 else if(k=='>'){sb={names:f[0].split(';'),p:+f[1],items:[]};c.subs.push(sb)}
 else{if(!sb){sb={names:[''],p:c.p,items:[]};c.subs.push(sb)}
  const o={n:f[0],raw:f[1],what:f[2],p:+f[3]},w=f[4]||'';if(!(o.p>96&&o.p<163)||!o.what||f.length>5)throw Error('menu line '+l);if(w=='!')o.ask=1;else if(w)o.when=w.split('&').reduce((a,x)=>{x.includes('=')?a.push(x):a[a.length-1]+='&'+x;return a},[]).map(x=>{const i=x.indexOf('=');return [x.slice(0,i),x.slice(i+1).split(',')]});
  if(o.raw=='ENTER'){o.t='enter';o.sub=[]}else if(o.raw=='EXEC')o.t='exec';else if(o.raw.startsWith('INFO:')){o.t='info';o.v=o.raw.slice(5)}
  else if(o.raw.startsWith('BY:')){const i=o.raw.lastIndexOf(':');Object.assign(o,{t:'opt',o:[],nodef:1,def:null,by:o.raw.slice(3,i).split(','),tab:TABLE[o.raw.slice(i+1)]})}
  else if(o.raw.startsWith('r:')){const r=o.raw.split(':'),q=x=>x=='INF'?-80.1:+x,sn=r[2][0]=='~',v=r[2].replace('~','');Object.assign(o,{t:'range',inf:r[1]=='INF',min:q(r[1]),def:v&&!sn?q(v):null,seen:sn?q(v):undefined,max:+r[3],step:+r[4],u:r.slice(5).join(':')||''})}
  else{o.t='opt';let a=o.raw.split(',');const i=a.findIndex(x=>x.endsWith('*')),j=a.findIndex(x=>x[0]=='~');a=a.map(x=>x.replace(/^~|\*$/g,''));o.o=a;o.def=i<0?null:a[i];if(j>=0)o.seen=a[j]}
  delete o.raw;if(k=='+')last.sub.push(o);else{if(sb.items.some(x=>x.n==o.n))throw Error('twice: '+l);sb.items.push(o);if(o.t=='enter')last=o}}}
/* the other 63 pads work like pad A-1 */
{const q=cats[18].subs[0].items,a=q[1];q.splice(2,0,...[...'ABCDEFGH'].flatMap(b=>N(1,8,i=>({...a,n:`Pad ${b}-${i}`,when:[['Bank',[b]]],same:1}))).slice(1))}
/* the manual writes -INF for silence and gives no number below which that starts */
const fmt=(o,v)=>{if(v==null)return '';if(o.t!='range')return v;if(o.inf&&v<=o.min)return '-INF dB';if(o.u=='+')return (v>0?'+':'')+v;if(o.u=='Hz')return v<1000?(v<100?v.toFixed(1):Math.round(v))+'Hz':(v/1000).toFixed(v<10000?2:1)+'kHz';if(o.u=='kbps')return v.toLocaleString('en-US')+'kbps';return (Math.round(v*10)/10).toFixed(o.step<1?1:0)+(o.u=='%'?'%':o.u?' '+o.u:'')};
const tail=o=>o.def!=null?'. Default: '+fmt(o,o.def):'. The manual prints no default'+(o.seen!=null?`; its picture shows ${fmt(o,o.seen)}`:'')+'.';
window.V80MENU={cats,fmt,start:o=>o.def??o.seen??null,
 opts:o=>o.by?'The choices depend on the line above.':o.t=='opt'?(o.o.length>16?o.o.slice(0,3).join(', ')+' … '+o.o.at(-1):o.o.join(', '))+tail(o):o.t=='range'?`${fmt(o,o.min)} to ${fmt(o,o.max)}${tail(o)}`:o.t=='exec'?'Press VALUE to run it':''};
}

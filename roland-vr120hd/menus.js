/* Roland VR-120HD menu, from the Reference Manual (pages 108 to 165). Used by the guide and by the practice panel.
   = number|Category|page|what       > Submenu name(s), split by ;|page
   - Name|values|what|page|only when Item=a,b&Other=c (! = asks before it runs)     + Name... belongs to the ENTER item above it
   values: a,b*,c (* = default)   ~a (no default printed, this is what the manual's picture shows)   r:min:default:max:step:unit (min INF = silent, default ~x or empty)
   BY:Item:TABLE (the choices depend on that item)   ENTER   EXEC   INFO:text */
{
const N=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)),L=(a,b,f)=>N(a,b,f).join('\n'),J=(a,b,f)=>N(a,b,f).join(',');
const d=(s,v)=>s.split(',').map(x=>x==v?x+'*':x).join(',');
const OF='OFF*,ON',ON='OFF,ON*',DE='Disable*,Enable',EN='Disable,Enable*',C8='White,Yellow,Cyan,Green,Magenta,Red,Blue,Black,Custom',C9=C8+',Soft Edge';
const HS=J(1,6,i=>'HDMI '+i)+','+J(1,6,i=>'SDI '+i),ST=J(1,16,i=>'Still '+i),INP=J(1,8,i=>'Input '+i),SRC=HS+','+ST+',V.Player/SRT In,'+INP,ASN=HS+','+ST+',V.Player/SRT In,Stream/Record Status 1,Stream/Record Status 2,Date&Time,N/A';
const BUS='Program,Sub Program,Preview,AUX 1,AUX 2,AUX 3,DSK 1 Source,DSK 2 Source,Multi-View,Input-View,Still-View',LAY=[...N(1,4,i=>'PinP & KEY '+i),'DSK 1','DSK 2'];
const AU=[...N(1,6,i=>'Audio In '+i),'Audio In 7/8','Audio In 9/10'],AI=[...AU,'USB In','Bluetooth In','Audio Player'],AV=[...N(1,6,i=>'HDMI In '+i),...N(1,6,i=>'SDI In '+i),'Video Player/SRT In'],AL=[...AI,...AV],AIN=AI.join(',')+','+HS+',V.Player/SRT In';
const A4='Main Bus,AUX 1 Bus,AUX 2 Bus,AUX 3 Bus',AO=A4+',USB Out,Stream/Record,Monitor Bus',AO6=A4+',USB Out,Stream/Record',MIC=J(1,6,i=>'Audio In '+i);
const RAT='1.00:1,1.12:1,1.25:1,1.40:1,1.60:1,1.80:1,2.00:1,2.50:1*,3.20:1,4.00:1,5.60:1,8.00:1,16.0:1,INF:1',T4='r:0:1:4:.1:sec',LV='r:INF:0:10:.1:dB',LI='r:INF:INF:10:.1:dB',SEC=d('Off,'+J(1,120,i=>i+' sec'),'5 sec'),PAT='Off*,Color Bars 75%,Color Bars 100%,Ramp,Step,Hatch,Diamond,Circle,Color Bars 75%-SP,Color Bars 100%-SP,Ramp-SP,Step-SP,Hatch-SP';
const MEM=J(1,32,i=>`${i}: MEMORY ${i}`),MAC=J(1,100,i=>`${i}: MACRO ${i}`),PTS='Dry,Pre Fader*,Post Fader',DIR='Dry is the untouched sound. Pre Fader has the effects but ignores Input Level. Post Fader follows Input Level.';
const JS=(p,w='')=>`- Jump To Setup|ENTER|Goes to the setup screen with the same settings, to operate by touch.|${p}${w}`,js=p=>`+ Jump To Setup|ENTER|Goes to the setup screen, to operate by touch.|${p}`;
/* ---------- what a foot switch, a GPI, a key or a button can do ---------- */
const NR='Normal,Reverse',cam='Mode,Pan Left,Pan Right,Tilt Down,Tilt Up,Zoom Wide (Slow),Zoom Wide (Fast),Zoom Tele (Slow),Zoom Tele (Fast),Focus Near,Focus Far,Auto Focus,Auto Exposure,'+J(1,8,i=>`Preset ${i} Recall`),GPO=J(1,16,i=>'GPO '+i),M32=J(1,32,i=>'Memory '+i),M100=J(1,100,i=>'Macro '+i),SC=t=>Object.fromEntries([...N(1,4,i=>[`PinP&Key ${i} ${t}`,t=='Scan'?NR:SRC]),...N(1,2,i=>[`DSK ${i} ${t}`,t=='Scan'?NR:SRC])]);
const CTL={'N/A':'','PGM Channel Select':SRC,'PST Channel Select':SRC,...Object.fromEntries(N(1,3,i=>[`AUX ${i} Channel Select`,SRC])),...Object.fromEntries(N(1,8,i=>[`Input ${i} Assign`,ASN])),'Still Output':ST,'Video Player Output':'',...SC('Source'),
 'Button Control':['CUT Button,AUTO Button,MIX Button,WIPE Button,SPLIT 1 Button,SPLIT 2 Button',J(1,4,i=>`PinP&KEY ${i} PVW Button`),J(1,4,i=>`PinP&KEY ${i} PGM Button`),J(1,2,i=>`DSK ${i} PVW Button`),J(1,2,i=>`DSK ${i} PGM Button`),J(1,4,i=>`USER ${i} Button`),J(1,4,i=>`AUDIO EFFECT ${i} Button`),J(1,8,i=>`AUDIO PLAYER ${i} Pad`)].join(','),
 'Audio Input Mute':AIN,'Audio Output Mute':AO,'Audio Input Solo':AIN,'Audio Output Solo':A4,'Voice Changer':'Audio In 1,Audio In 2','Auto Mixing':'','Reverb (Momentary)':'','Reverb (Alternate)':'','Output Fade':'','Load Memory':M32,'Input Scan':NR,'Scene Memory Scan':NR,...SC('Scan'),'Macro Execute':M100,Sequencer:'Mode On/Off,Next,Previous,Auto Sequence','GPO (One Shot)':GPO,'GPO (Alternate)':GPO,'Camera Control':cam};
const EXP={'N/A':'','Video Fader':'Fade,Cut','Still Output':ST,'Video Player Output':'','Audio Input Level':AIN,'Audio Output Level':AO,'Voice Changer':J(1,2,i=>`Audio In ${i} Pitch,Audio In ${i} Formant,Audio In ${i} Mix`),'Reverb Level':''};
const USR={'N/A':'',Freeze:'','Auto Switching':'Auto Switching,Beat Sync Tap','Input Assign':INP,'Still Output':ST,'Video Player Output':'','Scene Memory':M32,'Input Scan':NR,'Scene Memory Scan':NR,...SC('Scan'),'Macro Execute':M100,'External Rec Control':'',Sequencer:'','Stream/Record':'Setup,Start/Stop,Safety Image','Video Player/SRT In':'Setup,Start/Pause/Stop','GPO (One Shot)':GPO,'GPO (Alternate)':GPO,'Camera Control':cam,'Graphics Presenter':'Select Next Content,'+J(1,124,i=>'Select Content '+i)+',Hide Front Contents,Hide Background Contents,ON AIR Switch',System:'Bluetooth Control,Effects Transition Sync,Panel Operation'};
const EFF={'N/A':'','Audio Input Mute':AIN,'Audio Output Mute':AO6,'Audio Input Solo':AIN,'Audio Output Solo':A4,'High Pass Filter':AIN,'Echo Canceller':'Audio In 1,Audio In 2','Anti-Feedback':'Audio In 1,Audio In 2','Noise Gate':AIN,'De-Esser':MIC,Compressor:AIN,'Audio Input Equalizer':AIN,'Audio Output Equalizer':AO6,'Audio Output GEQ':A4,'Voice Changer':'Audio In 1,Audio In 2','Auto Mixing':'','Reverb(Momentary)':'','Reverb(Alternate)':'','Compressor/Limiter':A4,'Loudness AGC':'','Adaptive NR':''};
const T1=o=>(a=>{const l=o[a];return l?l.split(','):['---']});
const TABLE={CTL:T1(CTL),EXP:T1(EXP),USR:T1(USR),EFF:T1(EFF)},TB={CTL,EXP,USR,EFF};
const CAT=(t,v)=>Object.keys(TB[t]).map(x=>v===0?x:x==(v||'N/A')?(v&&t!='USR'?'~'+x:x+'*'):x).join(','),ASG=(h,t,p,w='',v)=>`- ${h}Category|${CAT(t,v)}|Kind of job.|${p}${w}
- ${h}Value|BY:${h}Category:${t}|The exact job.|${p}${w}`;
/* ---------- blocks that come back ---------- */
const R0=(a,l,p,w='')=>l.map(x=>{const [n,mi,ma,t]=x;return `- ${n}|r:${mi}:0:${ma}:1:|${t}|${p}${w}`}).join('\n'),PIC=(p,a,b)=>R0(0,[['Brightness',a,b,'How light the picture is.'],['Contrast',a,b,'Difference between light and dark.'],['Saturation',a,b,'Strength of the colours.']],p),RGB=p=>R0(0,['Red','Green','Blue'].map(n=>[n,-64,63,n+' level.']),p);
const EQ=p=>`
- Equalizer|${OF}|Turns the four-band tone control on.|${p}
- Hi Gain|r:-12:0:12:.1:dB|More or less of the high band.|${p}
- Hi Freq|r:1000:10000:20000:1:Hz|Centre of the high band.|${p}
- Hi-Mid Gain|r:-12:0:12:.1:dB|More or less of the high-middle band.|${p}
- Hi-Mid Freq|r:20:2000:20000:1:Hz|Centre of the high-middle band.|${p}
- Hi-Mid Q|r:.5:1:16:.1:|Width of the high-middle band.|${p}
- Lo-Mid Gain|r:-12:0:12:.1:dB|More or less of the low-middle band.|${p}
- Lo-Mid Freq|r:20:500:20000:1:Hz|Centre of the low-middle band.|${p}
- Lo-Mid Q|r:.5:1:16:.1:|Width of the low-middle band.|${p}
- Lo Gain|r:-12:0:12:.1:dB|More or less of the low band.|${p}
- Lo Freq|r:20:100:2000:1:Hz|Centre of the low band.|${p}`;
const COMP=p=>`
- Compressor: Threshold|r:-50:-8:0:1:dB|Sound above this level is compressed.|${p}
- Compressor: Ratio|${RAT}|How strongly it is compressed. 1.00:1 does nothing.|${p}
- Compressor: Attack|r:0:30:100:.1:msec|Time before the compression starts.|${p}
- Compressor: Release|r:30:250:5000:10:msec|Time before the compression stops again.|${p}
- Compressor: Makeup Gain|r:-40:0:40:1:dB|Final volume after the compressor.|${p}`;
const DLY=p=>`- Delay|r:0:0:500:.1:msec|Delays the sound.|${p}`;
/* one audio input. a = page, b = page of the effects that stand on the next page, h = page of the high-pass filter and the gate */
const CH=(a,b,k,lnk)=>{const mic=k=='mic'||k=='mic2',two=k=='mic2',ga=k=='mic2'?b:a;return `${JS(a)}
${mic?`- Analog Gain|r:0:0:68:1:dB|Sensitivity of the input, before the sound becomes digital. Set this first. The GAIN knob does the same.|${a}
`:k=='emb'?`- Embedded Audio Channel|1/2,3/4,5/6,7/8|Which pair of sound channels in the video signal is used.|${a}
`:''}- Digital Gain|r:-42:0:42:.1:dB|Extra gain after the sound has become digital.|${a}
- Input Level|${/USB|Blue|Play|emb|vp/.test(k)?LV:LI}|Volume of this input.${mic||k=='st'?' Its fader does the same.':''}|${a}
- Input Mute|${OF}|Silences the input for a while.|${a}
${mic?`- Phantom +48V|${OF}|Feeds +48 V to a condenser microphone through the XLR connector.|${a}
- Pan|Left,Center*,Right|Places the sound left or right. You can stop anywhere in between; the manual does not print those values.|${a}|Stereo Link=OFF
- Stereo Link|${OF}|Makes a stereo pair with its neighbour${lnk}. The even input takes over the settings of the odd one, and phantom power goes off.|${a}`:`- Mono|Off*,L Only,R Only,LR Mix|Makes the stereo sound mono: the left channel, the right channel or both mixed.|${a}`}
- Solo|${OF}|You hear only the inputs with solo on, and only in the headphones.|${a}
${DLY(a)}
- Reverb Send|r:0:0:127:1:|How much of this input goes to the reverb.|${a}
- Main Bus: Send|${ON}|Sends this input to the main mix.|${a}
${L(1,3,i=>`- AUX ${i} Bus: Send Level|${LI}|How much of this input goes to AUX ${i}.|${a}
- AUX ${i} Bus: Send Point|${PTS}|${DIR}|${a}`)}
- High Pass Filter|${OF}|Cuts off low sound that you do not need.|${a}
- High Pass Filter: Frequency|r:20:80:1000:1:Hz|Sound below this frequency is cut.|${a}
${two?`- Echo Canceller|${OF}|Suppresses the echo that web conferences with a loudspeaker and microphone can have.|${a}
- Echo Canceller: Depth|r:1:5:10:1:|Strength of the echo canceller.|${a}
- Anti Feedback|${OF}|Suppresses audio feedback.|${a}
`:''}- Noise Gate|${OF}|Removes sound below the threshold, such as hiss in the pauses.|${ga}
- Noise Gate: Threshold|r:-80:-48:0:1:dB|Sound below this level is removed.|${ga}
- Noise Gate: Release|r:30:500:5000:10:msec|How long the sound takes to die away.|${ga}
${mic?`- De-Esser|${OF}|Softens sharp "s" sounds.|${b}
- De-Esser: Sens|r:0:80:100:1:|How easily those sounds are detected.|${b}
- De-Esser: Depth|r:0:64:100:1:|How strongly they are reduced.|${b}
`:''}- Compressor|${OF}|Makes the difference between loud and soft smaller.|${b}${COMP(b)}${EQ(b)}${two?`
- Voice Changer|${OF}|Changes the pitch or character of a voice.|${b}
- Voice Changer: Pitch|r:-12:12:12:1:+|Pitch in semitones. 0 is the original.|${b}
- Voice Changer: Formant|r:-10:4:10:1:+|Lower sounds more masculine, higher more feminine. 0 is the original.|${b}
- Voice Changer: Robot|${OF}|Holds the voice at one pitch, like a robot.|${b}
- Voice Changer: Mix|r:0:100:100:1:|0 is the plain voice, 100 only the changed voice.|${b}`:''}`};
const GEQ=p=>`- GEQ|ENTER|Graphic equalizer with 15 bands.|${p}
+ GEQ|${OF}|Turns the graphic equalizer on.|${p}
+ All Flat|EXEC|Sets all bands to 0.0 dB.|${p}
${['25Hz','40Hz','60Hz','100Hz','160Hz','250Hz','400Hz','630Hz','1kHz','1.6kHz','2.5kHz','4kHz','6.3kHz','10kHz','16kHz'].map(f=>`+ ${f}|r:-15:0:15:.1:dB|Raises or lowers this band.|${p}`).join('\n')}`;
const CL=p=>`
- Compressor/Limiter|${OF}|Turns the compressor or limiter on.|${p}
- Compressor/Limiter: Type|Compressor*,Limiter|A compressor evens out loud and soft. A limiter keeps the sound below the threshold.|${p}${COMP(p)}
- Limiter: Threshold|r:-40:-6:0:1:dB|The sound is held below this level.|${p}`;
const CHR=(p,w)=>`
- Chroma: Color|Green,Blue*|The colour to remove. For any other colour, use the sampling marker in the setup screen (page 42).|${p}|${w}
- Chroma: Hue Width|r:-30:0:30:1:|How wide a range of hues is removed.|${p}|${w}
- Chroma: Hue Fine|r:0:240:360:1:|Moves the centre of that hue range.|${p}|${w}
- Chroma: Saturation Width|r:-128:0:127:1:|How wide a range of saturation is removed.|${p}|${w}
- Chroma: Saturation Fine|r:0:0:255:1:|Moves the centre of the saturation range.|${p}|${w}
- Chroma: Value Width|r:-128:0:127:1:|How wide a range of brightness is removed.|${p}|${w}
- Chroma: Value Fine|r:0:0:255:1:|Moves the centre of the brightness range.|${p}|${w}
- Chroma: Despill|${ON}|Removes the spill of the key colour near the edges.|${p}|${w}`;
const EDIT=(n,p,w)=>`- ${n}: Edit|ENTER|Sets your own colour, for when the colour above is Custom.|${p}${w?'|'+w:''}`;
const ENC=(p,x='',w='')=>`- Target Bitrate: Video|r:1000:6000:20000:1000:kbps|Quality of the streamed picture.|${p}
- Target Bitrate: Audio|32,48,64,96,128*,160,192,224,256|Quality of the streamed sound, in kbps.|${p}
- Video Rec|${OF}|Also records an MP4 file.|${p}
- Audio Rec|${OF}|Also records a WAV file.|${p}
- Encode Profile|High*,Main,Baseline|Profile used to encode the video.|${p}
- Encode Mode|Resolution*,Motion|Resolution suits presentations. Motion suits sports and games.|${p}
- Safety Delay|Off*,${J(5,60,i=>i+' sec')}|Holds the stream back this long, so you can cover something that goes wrong.|${p}
- Import Still Image|EXEC|Loads the picture that is shown when you use the safety delay.|${p}
- File Name|INFO:|File used as the safety picture.|${p}`;
const MV=(n,w,p)=>['Multi-View','Input-View','Still-View'].map(v=>`- ${n}: ${v}|${ON}|${w} in the ${v}.|${p}`).join('\n');
/* the locks: menu line|what it locks */
const CN=i=>i==7?'7/8':i==8?'9/10':i;
const LK=['All|Everything','Touch Panel|Operating the display by touch','VIDEO SWITCHER All|Everything in the video section',...N(1,8,i=>`VIDEO SWITCHER ${i} Button|VIDEO SWITCHER ${i}`),'CUT Button|CUT','AUTO Button|AUTO','MODE All|The whole MODE section',...['SETUP','INPUT SELECT','AUX','SCENE MEMORY','MACRO'].map(x=>`MODE ${x} Button|${x}${x=='SETUP'?' of MODE':''}`),'TRANSITION All|The whole TRANSITION section',...['SETUP','MIX','WIPE','SPLIT 1','SPLIT 2'].map(x=>`TRANSITION ${x} Button|${x}${x=='SETUP'?' of TRANSITION':''}`),
 ...N(1,4,n=>[`PinP&KEY ${n} All|The whole PinP & KEY ${n} section`,...['SETUP','PVW','PGM'].map(x=>`PinP&KEY ${n} ${x} Button|${x} of PinP & KEY ${n}`)]).flat(),...N(1,2,n=>[`DSK ${n} All|The whole DSK ${n} section`,...['SETUP','PVW','PGM'].map(x=>`DSK ${n} ${x} Button|${x} of DSK ${n}`)]).flat(),'USER Button All|The whole USER section','USER SETUP Button|SETUP of the USER buttons',...N(1,4,i=>`USER ${i} Button|USER ${i}`),
 'MONITOR Button All|The whole MONITOR section','MONITOR SETUP Button|SETUP of MONITOR',...N(1,4,i=>`MONITOR ${i} Button|MONITOR ${i}`),'CAPTURE IMAGE Button|CAPTURE IMAGE','AUDIO LEVEL Button|AUDIO LEVEL','OUTPUT FADE Button|OUTPUT FADE',...N(1,8,i=>[`AUDIO MIXER ${CN(i)} All|The whole strip ${CN(i)}`,`GAIN ${CN(i)} Knob|GAIN ${CN(i)}`,...['SETUP','SOLO','MUTE'].map(x=>`${x} ${CN(i)} Button|${x} ${CN(i)}`),`Level ${CN(i)} Fader|Fader ${CN(i)}`]).flat(),
 'MAIN All|The whole sound output section',...['SETUP','SOLO','MUTE'].map(x=>`MAIN ${x} Button|${x} of MAIN`),'MAIN Level Fader|The MAIN fader',...['AUX 1','AUX 2','USB OUT','STREAM/RECORD'].map(x=>`${x} Knob|The ${x} knob`),'AUDIO EFFECT All|The whole AUDIO EFFECT section','AUDIO EFFECT SETUP Button|SETUP of AUDIO EFFECT',...N(1,4,i=>`AUDIO EFFECT ${i} Button|AUDIO EFFECT ${i}`),'AUDIO PLAYER All|The whole AUDIO PLAYER section','AUDIO PLAYER SETUP Button|SETUP of AUDIO PLAYER',...N(1,8,i=>`AUDIO PLAYER ${i} Pad|Pad ${i}`),'AUDIO PLAYER Level Knob|The LEVEL knob of AUDIO PLAYER'];
const LOADP=[['Video Assign'],['Video Input'],['Video Output'],['Transition Type'],['Mix'],['Wipe'],['Split 1'],['Split 2'],...N(1,4,i=>['PinP & Key '+i]),['DSK 1'],['DSK 2'],['Video Switcher Button','State of the VIDEO SWITCHER buttons'],...N(1,3,i=>[`AUX ${i} Source`]),['Audio Fader/Knob Assign','',1],['Audio Input','',1],['Audio Output','',1],['Audio Follow','',1],['Audio Auto Mixing','',1]];
const LAT='Length of the buffer that repairs lost data. The larger value of the two devices counts.';
const src=`= 1|Video Assign|108|Which source sits under each button, and which picture goes to each output.
${JS(108)}
${L(1,8,i=>`- Input ${i}|${d(ASN,i<7?'HDMI '+i:'Still '+(i-6))}|Source of VIDEO SWITCHER button ${i}.|108`)}
${['HDMI','SDI'].flatMap(c=>N(1,3,i=>`- ${c} Out ${i}|${d(BUS,['Program','Preview','Multi-View'][i-1])}|Picture on ${c} OUT ${i}.|108`)).join('\n')}
- USB Out|${d(BUS,'Program')}|Picture that goes to the computer over USB STREAM.|108
- Stream/Record|${d(BUS,'Program')}|Picture that is streamed and recorded.|109
- LCD Monitor|${d(BUS,'Multi-View')}|Picture on the built-in display.|109
${['Program','Sub Program'].map(b=>`- ${b} Layer|ENTER|Which layers are part of the ${b.toLowerCase()} picture.|109
${js(109)}
${LAY.map(x=>`+ ${x}|${EN}|Shows or hides ${x} on this bus.|109`).join('\n')}`).join('\n')}
${L(1,3,n=>`- AUX ${n} Source|${d(SRC,'Input 1')}|Picture on the AUX ${n} bus. With MODE on AUX you can also choose it with buttons 1 to 8.|109
- AUX ${n} Layer|ENTER|Which layers are part of the AUX ${n} picture.|109
${js(109)}
${LAY.map(x=>`+ ${x}|${DE},Always On|Enable follows the layer, Always On keeps it in the picture.|109`).join('\n')}`)}
= 2|Video Input|110|Corrects and scales every incoming picture.
> ${N(1,6,i=>`HDMI In ${i} (Scaler)`).join(';')}|110
- Input Status|ENTER|Shows the format and size of the incoming picture.|110
- Test Pattern|${PAT}|Shows a test pattern in place of the input. Input Status and the settings from Color Space to Blue then do nothing.|110
- Color Space|Auto*,RGB (0-255),RGB (16-235),YPbPr (SD),YPbPr (HD)|How the colours are coded.|110
- Flicker Filter|${OF}|Reduces flicker.|110
- Flip H|${OF}|Mirrors the picture left to right.|110
- Flip V|${OF}|Turns the picture upside down.|110
- EDID|Internal*,SVGA (800 x 600),XGA (1024 x 768),WXGA (1280 x 800),FWXGA (1366 x 768),SXGA (1280 x 1024),SXGA+ (1400 x 1050),UXGA (1600 x 1200),WUXGA (1920 x 1200),720p,1080i,1080p|Tells the connected device which format to send. Internal offers all formats.|110
- Zoom|r:10:100:1000:.1:%|Size of the picture. The range depends on the formats.|110
- Scaling Type|Full*,Letterbox,Crop,Dot By Dot,Manual|How the picture is made to fit: filled, with black bars, cut off, not scaled, or your own size.|110
- Manual Size H|r:-2000:0:2000:1:|Width of the picture.|110|Scaling Type=Manual
- Manual Size V|r:-2000:0:2000:1:|Height of the picture.|110|Scaling Type=Manual
- Position H|r:-1920:0:1920:1:|Moves the picture sideways.|110
- Position V|r:-1200:0:1200:1:|Moves the picture up or down.|110
${PIC(110,-32,31)}
${RGB(110)}
> ${N(1,6,i=>'SDI In '+i).join(';')}|110
- Input Status|ENTER|Shows the format and size of the incoming picture.|110
- Flip H|${OF}|Mirrors the picture left to right.|110
- Flip V|${OF}|Turns the picture upside down.|110
${PIC(110,-32,31)}
> Video Player/SRT In|110
- Flip H|${OF}|Mirrors the picture left to right.|110
- Flip V|${OF}|Turns the picture upside down.|110
= 3|Video Output|111|Format and colour of every output.
> ${N(1,3,i=>'HDMI Out '+i).join(';')}|111
- Output Status|INFO:Not Connected|Shows the format and whether the signal has copy protection.|111
- Color Space|YPbPr(4:4:4)*,YPbPr(4:2:2),RGB(0-255),RGB(16-235)|How the colours are coded.|111
- DVI-D/HDMI Signal|HDMI*,DVI-D|Kind of signal.|111
${PIC(111,-64,63)}
${RGB(111)}
- External Rec Control|${ON}|Lets a USER button start and stop a connected recorder that supports it.|111
> ${N(1,3,i=>'SDI Out '+i).join(';')}|111
- Output Status|INFO:|Shows the format. With HDCP on it says HDCP MASKED, and nothing comes out.|111
- 3G-SDI Mapping|Level-A,Level-B*|Way in which 1080p is packed into 3G-SDI.|111
${PIC(111,-64,63)}
> USB Out|111
- Output Status|INFO:Not Connected|Shows whether the connection is USB 2.0 or USB 3.0. With HDCP on it says HDCP MASKED, and nothing comes out.|111
- Output Format|YUY2 & MJPEG*,YUY2|Formats the app on the computer can choose from.|111
- Connection Reset|EXEC|Connects the computer again, when the picture is garbled.|111
= 4|Transition|112|Look and speed of the change between two pictures, and the split screens.
> Mix|112
${JS(112)}
- Mix Type|Mix*,FAM,NAM|Mix blends the pictures. FAM keeps the brightness of both. NAM starts with the brightest parts.|112
- Mix Time|${T4}|How long a mix takes.|112
> Wipe|112
${JS(112)}
- Wipe Type|Horizontal*,Vertical,Upper Left,Upper Right,Lower Left,Lower Right,H-Center,V-Center|Shape of the wipe.|112
- Wipe Time|${T4}|How long a wipe takes.|112
- Direction|Normal*,Reverse,Round Trip|Direction of the wipe.|112
- Border Color|${d(C9,'White')}|Colour of the line along the wipe. Soft Edge blurs it.|112
${EDIT('Border Color',112)}
- Border Width|r:0:3:14:1:|Width of that line.|112
> Split 1;Split 2|112
${JS(112)}
- Split Type|Split V,Split H|Split V puts them side by side, Split H above each other. The default is Split V for Split 1 and Split H for Split 2.|112
- PGM Source|${d(SRC,'Input 1')}|Left or upper picture.|112
- PST Source|${d(SRC,'Input 2')}|Right or lower picture.|112
- PGM Center|r:-50:0:50:.1:%|Moves the left or upper picture inside its half.|112
- PST Center|r:-50:0:50:.1:%|Moves the right or lower picture inside its half.|112
- Center Position|r:-50:0:50:.1:%|Moves the line between the two pictures.|112
- Border Color|${d(C8,'White')}|Colour of the line between them.|112
${EDIT('Border Color',112)}
- Border Width|r:0:3:14:1:|Width of that line.|112
= 5|PinP & Key|113|Four inset pictures, with or without a key.
> ${N(1,4,i=>'PinP & Key '+i).join(';')}|113
${JS(113)}
- Type|PinP*,Luminance-White Key,Luminance-Black Key,Chroma Key|A plain inset, or an inset in which white, black or a colour becomes transparent.|113
- Source|${d(SRC,'HDMI 1')}|Picture shown in the inset.|113
- Time|${T4}|How long the inset takes to appear or go.|113
- Window: Position H|r:-50:-40:50:.1:%|Moves the inset sideways.|113
- Window: Position V|r:-50:-40:50:.1:%|Moves the inset up or down.|113
- Window: Size|r:0:35:100:.1:%|Size of the inset.|113
- Window: Cropping H|r:0:100:100:.1:%|Width of the inset.|113
- Window: Cropping V|r:0:100:100:.1:%|Height of the inset.|113
- Window: Shape|Rectangle*,Circle,Diamond|Shape of the inset.|113|Type=PinP
- Window: Border Color|${d(C9,'White')}|Colour of the line around it. Soft Edge blurs the edge.|113|Type=PinP
${EDIT('Window: Border Color',113,'Type=PinP')}
- Window: Border Width|r:0:3:14:1:|Width of the line around it.|113|Type=PinP
- View: Position H|r:-50:0:50:.1:%|Moves the picture sideways inside the inset.|113
- View: Position V|r:-50:0:50:.1:%|Moves the picture up or down inside the inset.|113
- View: Zoom|r:100:100:400:1:%|Enlarges the picture inside the inset.|113
${['Key Level|64|How much becomes transparent.','Key Gain|0|How soft the edge is.','Mix Level|255|Overall density of the key.'].map(x=>{const [n,v,t]=x.split('|');return `- Key: ${n}|r:0:${v}:255:1:|${t}|113|Type=Luminance-White Key,Luminance-Black Key,Chroma Key`}).join('\n')}${CHR(114,'Type=Chroma Key')}
= 6|DSK|115|Lays titles, logos and graphics over the picture.
${[1,2].map(n=>`> DSK ${n}|115
${JS(115)}
- DSK Mode|Self Key*,Alpha Key,External Key,Roland Fill+Key|Self Key removes a brightness or colour. Alpha Key uses the transparency of a still. External Key uses two signals: a shape and a fill. Roland Fill+Key takes both from one app.|115
- DSK Source|${d(SRC,'Still '+n)}|Title or graphic to lay over. With Alpha Key only Still 1 to 16.|115|DSK Mode=Self Key,Alpha Key
- Key Source|${d(SRC,'Still '+n)}|Signal with the shape that is cut out. Holding VALUE sets it to HDMI 5-6.|115|DSK Mode=External Key
- Fill Source|${d(SRC,'Still '+n)}|Picture that fills the shape. Holding VALUE sets it to HDMI 5-6.|115|DSK Mode=External Key
- DSK Time|${T4}|How long the DSK takes to appear or go.|115
- DSK Type|Luminance-White Key,Luminance-Black Key*,Chroma Key|What becomes transparent: white, black or a colour.|115|DSK Mode=Self Key
- DSK Level|r:0:64:255:1:|How much becomes transparent.|115|DSK Mode=Self Key
- DSK Gain|r:0:0:255:1:|How soft the edge is.|115|DSK Mode=Self Key
- Mix Level|r:0:255:255:1:|Overall density of the key.|115${CHR(115,'DSK Mode=Self Key&DSK Type=Chroma Key')}
- Fill Type|Bus*,Matte|Bus uses the source itself. Matte fills it with one colour.|115|DSK Mode=Self Key,Alpha Key,External Key
- Matte Color|${d(C8,'Red')}|The colour for Matte.|115|Fill Type=Matte
${EDIT('Matte Color',115,'Fill Type=Matte')}
- Edge Type|Off*,Border,Drop,Shadow,Outline|Edge around the title.|115|DSK Mode=Self Key,Alpha Key,External Key
- Edge Color|${d(C8,'Black')}|Colour of that edge.|115|DSK Mode=Self Key,Alpha Key,External Key
${EDIT('Edge Color',115,'DSK Mode=Self Key,Alpha Key,External Key')}
- Edge Width|r:0:3:14:1:|Width of that edge.|115|DSK Mode=Self Key,Alpha Key,External Key`).join('\n')}
= 7|Audio Fader/Knob Assign|116|Which sound each fader and knob controls.
${JS(116)}
${AU.map(a=>`- Input Fader ${a.slice(9)}|${d(AIN,a)}|Sound controlled by this fader.|116`).join('\n')}
${[['Output Fader MAIN','Main Bus'],['Output Knob AUX 1','AUX 1 Bus'],['Output Knob AUX 2','AUX 2 Bus'],['Output Knob USB OUT','USB Out'],['Output Knob STREAM/RECORD','Stream/Record']].map(([n,v])=>`- ${n}|${d(AO,v)}|Sound controlled by this ${/Fader/.test(n)?'fader':'knob'}.|116`).join('\n')}
= 8|Audio Input|117|Gain, level and effects of every sound input.
> Audio In 1;Audio In 2|117
${CH(117,118,'mic2',' (1 and 2)')}
> Audio In 3;Audio In 4;Audio In 5;Audio In 6|119
${CH(119,120,'mic',' (3 and 4, or 5 and 6)')}
> Audio In 7/8;Audio In 9/10|121
${CH(121,122,'st')}
> USB In|123
${CH(123,124,'USB')}
> Bluetooth In|125
${CH(125,126,'Blue')}
> Audio Player|127
${CH(127,128,'Play')}
> ${N(1,6,i=>'HDMI In '+i).join(';')}|129
${CH(129,130,'emb')}
> ${N(1,6,i=>'SDI In '+i).join(';')}|131
${CH(131,132,'emb')}
> Video Player/SRT In|133
${CH(133,134,'vp')}
= 9|Audio Output|135|Which mix goes where, and the effects on each mix.
> Output Assign|135
${JS(135)}
${[['Audio Out 1 (XLR)',1],['Audio Out 2 (XLR)',1],['Audio Out 3 (RCA)',1],['Phones Out/Monitor',0],['USB Out',1],['Stream/Record',1],['Audio Record',1],...N(1,3,i=>['HDMI Out '+i,1]),...N(1,3,i=>['SDI Out '+i,1])].map(([n,m])=>`- ${n}|${d(A4,'Main Bus')}${m?',Monitor Bus':''}|Mix that goes here. Main Bus has all inputs, an AUX bus only what you send to it${m?', Monitor Bus is what you hear in the headphones':''}.|135`).join('\n')}
> Main Bus|135
${JS(135)}
- Level|${LV}|Volume of the main mix. The MAIN fader does the same.|135
- Mute|${OF}|Silences the main mix for a while.|135
- Solo|${OF}|You hear only the mixes and inputs with solo on, and only in the headphones.|135
${DLY(135)}
- Reverb|${OF}|Adds the sound of a room.|135
- Reverb: Level|r:0:0:127:1:|Strength of the reverb.|135
- Reverb: Type|Room*,Hall|Sound of a room or of a concert hall.|135
- Reverb: Size|r:1:10:20:1:|Size of the room. Larger lasts longer.|135
- Reverb: Return Level|${LV}|How much reverb goes back into the main mix.|135${EQ(135)}${CL(136)}
- Loudness Auto Gain Control|${OF}|Measures the average loudness and adjusts the volume.|136
- Integrated Gain Control|${EN}|Slow control over a longer time.|136
- Integrated Gain Control: Sens|r:0:80:127:1:|How fast it goes to the target.|136
- Momentary Gain Control|${EN}|Control of short moments.|136
- Momentary Gain Control: Sens|r:0:80:127:1:|How fast it goes to the target.|136
- Target LKFS|r:-34:-24:-10:1:dB|Loudness to aim for.|136
- Loudness: Forget Learning|EXEC|Clears what the loudness control has learned.|136
- Adaptive Noise Reduction|${OF}|Learns the noise in the pauses and removes only that.|136
- Adaptive Noise Reduction: Depth|r:0:80:127:1:|How strongly noise is removed.|136
- Talking Detector|r:0:80:127:1:|How easily speech is recognised. Raise it in a noisy room.|136
- Auto Learn|${EN}|Finds the noise by itself.|136
- Manual Measure|EXEC|Measures the noise now.|136
- Noise: Forget Learning|EXEC|Clears what the noise reduction has learned.|136
- Lo Frequency Cut|${OF}|Cuts the low frequencies.|136
${GEQ(136)}
${[1,2,3].map(n=>{const p=135+2*n;return `> AUX ${n} Bus|${p}
${JS(p)}
- Level|${LV}|Volume of this mix.${n<3?` The AUX ${n} knob does the same.`:''}|${p}
- Mute|${OF}|Silences this mix for a while.|${p}
- Solo|${OF}|You hear only the mixes and inputs with solo on, and only in the headphones.|${p}
${DLY(p)}
- Reverb Return Level|${LV}|How much reverb goes back into this mix.|${p}
- AUX ${n} Bus Send Level|ENTER|How loud each input is in this mix.|${p}
${AL.map(a=>`+ ${a}|${LI}|Level of ${a} in this mix.|${p}`).join('\n')}
- AUX ${n} Bus Send Point|ENTER|Where the sound is taken: Dry, Pre Fader or Post Fader.|${p}
${AL.map(a=>`+ ${a}|${PTS}|${DIR}|${p}`).join('\n')}${EQ(p)}${CL(p+1)}
${GEQ(p+1)}`}).join('\n')}
> Phones Out/Monitor|142
${JS(142)}
- Phones Level|${LI}|Volume of the headphones. The PHONES knob does the same.|142
- Monitor Mute|${OF}|Silences the monitor mix for a while.|142
- Monitor Level|${LI}|Volume of the monitor mix.|142
> USB Out|142
${JS(142)}
- Level|${LV}|Volume of the sound that goes to the computer. The USB OUT knob does the same.|142
- Mute|${OF}|Silences it for a while.|142
${DLY(142)}${EQ(142)}
> Stream/Record|143
${JS(143)}
- Level|${LV}|Volume of the streamed sound. The STREAM/RECORD knob does the same.|143
- Mute|${OF}|Silences it for a while.|143
${DLY(143)}${EQ(143)}
> HDMI/SDI Audio Embedded|143
${JS(143)}
${['HDMI Out 1-3 Send','SDI Out 1-3 Send'].map(o=>['3/4','5/6','7/8'].map(c=>`- ${o}: Channel ${c}|N/A*,Audio In 1/2,Audio In 3/4,Audio In 5/6,Audio In 7/8,Audio In 9/10,USB In,Bluetooth In,Audio Player,${HS},Video Player/SRT In|Input on these channels of the output. Channels 1 and 2 carry the main or AUX mix.|143`).join('\n')).join('\n')}
${AL.map(a=>`- ${a}|Off,Dry,Pre Fader*,Post Fader|How the sound of ${a} is sent to channels 3 to 8.|143`).join('\n')}
= 10|Audio Follow|144|Lets the sound switch along with the picture.
- All|All Off,All On|Turns it on or off for all video inputs at once.|144
${AV.map(a=>`- ${a}|${OF}|Its sound is heard only while its picture is chosen.|144`).join('\n')}
${AI.map(a=>`- ${a}|Off*,${SRC}|This sound is heard only while the chosen picture is on.|144`).join('\n')}
${L(1,4,i=>`- PinP&Key ${i} Follow|${ON}|Also lets the sound follow the source of this inset.|144`)}
${L(1,2,i=>`- DSK ${i} Follow|${ON}|Also lets the sound follow the source of this DSK.|144`)}
= 11|Audio Auto Mixing|144|Shares out the volume between microphones by itself.
${JS(144)}
- Audio Auto Mixing|${OF}|Turns it on.|144
${AL.map((a,i)=>`- ${a}|${i<8?EN:DE}|Whether this input takes part.|144
- ${a}: Weight|r:0:100:100:1:%|Priority of this input. At 0 you do not hear it.|144`).join('\n')}
= 12|Audio Player|145|Eight pads that play sound files, in two banks.
${JS(145)}
- Audio Player Bank|Bank A*,Bank B|Set of eight players that the pads use.|145
${L(1,8,i=>`- Audio Player ${i}|ENTER|Sound under pad ${i}.|145
+ Import|ENTER|Loads a sound file.|145
+ Name|ENTER|Name of the sound.|145
+ Duration|INFO:|Length of the sound.|145
+ Offset Time|INFO:0.0|Point at which the sound starts. From 0.0 to the length of the clip.|145
+ Level|${LV}|Volume of the sound.|145
+ Fade In Time|r:0:0:10:.1:sec|How long the sound takes to come up.|145
+ Fade Out Time|r:0:0:10:.1:sec|How long the sound takes to go away.|145
+ Repeat|${ON}|Plays the sound over and over.|145
+ Pad Mode|Latch*,Pause,Replay,Momentary|Latch: press to start, press to stop. Pause: goes on where it stopped. Replay: starts again at every press. Momentary: plays while you hold the pad.|145
+ Pad Color|White*,Red,Green,Blue,Yellow,Magenta,Cyan,Dark Orange,Turquoise Green,Purple|Colour of the lit pad.|145
+ Playing Mode|BGM*,SE,Solo|BGM: one at a time. SE: plays over the others. Solo: stops all others.|145`)}
= 13|Stream/Record|146|Streams to the internet and records files, without a computer.
${JS(146)}
- Type|RTMP*,SRT Out|Way of sending the picture.|146
- Start/Stop|Stop,On Air|Starts or stops streaming and recording. With SRT Out the second choice is called Streaming.|146
${L(1,2,i=>`- Service ${i} Setup|ENTER|Where stream ${i} goes.|146|Type=RTMP
+ Service|Off*,Custom,YouTube Live,Facebook Live,Twitch|The platform, or Custom for another server.|146
+ URL|INFO:|Address of the streaming server.|146
+ Stream Key|ENTER|Key that the platform gives you.|146
+ Use Web Application|ENTER|Lets you fill in the address and key in a web app.|146`)}
- SRT Out Setup|ENTER|Connection of the SRT output.|146|Type=SRT Out
+ Mode|Caller*,Listener|Caller: this unit makes the connection. Listener: it waits for the other device.|146
+ Remote IP Address|INFO:0.0.0.0|Address of the receiving device.|146|Mode=Caller
+ Remote Port|r:0:2000:65535:1:|Port of the receiving device.|146|Mode=Caller
+ Local Port|r:0:5000:65535:1:|Port on which this unit waits.|146|Mode=Listener
+ Latency|r:80:80:8000:10:msec|${LAT}|146
+ Stream ID|ENTER|Must match the receiving device.|146|Mode=Caller
+ Encryption|None*,AES-128,AES-192,AES-256|Must match the receiving device.|146
+ Passphrase|ENTER|Must match the receiving device.|146|Encryption=AES-128,AES-192,AES-256
+ Use Web Application|ENTER|Lets you fill in these settings in a web app.|146
${ENC(147)}
= 14|Scene Memory|148|Saves and recalls 32 complete setups.
${JS(148)}
- Start Up|Last Memory*,${MEM}|What the unit starts with. Last Memory is the state just before it was turned off.|148
- Priority|Memory*,Panel|Whether a recalled memory or the present position of the controls counts.|148
- Memory Protect|${OF}|Prevents saving and clearing. A factory reset still erases everything.|148
- Load From Storage|ENTER|Loads memories (.VR120SCENE file) from an SD card or USB drive.|148
- Save To Storage|ENTER|Saves all memories to an SD card or USB drive.|148
- Button Assign|ENTER|Which memory sits under which button.|148
${L(1,8,i=>`+ VIDEO SWITCHER Button ${i}|${d(MEM,`${i}: MEMORY ${i}`)}|Memory under this button.|148`)}
- Fade Time|r:0:0:4:.1:sec|How long the change takes when you recall a memory.|148
${['Mix/Wipe',...N(1,4,i=>'PinP & Key '+i),'DSK 1','DSK 2'].map(x=>`- Fade: ${x}|${ON}|${x[0]=='M'?'Uses the mix or wipe':x[0]=='P'?'Fades the inset in':'Fades the DSK in'} when you recall a memory.|148`).join('\n')}
${LOADP.map(([n,w,o])=>`- Load Parameters: ${n}|${o?OF:ON}|${w?`Recalls this too: ${w[0].toLowerCase()+w.slice(1)}.`:`Recalls the ${n} settings too.`}|148`).join('\n')}
= 15|Macro|149|Records a row of button presses and plays it back.
${JS(149)}
- Load From Storage|ENTER|Loads macros (.RMC file) from an SD card or USB drive.|149
- Save To Storage|ENTER|Saves all macros to an SD card or USB drive.|149
- Button Assign|ENTER|Which macro sits under which button.|149
${L(1,8,i=>`+ VIDEO SWITCHER Button ${i}|${d(MAC,`${i}: MACRO ${i}`)}|Macro under this button.|149`)}
- Initialize|EXEC|Clears the macros.|149
= 16|Sequencer|149|Plays memories, macros and switches in a fixed order.
${JS(149)}
- Sequencer|${OF}|Turns the sequencer on.|149
- Repeat Execute|${OF}|Starts again after the last step.|149
- Auto Sequence|${OF}|Plays the steps by itself.|149
- Load From Storage|ENTER|Loads a list (.RSQ file) from an SD card or USB drive.|149
- Save To Storage|ENTER|Saves the list to an SD card or USB drive.|149
- Initialize|EXEC|Clears the list.|149
= 17|Still Image|150|Loads, saves and deletes the 16 stills in the unit.
- Load From Storage|ENTER|Loads a picture from an SD card or USB drive.|150
+ Still Image|${d(ST,'Still 1')}|Place where the loaded picture goes.|150
+ Load|ENTER|Shows a list of picture files: BMP, PNG or JPEG, 24-bit, in the size of the system format, with a name of at most 64 characters.|150
- Save To Storage|ENTER|Saves a still to an SD card or USB drive.|150
+ Still Image|${d(ST,'Still 1')}|The still to save.|150
+ Save|ENTER|Asks for a file name. Not possible for stills made with HDCP on.|150
- Save To Internal Storage|Enable*,Disable|With Disable, captured stills are gone when the power goes off.|150
- Delete Still Image|ENTER|Deletes stills.|150
+ Still Image|All,${d(ST,'Still 1')}|The still to delete, or all.|150
+ Delete|EXEC|Deletes it.|150
= 18|Video Player/SRT In|151|Plays a video from the unit, or takes in a picture over the network.
${JS(151)}
- Type|Video Player*,SRT In|Chooses between the two.|151
- Import|ENTER|Loads a video from an SD card or USB drive.|151|Type=Video Player
- Name|INFO:|File name of the loaded video.|151|Type=Video Player
- Duration|INFO:|Length of the loaded video.|151|Type=Video Player
- Skip Forward Time|r:0:0:5:.1:sec|How far one jump forward goes.|151|Type=Video Player
- Skip Backward Time|r:0:0:5:.1:sec|How far one jump back goes.|151|Type=Video Player
- Level|${LV}|Volume.|151|Type=Video Player
- Repeat|${OF}|Plays the video over and over.|151|Type=Video Player
- Start/Stop|Stopped,Started|Starts or stops the SRT input.|151|Type=SRT In
- SRT In Setup|ENTER|Connection of the SRT input.|151|Type=SRT In
+ Mode|Caller*,Listener|Caller: this unit makes the connection. Listener: it waits for the other device.|151
+ Capacity|Standard*,High|Standard takes up to 10 Mbps, High up to 20 Mbps. High does not work together with streaming, recording or SRT output.|151
+ Remote IP Address|INFO:0.0.0.0|Address of the sending device.|151|Mode=Caller
+ Remote Port|r:0:5000:65535:1:|Port of the sending device.|151|Mode=Caller
+ Local Port|r:0:2000:65535:1:|Port on which this unit waits.|151|Mode=Listener
+ Latency|r:80:80:8000:10:msec|${LAT}|151
+ Stream ID|ENTER|Must match the sending device.|151|Mode=Caller
+ Passphrase|ENTER|Must match the sending device.|151
+ Use Web Application|ENTER|Lets you fill in these settings in a web app.|151
= 19|Roland Fill+Key|152|Takes a picture and its key over one HDMI cable.
- Mode|Off*,DSK 1,DSK 2|DSK that is used for it. That DSK then goes to Roland Fill+Key mode by itself.|152
= 20|Freeze|152|Holds the incoming pictures still.
- Freeze|${OF}|Freezes the pictures.|152
- Type|All*,Select|All inputs, or only the ones you choose below.|152
${HS.split(',').map(x=>`- ${x}|${EN}|Whether this input is frozen.|152|Type=Select`).join('\n')}
= 21|Auto Switching|152|Changes the picture by itself.
- Auto Switching|${OF}|Turns it on.|152
- Type|Input Scan*,Scene Memory Scan,Beat Sync,Video Follows Audio,${J(1,4,i=>`PinP&Key ${i} Scan`)},DSK 1 Scan,DSK 2 Scan|What makes the picture change: time, the beat of the music or who is speaking.|152
- Scan Sequence|Normal*,Reverse,Random|Order of the pictures.|152|Type=Input Scan,Scene Memory Scan,Beat Sync,${J(1,4,i=>`PinP&Key ${i} Scan`)},DSK 1 Scan,DSK 2 Scan
- Scan Transition Time|${T4}|How long the change takes.|152|Type=Input Scan,Beat Sync,Video Follows Audio
- Scan Target|Video Input*,${J(1,4,i=>'PinP & Key '+i)},DSK 1,DSK 2|Where the picture changes: the main picture, an inset or a DSK.|152|Type=Input Scan,Beat Sync
${L(1,8,i=>`- Input ${i} Time|${SEC}|How long this input stays on. Off skips it.|152|Type=Input Scan`)}
${L(1,32,i=>`- Memory ${i} Time|${SEC}|How long before the next memory. Off skips it.|152|Type=Scene Memory Scan`)}
- Sync Source|${AIN}|Sound whose beat is followed.|153|Type=Beat Sync
- Scan Cycle|r:1:4:10:1:|Number of beats between two changes.|153|Type=Beat Sync
${AL.map(a=>`- ${a} Target|Off,${INP},${M32},${M100}|Picture, memory or macro for when this input is heard.|153|Type=Video Follows Audio
- ${a}: Threshold|r:-50:~-16:0:1:dB|Sound above this level counts.|153|Type=Video Follows Audio`).join('\n')}
- Audio Mix Target|Off,${INP},${M32},${M100}|What to show when several microphones are heard. Off follows them in order.|153|Type=Video Follows Audio
- Audio Silent Target|Off,${INP}|Picture for when nobody speaks. Off keeps the last one.|153|Type=Video Follows Audio
- Audio Redetection Time|r:0:4:30:.1:sec|Time after a change before it listens again.|153|Type=Video Follows Audio
${[...HS.split(','),...ST.split(','),'V.Player/SRT In'].map(x=>`- ${x} Time|${SEC}|How long this source stays on. Off skips it.|153|Type=${J(1,4,i=>`PinP&Key ${i} Scan`)},DSK 1 Scan,DSK 2 Scan`).join('\n')}
= 22|Ctl/Exp|154|Foot switch or pedal on the CTL/EXP jacks.
> Ctl/Exp 1;Ctl/Exp 2|154
- Ctl/Exp Type|Off*,Ctl A & Ctl B,Exp|A foot switch, a pedal or nothing.|154
${['A','B'].map(x=>ASG(`Ctl ${x}: `,'CTL',154,'|Ctl/Exp Type=Ctl A & Ctl B')).join('\n')}
${ASG('Exp: ','EXP',155,'|Ctl/Exp Type=Exp',0)}
- Exp Calibration|ENTER|Adjusts the pedal. Do this the first time you use one.|155|Ctl/Exp Type=Exp
= 23|RS-232/Tally/GPO/GPI/Keypad|156|Remote control and signals to and from other equipment.
> RS-232|156
- RS-232|${ON}|Allows remote control over RS-232.|156
- Baudrate|9600,38400,115200*|Speed. Must match the other device.|156
> Tally/GPO|156
- Template|HDMI Tally*,SDI Tally,GPO,HDMI Tally/GPO,SDI Tally/GPO|Fills in the 16 lines below in one go. Press VALUE to apply it.|156
${(()=>{const all=['PGM','PST'].flatMap(b=>[...HS.split(','),...ST.split(','),'Video Player/SRT In',...INP.split(',')].map(x=>b+' '+x)).concat(GPO.split(',')).join(',');return N(1,16,i=>`- TALLY/GPO ${i}|${d(all,i>12?'GPO '+(i-12):`${i%2?'PGM':'PST'} HDMI ${Math.ceil(i/2)}`)}|Signal on pin ${i} of the TALLY/GPIO connector. PGM: this picture is on air. PST: it is on the preview. GPO: a contact you switch yourself.|156`).join('\n')})()}
${[...N(1,3,i=>`AUX ${i} (PGM)`),...N(1,4,i=>`PinP&Key ${i} (PGM/PST)`),'DSK 1 (PGM/PST)','DSK 2 (PGM/PST)'].map(x=>`- Tally Settings: ${x}|${EN}|Lets the tally lights also follow this bus.|156`).join('\n')}
> GPI|156
${L(1,8,i=>ASG(`GPI ${i}: `,'CTL',156))}
> Numeric Keypad|156
${[...'0123456789+-*/.','Enter'].map(k=>ASG(`Keypad ${k}: `,'CTL',156,'',0)).join('\n')}
= 24|Network|158|Network settings and phone tethering.
- Priority|LAN*,Tethering|Which connection is used first for streaming.|158
- LAN Setup|ENTER|Address of the unit on the network.|158
+ Configure|Manual,Using DHCP*|Fill in the address yourself, or let the network give one.|158
${['IP Address','Subnet Mask','Default Gateway','DNS Server'].map(x=>`+ ${x}|INFO:|Fill in what your network needs.|158|Configure=Manual`).join('\n')}
- Start Tethering|EXEC|Uses the internet connection of your phone.|158
- Stop Tethering|EXEC|Stops using the phone.|158
- Network Information|ENTER|Shows the connection and the addresses in use.|158
- 2D Code for Smart Tally|ENTER|Shows a QR code that opens the tally page on a phone. Not shown without a network.|158
- User Name|INFO:user|Name that other devices need to log in.|158
- Network Password|ENTER|Password of four characters for devices that connect to the unit.|158
- MAC Address|INFO:|Hardware address of the unit.|158
= 25|Camera Control|159|Controls up to twelve network cameras.
- Camera ID|Camera 1*,${J(2,12,i=>'Camera '+i)}|The camera you control.|159
- Protocol|N/A*,JVC,Panasonic,Canon PTZ,VISCA over IP,PTZOptics,Avonic|Language of the camera.|159
- IP Address|INFO:192.168.0.101|Address of the camera.|159
- Login Name|ENTER|Needed for JVC cameras.|159|Protocol=JVC
- Password|ENTER|Needed for JVC cameras.|159|Protocol=JVC
- Camera Preset|${d(J(1,8,i=>'Preset '+i),'Preset 1')}|Position to recall or store.|159
- Recall|EXEC|Moves the camera to that preset.|159
- All Cameras Recall|${OF}|Recalls the preset on all twelve cameras at once.|159
- Store|EXEC|Saves the present position in the camera.|159
- Tally Channel|${d(HS,'HDMI 1')},SRT In|Input on which this camera comes in, so its tally light works.|159
= 26|SD Card/USB Memory|159|Ejects, formats and tests storage, and saves all settings.
- SD Card: Access Type|A*,B|Try the other type if the unit does not recognise the card. It takes effect at the next start.|159
${['SD Card','USB Memory'].map(x=>`- ${x}: Eject|EXEC|Makes it safe to take it out.|159
- ${x}: Format|EXEC|Erases it and makes it ready for the unit.|159
- ${x}: Speed Test|EXEC|Measures how fast it can be written.|159`).join('\n')}
- Restore All Settings|ENTER|Loads all settings from a .VR120 file. The present settings are overwritten.|159
- Backup All Settings|ENTER|Saves all settings to a file. Some, such as the test pattern, are left out.|159
= 27|System|160|Formats, panel, monitor and general settings.
- HDCP|${OF}|Allows copy-protected sources. With ON, nothing comes out of SDI OUT and USB STREAM.|160
- Output Format|ENTER|Format of the whole unit and of each output.|160
+ System Format|1080p*,720p|Main format.|160
${['HDMI','SDI'].flatMap(c=>N(1,3,i=>`+ ${c} Out ${i}|1080p*,1080i,720p|Format of ${c} OUT ${i}.|160`)).join('\n')}
+ USB Out|1080p*,720p|Format of the picture to the computer.|160
+ Stream/Record|1080p*,720p|Format of the stream.|160
- Frame Rate|60Hz,59.94Hz*,50Hz,30Hz,29.97Hz,25Hz,24Hz,23.98Hz|Pictures per second.|160
- Frame Rate: USB Out|30Hz,60Hz,29.97Hz,59.94Hz*,25Hz,50Hz|The choices depend on Frame Rate.|160
- Frame Rate: Stream/Record|30Hz,60Hz,29.97Hz,59.94Hz*,25Hz,50Hz|The choices depend on Frame Rate.|160
- Reference|Internal*,External,${J(1,6,i=>'SDI '+i)}|Clock of the unit: its own, a sync signal on REFERENCE IN, or an SDI input.|160
- Clock Adjust|r:-1920:0:1920:1:|Shifts the picture sideways against other equipment on the same clock.|160
- Line Adjust|r:-1200:0:1200:1:|Shifts the picture up or down against other equipment on the same clock.|160
- Lock Status|INFO:|Whether the unit follows the clock.|160
- Bluetooth Pairing|ENTER|Wireless sound from a phone.|160
+ Bluetooth|${OF}|Turns Bluetooth on.|160
+ Pairing|EXEC|Makes the unit visible for a new device.|160
+ Status|INFO:Off|Off, Pairing Mode, Not Connected or Connected.|160
- Date&Time|ENTER|Clock of the unit.|160
+ Configure|Manual,Using NTP|Set it yourself, or get it from the network.|160
+ Time Zone|INFO:|Your time zone.|160
+ Date Format|Month/Day/Year,Day/Month/Year,Year/Month/Day|Order of the date.|160
+ Clock Display Type|Analog*,Digital|Look of the clock when you use it as a source.|160
+ NTP Server|INFO:|Server that gives the time.|160|Configure=Using NTP
+ Manual|ENTER|Set date and time.|160|Configure=Manual
- Language|English*,日本語,简体中文|Language of the menu and the setup screens.|160
- Panel Operation|Dissolve*,PGM/PST|Dissolve: a press puts the source on air at once. PGM/PST: a press puts it on the preview, and CUT or AUTO puts it on air.|161
- Effects Transition Sync|${OF}|Lets insets and DSK that you see on the preview come along with the next change. Works with PGM/PST.|161|Panel Operation=PGM/PST
- Effects Spot|${ON}|Holding PVW or PGM shows only that layer.|161
- Analog Fader/Knob Mode|Catch*,Direct|Catch: a fader does nothing until it reaches the present value. Direct: the value jumps to the fader.|161
- Panel Lock|ENTER|Locks buttons, knobs and faders against accidents.|161
${LK.map(x=>{const [n,w]=x.split('|');return `+ ${n}|OFF,ON|${w}.|161`}).join('\n')}
- AUX Operation Target|AUX 1*,AUX 2,AUX 3|AUX bus that the eight buttons control when MODE is on AUX.|162
- AUX Linked PGM|Off*,Auto Link,Manual Link|Sends the picture on air to the AUX buses too. With both links, a VIDEO SWITCHER button breaks the link. Auto Link restores it at the next change, Manual Link when you press the lit button again.|162
${L(1,3,i=>`- AUX Linked PGM: AUX ${i}|${ON}|Whether AUX ${i} takes part.|162|AUX Linked PGM=Auto Link,Manual Link`)}
- Output Fade Assign: Time|r:0:~1:4:.1:sec|How long OUTPUT FADE takes.|162
- Output Fade Assign: Video Fade|N/A,Black*,White,AUX 1,AUX 2,AUX 3|What the picture fades to.|162
- Output Fade Assign: Audio Fade|${ON}|Fades the sound too.|162
${L(1,4,i=>ASG(`User ${i}: `,'USR',162,'',['Freeze','Auto Switching','Stream/Record','Sequencer'][i-1]))}
${L(1,4,i=>ASG(`Audio Effect ${i}: `,'EFF',163,'',['Auto Mixing','Loudness AGC','Adaptive NR','Reverb(Alternate)'][i-1]))}
${L(1,4,i=>`- Monitor Assign: Monitor ${i}|${d('N/A,Multi-View,Input-View,Still-View,Program,Sub Program,Preview,AUX 1,AUX 2,AUX 3,DSK 1 Source,DSK 2 Source',['Multi-View','Input-View','Still-View','Program'][i-1])}|Picture behind MONITOR ${i}.|164`)}
- LED Dimmer|r:1:8:8:1:|Brightness of the buttons and lights.|164
- LCD Dimmer|r:1:8:8:1:|Brightness of the built-in display.|164
- LCD Menu|Left*,Right|Side of the display where the menu stands.|164
${MV('Tally Frame','Red and green frames',164)}
${MV('AUX/Source Indicator','Yellow, magenta and green marks for insets, DSK and AUX',164)}
${MV('External Rec Indicator','Sign that a connected camera is recording',164)}
${MV('Audio Level Meter','Level meter',164)}
${[...AV,...AI,...AO.split(',')].map(x=>`- Level Meter Position: ${x}|Pre Fader(PFL),Post Fader(AFL)*|Whether the meter reads before or after the volume control.|164`).join('\n')}
${MV('Preview Label','Names of the pictures',165)}
- Label Edit|ENTER|Changes the names in the pictures.|165
- Label Size|Small,Normal*|Size of the names.|165
- Multi-View Layout: Left|${d('Program,Sub Program,Preview,AUX 1,AUX 2,AUX 3,DSK 1 Source,DSK 2 Source,Black','Preview')}|Large picture on the left.|165
- Multi-View Layout: Right|${d('Program,Sub Program,Preview,AUX 1,AUX 2,AUX 3,DSK 1 Source,DSK 2 Source,Black','Program')}|Large picture on the right.|165
- Input-View Layout|ENTER|Which source stands where in the Input-View.|165
${L(1,16,i=>`+ Input ${i}|${SRC},Stream/Record Status 1,Stream/Record Status 2,Date&Time,N/A|Source in place ${i}.|165`)}
- Auto Input Detect|${OF}|Switches to another input when the picture on air is lost.|165
- Auto Fan Control|${ON}|Lets the fan follow the temperature inside.|165
- Test Pattern: Pattern|${PAT}|Sends a test pattern.|165
- Test Pattern: Motion|Off*,Slow,Fast|Lets the pattern move.|165
- Test Tone: Level|Off*,-20 dB,-10 dB,0 dB|Sends a test tone at this level.|165
- Test Tone: Frequency L|500Hz,1kHz*,2kHz|Pitch of the left channel.|165
- Test Tone: Frequency R|500Hz,1kHz*,2kHz|Pitch of the right channel.|165
- Shut Down|EXEC|Turns the unit off.|165
- Factory Reset|EXEC|Returns everything to the factory settings.|165
- System Information|INFO:|Version of the system program.|165`;
const cats=[];let c,sb,last;
for(const l of src.split('\n')){if(!l)continue;const k=l[0],f=l.slice(2).split('|');
 if(k=='='){c={no:+f[0],n:f[1],p:+f[2],what:f[3],subs:[]};cats.push(c);sb=null}
 else if(k=='>'){sb={names:f[0].split(';'),p:+f[1],items:[]};c.subs.push(sb)}
 else{if(!sb){sb={names:[''],p:c.p,items:[]};c.subs.push(sb)}
  const o={n:f[0],raw:f[1],what:f[2],p:+f[3]},w=f[4]||'';if(!(o.p>107&&o.p<166)||!o.what||f.length>5)throw Error('menu line '+l);if(w=='!')o.ask=1;else if(w)o.when=w.split('&').reduce((a,x)=>{x.includes('=')?a.push(x):a[a.length-1]+='&'+x;return a},[]).map(x=>{const i=x.indexOf('=');return [x.slice(0,i),x.slice(i+1).split(',')]});
  if(o.raw=='ENTER'){o.t='enter';o.sub=[]}else if(o.raw=='EXEC')o.t='exec';else if(o.raw.startsWith('INFO:')){o.t='info';o.v=o.raw.slice(5)}
  else if(o.raw.startsWith('BY:')){const i=o.raw.lastIndexOf(':');Object.assign(o,{t:'opt',o:[],nodef:1,def:null,by:o.raw.slice(3,i).split(','),tab:TABLE[o.raw.slice(i+1)]})}
  else if(o.raw.startsWith('r:')){const r=o.raw.split(':'),q=x=>x=='INF'?-80.1:+x,sn=r[2][0]=='~',v=r[2].replace('~','');Object.assign(o,{t:'range',inf:r[1]=='INF',min:q(r[1]),def:v&&!sn?q(v):null,seen:sn?q(v):undefined,max:+r[3],step:+r[4],u:r.slice(5).join(':')||''})}
  else{o.t='opt';let a=o.raw.split(',');const i=a.findIndex(x=>x.endsWith('*')),j=a.findIndex(x=>x[0]=='~');a=a.map(x=>x.replace(/^~|\*$/g,''));o.o=a;o.def=i<0?null:a[i];if(j>=0)o.seen=a[j]}
  delete o.raw;if(k=='+')last.sub.push(o);else{if(sb.items.some(x=>x.n==o.n))throw Error('twice: '+l);sb.items.push(o);if(o.t=='enter')last=o}}}
/* the manual writes -INF for silence and gives no number below which that starts */
const fmt=(o,v)=>{if(v==null)return '';if(o.t!='range')return v;if(o.inf&&v<=o.min)return '-INF dB';if(o.u=='+')return (v>0?'+':'')+v;if(o.u=='Hz')return v<1000?(v<100?v.toFixed(1):Math.round(v))+'Hz':(v/1000).toFixed(v<10000?2:1)+'kHz';if(o.u=='kbps')return v.toLocaleString('en-US')+'kbps';return (Math.round(v*10)/10).toFixed(o.step<1?1:0)+(o.u=='%'?'%':o.u?' '+o.u:'')};
const tail=o=>o.def!=null?'. Default: '+fmt(o,o.def):'. The manual prints no default'+(o.seen!=null?`; its picture shows ${fmt(o,o.seen)}`:'')+'.';
window.VR120MENU={cats,fmt,start:o=>o.def??o.seen??null,
 opts:o=>o.by?'The choices depend on the line above.':o.t=='opt'?(o.o.length>16?o.o.slice(0,3).join(', ')+' … '+o.o.at(-1):o.o.join(', '))+tail(o):o.t=='range'?`${fmt(o,o.min)} to ${fmt(o,o.max)}${tail(o)}`:o.t=='exec'?'Press VALUE to run it':''};
}

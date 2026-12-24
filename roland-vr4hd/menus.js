/* Roland VR-4HD menus, from the Reference Manual, version 2.1 and later (menu list, pages 2 to 20) and the Owner's Manual (pages 11 to 42).
   Used by the guide and by the practice panel. Page numbers: Owner's Manual; Reference Manual plus 100.
   A page: @id|title|page that opens it|manual pages|button that opens it. Then its lines: place|name|values|what|pages|only when Item=a,b
   place: a number = row on that screen page, "c1 r2" = cell of the sound pages, - = in the plain list only: the manual does not picture it.
   values: a,b*,c (* = default)  r:min:default:max:step:unit  db:default (-Inf to +10.0 dB)  x (does something)  >page  i:text (only shown)  ! in front = only applied when you press VALUE */
{
const OO='OFF*,ON',ON='OFF,ON*',RAT=d=>'1.00:1,1.12:1,1.25:1,1.40:1,1.60:1,1.80:1,2.00:1,2.50:1,3.20:1,4.00:1,5.60:1,8.00:1,16.0:1,INF:1'.replace(d,d+'*');
const RES='480/576i,480/576p,720p,1080i,1080p,640 x 480,800 x 600,1024 x 768,1280 x 768,1280 x 1024,1366 x 768,1400 x 1050,1600 x 1200,1920 x 1200',SC='FULL*,LETTERBOX,CROP,DOT BY DOT',SCT='FULL always fills the screen. LETTERBOX shows the whole picture in its own shape. CROP fills the screen and cuts off what sticks out. DOT BY DOT does not scale.';
const WI='H-DOWN*,H-UP,V-RIGHT,V-LEFT,H-IN,H-OUT,V-IN,V-OUT,R-DOWN,L-DOWN,R-UP,L-UP,BLOCK,V-GRID,H-GRID,H-DOWN s,H-UP s,V-RIGHT s,V-LEFT s,H-IN s,H-OUT s,V-IN s,V-OUT s,R-DOWN s,L-DOWN s,R-UP s,L-UP s,BLOCK s,V-GRID s,H-GRID s';
const CSP='AUTO*,RGB-FULL,RGB-LIMIT,YCbCr',SRCS='IN1,IN2,IN3,IN4,IN5/6*,IN7/8,HDMI1,HDMI2,HDMI3,HDMI4,USB FROM PC',QU='1,2,3,4,QUAD';
const col=(a,b,p,first)=>['CONTRAST','SATURATION','BRIGHTNESS'].map((n,i)=>`${i||!first?'-':first}|${b}${n}|r:-64:0:63:1:|Changes the ${['contrast','strength of the colours','brightness'][i]} of ${a}.|${p}`).join('\n');
const LOCK=[['ALL','All buttons, knobs and faders at once, except SYSTEM SETUP and VALUE'],...[1,2,3,4].map(i=>['VIDEO INPUT CH'+i+' BUTTON',`VIDEO INPUT SELECT ${i}`]),['OUTPUT FADE BUTTON','OUTPUT FADE'],['KEY BUTTON','KEY'],['IN/OUT SETUP BUTTON','IN/OUT SETUP'],['MONITOR/PVW BUTTON','INPUT and OUTPUT'],['VFX/KEY LEVEL BUTTON','VIDEO FX/KEY LEVEL'],['FREEZE BUTTON','FREEZE'],['PinP BUTTON','PinP'],['SPLIT BUTTON','SPLIT'],['QUAD BUTTON','QUAD'],['CUT BUTTON','CUT'],['MIX BUTTON','MIX'],['WIPE BUTTON','WIPE'],['TRANSITION TIME KNOB','TIME'],...[1,2,3,4,5].map(i=>[`USER${i} BUTTON`,'USER '+i]),['USER SETUP BUTTON','USER SETUP'],...[1,2,3,4].map(i=>[`HDMI${i} LEVEL KNOB`,'HDMI knob '+i]),['HDMI SETUP BUTTON','HDMI SETUP'],['USB FROM PC KNOB','FROM PC'],['USB TO PC KNOB','TO PC'],['USB SETUP BUTTON','USB SETUP'],...[1,2,3,4].map(i=>[`INPUT${i} GAIN KNOB`,'GAIN '+i]),...[1,2,3,4].map(i=>[`INPUT${i} LEVEL FADER`,'fader '+i]),...[1,2,3,4].map(i=>[`INPUT${i} SETUP BUTTON`,`SETUP of channel ${i}`]),['INPUT5/6 LEVEL FADER','fader 5/6'],['INPUT5/6 SETUP BUTTON','SETUP of channel 5/6'],['INPUT7/8 LEVEL FADER','fader 7/8'],['INPUT7/8 SETUP BUTTON','SETUP of channel 7/8'],['MAIN OUT LEVEL FADER','the MAIN fader'],['MAIN OUT SETUP BUTTON','SETUP of MAIN'],['PHONES KNOB','PHONES'],['REVERB KNOB','REVERB'],['TOUCH PANEL','the touch screen']];
/* sound pages. e = the three cells of the equalizer, and their pages behind EDIT */
const eqc=(id,p)=>`c2 r1|EQ HI|r:-15:0:15:1:dB|Makes the high tones louder or softer.|${p}
c2 r2|EQ MID|r:-15:0:15:1:dB|Makes the middle tones louder or softer.|${p}
c2 r3|EQ LO|r:-15:0:15:1:dB|Makes the low tones louder or softer.|${p}`;
const eqp=(id,t,p)=>`@${id}hi|${t}: EQ HI|${id}|N${p}
=${id}|EQ HI
-|HI FREQ|r:1000:10000:20000:100:Hz|Which high tones the equalizer changes.|${p}
@${id}mid|${t}: EQ MID|${id}|N${p}
=${id}|EQ MID
-|MID FREQ|r:20:500:20000:10:Hz|Which middle tones the equalizer changes.|${p}
-|MID Q|r:0.5:1:16:.1:|How wide the changed part is.|${p}
@${id}lo|${t}: EQ LO|${id}|N${p}
=${id}|EQ LO
-|LO FREQ|r:20:100:500:5:Hz|Which low tones the equalizer changes.|${p}`;
const sm=(w,p)=>`h1|SOLO|${OO}|You hear only channels with SOLO on, in the headphones. The other outputs do not change. Blue is on.|${p},30
h2|MUTE|${OO}|Silences ${w}. Red is on.|${p},30`;
const base=(r,p,w)=>`c1 r${r}|GAIN|r:-42:0:42:.1:dB|Digital gain: makes ${w} louder or softer before the volume.|${p},26
c1 r${r+1}|LEVEL|db:0|Volume of ${w}. The same as its fader or knob. The manual gives no start value: here it starts at 0.0 dB.|${p},27
c1 r${r+2}|AUX SEND|db:0|How much of ${w} goes to the AUX bus.|${p},33
c1 r${r+3}|REV SEND|db:-Inf|How much of ${w} goes to the reverb.|${p},29`,DEL='r:0:0:500:.1:ms',dly=p=>`|DELAY|${DEL}|Holds the sound back, so that it matches the picture.|${p},35`;
const chan=i=>`
@a${i}|CH${i}|0|110,26,28|SETUP of channel ${i}
${sm('channel '+i,110)}
c1 r1|HA GAIN|r:0:0:64:1:dB|Gain of the microphone input. The same as the GAIN knob.|110,26
${base(2,110,'channel '+i)}
${eqc('a'+i,'110,28')}
c2 r4|GATE|${OO}|Takes away sound below a level that you set, such as hiss in the pauses.|110,28
c2 r5|COMP|${OO}|Compressor: makes loud parts softer, so that loud and soft lie closer together.|110,28
c3 r1|HPF|${OO}|Takes away low rumble, below 75 Hz.|110,28
c3 r4|PAN|pan|Places the sound left or right.|110,27
c3 r5${dly(110)}
${eqp('a'+i,'CH'+i,'110,28')}
@a${i}gate|CH${i}: GATE|a${i}|N110,28
=a${i}|GATE
-|GATE THRESHOLD|r:-80:-50:0:1:dB|Sound below this level is taken away.|110,28
-|GATE RELEASE|r:30:860:5000:10:ms|How long it takes until the sound is fully gone.|110,28
@a${i}comp|CH${i}: COMP|a${i}|N110,28
=a${i}|COMP
-|COMP THRESHOLD|r:-60:-30:0:1:dB|Sound above this level is made softer.|110,28
-|RATIO|${RAT('5.60:1')}|How strongly it is made softer. 1.00:1 does nothing.|110,28
-|ATTACK|r:0.2:1:100:.1:ms|How quickly it starts.|110,28
-|COMP RELEASE|r:30:380:5000:10:ms|How long it goes on after the sound drops below the threshold.|110,28
-|AUTO GAIN|${ON}|Sets the volume after the compressor by itself, from THRESHOLD and RATIO.|110,28
-|MAKEUP GAIN|r:-40:0:40:1:dB|Extra volume after the compressor. It is added to that of AUTO GAIN.|110,28`;
const line=(id,t,p,b,w,x='')=>`
@${id}|${t}|0|${p},26,28|${b}
${sm(w,p)}
${base(1,p,w)}
${eqc(id,p+',28')}
c3 r1${dly(p)}
${x}
${eqp(id,t,p+',28')}`;
const T=`
@r|SYSTEM SETUP|0|102,11|SYSTEM SETUP
@ch4|VIDEO CH4|r|102,14,16
1|INPUT ASSIGN|HDMI*,RGB,COMPOSITE|Which connector feeds video channel 4. The same as CH4 on the IN/OUT SETUP page.|102,15
2|RESOLUTION (EDID)|!AUTO*,${RES}|The picture format that the unit asks for on channel 4. AUTO offers every format it can take. Not used for a component signal.|102,14
3|SCALING TYPE|${SC}|How the picture of channel 4 is fitted. ${SCT}|102,16
4|H. POSITION|r:-1920:0:1920:1:|Moves the picture left or right.|102,16
5|V. POSITION|r:-1200:0:1200:1:|Moves the picture up or down.|102,16
6|H. SIZE|r:80:100:200:1:%|Makes the picture wider or narrower.|102,16
7|V. SIZE|r:80:100:200:1:%|Makes the picture higher or lower.|102,16
8|CONTRAST|r:-64:0:63:1:|Changes the contrast of channel 4.|102,16
9|SATURATION|r:-64:0:63:1:|Changes the strength of the colours of channel 4.|102,16
10|BRIGHTNESS|r:-64:0:63:1:|Changes the brightness of channel 4.|102,16
11|FLICK FILTER|r:0:7:10:1:|Makes flicker weaker.|102,16
12|INPUT CAPTURE|x|Takes a still picture of channel 4. The unit holds one, until you turn it off.|102,20
@tr|TRANSITION|r|N102,18
-|MIX|MIX*,FAM,NAM,MOSAIC|What the MIX button does. MIX blends. FAM keeps both pictures at full brightness. NAM starts with the brightest parts. MOSAIC changes through coarse blocks.|102,48
-|WIPE|${WI}|The pattern of the WIPE button. A pattern with an s has a soft edge.|102,48
-|TRANSITION TIME|r:0:1:4:.1:sec|How long a change takes. The same as the TIME knob. The manual gives no start value: here it starts at 1.0.|102,18
@pinp|PinP|r|N102,103,22
-|SIZE|1/2*,1/4,1/3|Width and height of the inset, compared with the whole picture.|102,22
-|BORDER WIDTH|r:0:3:15:1:|Width of the border around the inset.|102,22
-|BORDER COLOR|BLACK,WHITE*,GRAY,RED,GREEN,BLUE,YELLOW|Colour of the border.|102,22
-|PREVIOUS SELECT|${OO}|ON: when you press PinP, the inset uses the same channel as last time.|102,22
-|H. POSITION|r:-50:0:50:1:%|Moves the inset left or right.|103,22
-|V. POSITION|r:-50:0:50:1:%|Moves the inset up or down.|103,22
-|SHAPE|SQUARE,DIAMOND,CIRCLE,HEART|Shape of the inset. The manual marks no default: here it starts at SQUARE.|103,22
-|ASPECT|16:9*,1:1|Proportions of the inset.|103,22
-|H. CROPPING|r:1:100:100:1:%|Cuts off the sides of the inset.|103,22
-|V. CROPPING|r:1:100:100:1:%|Cuts off the top and bottom of the inset.|103,22
-|H. VIEW POSITION|r:-50:0:50:1:%|Which part of the picture you see in the inset, left or right.|103,22
-|V. VIEW POSITION|r:-50:0:50:1:%|Which part of the picture you see in the inset, up or down.|103,22
@vfx|VIDEO FX|r|21,103
1|EFFECT PATTERN|OFF*,NEGATIVE,EMBOSS,COLORIZE,COLOR PASS,POSTERIZE,SILHOUETTE,MONOCOLOR,FINDEDGE|The effect on the main picture. NEGATIVE turns light and colours around. EMBOSS looks like relief. COLORIZE adds colour. COLOR PASS keeps one colour. POSTERIZE uses few steps of brightness. SILHOUETTE makes dark parts black and light parts coloured. MONOCOLOR takes the colour away. FINDEDGE shows outlines.|103,21
2|VALUE|r:0:0:127:1:|How strong the effect is. 0 is off. The same as VIDEO FX on the VIDEO FX/KEY LEVEL button.|103,21
@key|KEY|r|N103,24,25
-|KEY SOURCE CH|OFF,CH1,CH2,CH3,CH4*,STILL|The picture that is laid on top. STILL uses the captured picture. With OFF, the KEY button does nothing.|103,25
-|KEY TYPE|CHROMA*,LUMI|CHROMA cuts out one colour, such as a green screen. LUMI cuts out black or white.|103,24
-|CHROMA KEY LEVEL|r:0:64:255:1:|How much of the colour is cut out. The same as KEY LEVEL on the VIDEO FX/KEY LEVEL button.|103,25
-|CHROMA KEY GAIN|r:0:0:255:1:|How soft the edge is.|103,25
-|CHROMA KEY COLOR|BLUE*,GREEN|The colour that is cut out.|103,24
-|CHROMA KEY HUE WIDTH|r:-127:0:127:1:|How wide the range of colours is.|103,25
-|CHROMA KEY HUE FINE|r:-127:0:127:1:|Shifts the middle of that range.|103,25
-|CHROMA KEY SAT WIDTH|r:-127:0:127:1:|How wide the range of colour strength is.|103,25
-|CHROMA KEY SAT FINE|r:0:0:255:1:|Shifts the middle of that range.|103,25
-|LUMI KEY LEVEL|r:0:64:255:1:|How much of the black or white is cut out.|103,25
-|LUMI KEY GAIN|r:0:0:255:1:|How soft the edge is.|103,25
-|LUMI KEY COLOR|BLACK*,WHITE|Cuts out black or white.|103,24
@split|SPLIT|r|N103,23
-|PATTERN|V. CENTER*,H. CENTER,V. STRETCH,H. STRETCH|V patterns put the two pictures side by side, H patterns one above the other. CENTER shows the middle part of each picture, STRETCH squeezes the whole picture into its half.|103,23
-|A-CENTER|r:0:50:100:1:%|Which part of the left or upper picture you see.|103,23|PATTERN=V. CENTER,H. CENTER
-|B-CENTER|r:0:50:100:1:%|Which part of the right or lower picture you see.|103,23|PATTERN=V. CENTER,H. CENTER
-|PREVIOUS SELECT|${OO}|ON: when you press SPLIT, the right or lower picture is the same channel as last time.|103,23
-|CENTER POSITION|r:-50:0:50:1:%|Moves the line between the two pictures.|103,23|PATTERN=V. CENTER,H. CENTER
@vout|VIDEO OUT|r|14,15,104
1|OUTPUT RESOLUTION|!AUTO*,${RES}|Format of HDMI OUT and the RGB/COMPONENT output. AUTO follows SYSTEM FORMAT. With 480/576i or 1080i there is no picture on RGB/COMPONENT.|104,14
2|SCALING TYPE|${SC}|How the main output is fitted. ${SCT}|104,15
3|OUTPUT H. POSITION|r:-1920:0:1920:1:|Moves the output picture left or right.|104,15
4|OUTPUT V. POSITION|r:-1200:0:1200:1:|Moves the output picture up or down.|104,15
5|OUTPUT H. SIZE|r:80:100:200:1:%|Makes the output picture wider or narrower.|104,15
6|OUTPUT V. SIZE|r:80:100:200:1:%|Makes the output picture higher or lower.|104,15
${col('the main output','OUTPUT ','104,15',7)}
-|OUTPUT COLOR SPACE|!${CSP}|How the colours are sent on HDMI OUT and RGB/COMPONENT.|104,15
-|OUTPUT DVI-D/HDMI|!DVI-D,HDMI*|The kind of signal on HDMI OUT.|104,15
${col('PVW OUT','PREVIEW ','104,15')}
-|PREVIEW COLOR SPACE|!${CSP}|How the colours are sent on PVW OUT.|104,15
-|PREVIEW DVI-D/HDMI|!DVI-D,HDMI*|The kind of signal on PVW OUT.|104,15
-|OUTPUT FADE|BLACK*,WHITE,STILL|What the OUTPUT FADE button does: fade to black, fade to white, or show the captured still picture with a cut.|104,19,20
-|OUTPUT FADE WHITE LEVEL|r:0:255:255:1:|How bright the white is.|104,19
-|OUTPUT FADE BLACK LEVEL|r:0:0:255:1:|How dark the black is.|104,19
-|OUTPUT FADE AUDIO FLW|${OO}|ON: the sound fades along with the picture.|104
@audio|AUDIO|r|31,32,104
1|AUTO MIXING SW|${OO}|Turns Auto Mixing on.|104,32
2|AUTO MIXING SETUP|>amix|Opens the AUTO MIXING screen.|104,32
3|ECHO CANCEL SW|${OO}|Turns Echo Cancel on.|104,31
4|ECHO CANCEL SETUP|>echo|Opens the ECHO CANCEL screen.|104,31
5|AUDIO FOLLOW SW|${OO}|Turns Audio Follow on.|104,34
6|AUDIO FOLLOW SETUP|>follow|Opens the AUDIO FOLLOW screen.|104,34
@mem|MEMORY|r|38,39,104
1|SAVE|>msel|Opens the MEMORY SELECT screen, where you save, rename and initialize the eight memories.|104,38
2|LOAD|>mload|Opens the MEMORY LOAD screen.|104,39
3|MANUAL MODE|${OO}|The Owner’s Manual says that ON keeps the present positions of the controls when you load a memory. The Reference Manual says the opposite. The practice panel follows the Owner’s Manual.|104,39
4|POWER ON LOAD|OFF*,1,2,3,4,5,6,7,8|The memory that is loaded when you turn the unit on.|104,39
@remote|REMOTE|r|124,105
1|MIDI Rx CHANNEL|r:1:1:16:1:|The MIDI channel that the unit listens to.|105
2|RS-232|${OO}|Turns control through the RS-232 connector on.|105,121
3|BAUDRATE|9600,19200,38400,115200*|Speed of the RS-232 connection. Both sides must be the same.|105,121
${[1,2,3,4].map(i=>`${i+3}|GPI ${i} TYPE|N/A*,${[1,2,3,4].map(j=>'VIDEO CH SEL '+j)},${[1,2,3,4,5,6,7,8].map(j=>'MEMORY LOAD '+j)},${[1,2,3,4,5].map(j=>'USER '+j)}|What an outside switch on control input ${i} does: choose a picture, load a memory, or press a USER button.|105,124`).join('\n')}
${[1,2,3,4].map(i=>`-|GPO ${i} TYPE|ONE SHOT*,ALT|Control output ${i}: ONE SHOT gives a signal of 1 second. ALT changes between on and off at each press.|105,125`).join('\n')}
@sys|SYSTEM|r|13,17,105
1|HDCP|!${OO}|ON lets in protected pictures, such as those of a Blu-ray player. Then only HDMI OUT and PVW OUT give a picture.|105,17
2|FRAME RATE|!59.94*,50|Pictures per second, in Hz. Your sources must match it. USB sends half as many: 29.97 or 25.|105,13
3|SYSTEM FORMAT|!720p,1080i,1080p*|The format of HDMI IN 1 to 3 and of the outputs. With 720p, only 720p fits. With 1080i or 1080p, both 1080 formats fit.|105,13
4|AUTO SWITCHING|${OO}|Turns automatic switching between channels 1 to 4 on.|105,19
5|AUTO SW TRANSITION TIME|r:0:0:4:.1:sec|How long a change takes during auto switching. TIME does not count then.|105,19
6|AUTO SWITCHING SETUP|>auto|Opens the settings of auto switching. The screen shows this line as AUTO SWITCHING [SETUP].|105,19
7|LCD BRIGHTNESS|LOW,HIGH*|Brightness of the built-in monitor.|106,10
-|LCD SCALING|16:9(CROP)*,FULL|How the picture is fitted on the built-in monitor.|106,10
-|MENU DISPLAY LEVEL|r:5:13:15:1:|Brightness of the menu.|106,11
-|LEVEL METER DISPLAY|${ON}|Shows the sound meters at the bottom of the built-in monitor.|106,10
-|INPUT CH LABEL DISPLAY|${ON}|Shows the names of the inputs on the built-in monitor. The menu list calls it INPUT CH LEVEL DISPLAY.|106,10
-|TALLY LABEL DISPLAY|${ON}|Shows the coloured border around the live picture.|106
-|NO SIGNAL BACK|BLACK*,BLUE|Colour of a channel without a picture.|106
-|UNFIT SIGNAL BACK|BLACK*,BLUE,THRU|What a channel shows when the format does not fit. THRU shows it anyway, perhaps with noise.|106
-|DEINTERLACE MODE|WEAVE,BOB*|How interlaced pictures are converted. WEAVE suits pictures with little movement, BOB pictures with much movement.|106,13
16|COLOR BAR OUTPUT|${OO}|Sends colour bars, to set up a screen. Always OFF after you turn the unit on.|106,15
17|TEST TONE OUTPUT|${OO}|Sends a test tone. Always OFF after you turn the unit on.|106
18|AUTO OFF|${ON}|Turns the unit off after 240 minutes without any use and without picture or sound.|106,40
19|PANEL LOCK|>lock|Opens the list of controls that you can lock.|107,39
20|FREEZE MODE|ALL*,SELECT|ALL: FREEZE holds all inputs. SELECT: you choose which input to hold.|107,20
21|TOUCH PANEL CALIBRATION|>calib|Corrects the touch screen when it reacts beside your finger.|107,42
22|FACTORY RESET|x|Puts everything back to the factory settings. The memories are lost too.|107,40
-|VERSION|i:|Shows the version of the software.|107
@auto|AUTO SWITCHING|sys|N105,106,19
-|AUTO SWITCHING TYPE|AUTO SCAN*,BEAT SYNC SWITCHING,VIDEO FOLLOWS AUDIO|AUTO SCAN changes after a set time. BEAT SYNC follows the beat of the music. VIDEO FOLLOWS AUDIO follows who is speaking.|105,19
${[1,2,3,4].map(i=>`-|SCAN TIME VIDEO INPUT${i}|r:0:5:120:1:sec|How long channel ${i} stays on. OFF skips it.|105|AUTO SWITCHING TYPE=AUTO SCAN`).join('\n')}
-|SCAN SEQUENCE|NORMAL*,RANDOM|NORMAL goes from 1 to 4. RANDOM picks any channel.|105|AUTO SWITCHING TYPE=AUTO SCAN
-|SYNC SOURCE|${SRCS}|The sound whose beat is followed.|106|AUTO SWITCHING TYPE=BEAT SYNC SWITCHING
-|CYCLE|r:1:4:16:1:|How many beats before the next picture.|106|AUTO SWITCHING TYPE=BEAT SYNC SWITCHING
-|BEAT SEQUENCE|NORMAL*,RANDOM|NORMAL goes from 1 to 4. RANDOM picks any channel.|106|AUTO SWITCHING TYPE=BEAT SYNC SWITCHING
${[1,2,3,4].map(i=>`-|VIDEO INPUT${i} SW|${ON}|OFF leaves channel ${i} out.|106|AUTO SWITCHING TYPE=BEAT SYNC SWITCHING`).join('\n')}
-|TIME|r:1:2:120:1:sec|How long the unit waits after a change before it listens again.|106|AUTO SWITCHING TYPE=VIDEO FOLLOWS AUDIO
${[1,2,3,4].map(i=>`-|INPUT${i} SENSE|r:0:50:100:1:|How easily AUDIO INPUT ${i} is noticed. Higher is easier.|106|AUTO SWITCHING TYPE=VIDEO FOLLOWS AUDIO`).join('\n')}
${[1,2,3,4].map(i=>`-|INPUT${i} SELECT|OFF,${QU.replace(i,i+'*')}|The picture when somebody speaks on AUDIO INPUT ${i}.|106|AUTO SWITCHING TYPE=VIDEO FOLLOWS AUDIO`).join('\n')}
-|MULTI INPUT SELECT|OFF,1,2,3,4,QUAD*|The picture when several inputs are heard at once.|106|AUTO SWITCHING TYPE=VIDEO FOLLOWS AUDIO
-|SILENT SELECT|OFF*,1,2,3,4,QUAD,AUTO SCAN|The picture when nobody speaks.|106|AUTO SWITCHING TYPE=VIDEO FOLLOWS AUDIO
@lock|PANEL LOCK|sys|N107,39
${LOCK.map(([n,w])=>`-|${n}|${OO}|${n=='ALL'?w+'.':`Locks ${w}.`}|107,39`).join('\n')}
@calib|TOUCH PANEL CALIBRATION|sys|42
@amix|AUTO MIXING|audio|108,32
-|AUTO MIXING|${OO}|Turns Auto Mixing on: the unit works the faders of the microphones for you.|108,32
${['HDMI1','HDMI2','HDMI3','HDMI4','CH1','CH2','CH3','CH4','CH5/6','CH7/8'].map(n=>`-|${n}|${/CH\d$/.test(n)?ON:OO}|Whether Auto Mixing also works on ${n}.|108,32
-|${n} WEIGHT|r:0:100:100:1:|Weight of ${n}: a higher number makes it stand out more. With 0 you do not hear it.|108,32`).join('\n')}
@echo|ECHO CANCEL|audio|108,31
-|ECHO CANCEL|${OO}|Turns Echo Cancel on. It takes the voice of the other side, from your loudspeaker, out of your microphones.|108,31
${[1,2,3,4].map(i=>`${i}|CH${i} DEPTH|r:1:5:10:1:|How strongly echo is taken out of channel ${i}.|108,31`).join('\n')}
${[1,2,3,4].map(i=>`${i+4}|CH${i} SW|${ON}|Whether Echo Cancel works on channel ${i}.|108,31`).join('\n')}
@msel|MEMORY SELECT|mem|109,38
@rename|RENAME MEMORY|msel|38
@mload|MEMORY LOAD|mem|109,39
@inout|IN/OUT SETUP|0|120,15,16|IN/OUT SETUP
4|CH4|HDMI*,RGB,COMPOSITE|Which connector feeds video channel 4: HDMI IN 4, RGB/COMPONENT 4 or COMPOSITE 4.|120,15
6|PVW|OUTPUT,INPUT*|What PVW OUT shows: the main output, or the four inputs together. It changes along with the INPUT and OUTPUT buttons.|120,16
7|USB|OUTPUT*,INPUT|What the computer gets over USB: the main output, or the four inputs together.|120,16
@fxk|VIDEO FX/KEY LEVEL|0|21,25|VIDEO FX/KEY LEVEL
=vfx|VALUE
=key|CHROMA KEY LEVEL
=key|LUMI KEY LEVEL
@user|USER SETUP|0|37,116|USER SETUP
@assign|USER SETUP:ASSIGN|user|116,37
${[1,2,3,4,5].map(i=>`${i}|USER${i} ASSIGN|${'NONE,ECHO CANCEL SW,AUTO MIXING SW,AUDIO FLW SW,AUTO SWITCHING SW,MEMORY SELECT,MEMORY LOAD,MUTE SELECT,MUTE GROUP,SOLO SELECT,SOLO GROUP,GPO,CH4 INPUT CAPTURE'.split(',').map(x=>x+(x==['AUTO SWITCHING SW','ECHO CANCEL SW','SOLO SELECT','MUTE SELECT','MEMORY SELECT'][i-1]?'*':'')).join()}|What USER button ${i} does.${i==1?' The menu list gives AUTO SWITCHING SW as the default. The panel print and the pictures say AUTO MIXING.':''}|116,37`).join('\n')}
${[1,2,3,4,5].map(i=>`${i<3?i+5:'-'}|USER${i} LED COLOR|${'RED,GREEN,BLUE,CYAN,MAGENTA,YELLOW'.split(',').map(x=>x+(x==['MAGENTA','YELLOW','BLUE','RED','CYAN'][i-1]?'*':'')).join()}|Colour of USER button ${i} when it is lit.|116,37`).join('\n')}
@mute|MUTE SELECT|0|117,30|USER 4
@solo|SOLO SELECT|0|117,30|USER 3
@mlsw|MEMORY LOAD SW|user|118,37
@mgrp|MUTE GROUP|user|119,30
@sgrp|SOLO GROUP|user|119,30
@gpo|GPO|user|119,125
1|CHANNEL|1*,2,3,4|The control output that this USER button works.|119,125
${[1,2,3,4].map(i=>`=remote|GPO ${i} TYPE|${i+1}`).join('\n')}
@usw|AUTO SWITCHING|user|N118,19
=sys|AUTO SWITCHING
=sys|AUTO SW TRANSITION TIME
=auto|AUTO SWITCHING TYPE
${[1,2,3,4].map(chan).join('')}
${line('a5','CH5/6','111','SETUP of channel 5/6','channel 5/6')}
${line('a7','CH7/8','111','SETUP of channel 7/8','channel 7/8')}
${[1,2,3,4].map(i=>line('h'+i,'HDMI'+i,'114','HDMI SETUP','HDMI '+i)).join('')}
${line('ufrom','USB FROM PC','115','USB SETUP','the computer','c2 r4|LOOP-BACK|OFF,ON*|ON: the sound that the computer sends goes to the main sound, so also back to the computer. OFF keeps it out of the main sound.|115,36')}
@uto|USB TO PC|0|115,27|USB SETUP
h2|MUTE|${OO}|Silences the sound that goes to the computer. Red is on.|115,30
c1 r1|LEVEL|db:0|Volume of the sound that goes to the computer. The same as the TO PC knob. The manual gives no start value: here it starts at 0.0 dB.|115,27
c1 r2|DELAY|${DEL}|Holds back the sound for the computer, so that it matches the picture.|115,35
@main|MAIN|0|112,29,33|SETUP of MAIN
h1|AUX MUTE|${OO}|Silences the AUX bus. Red is on.|112,30
h2|MAIN MUTE|${OO}|Silences the MAIN bus. Red is on.|112,30
c1 r1|MAIN LEVEL|db:0|Volume of the main mix. The same as the MAIN fader. The manual gives no start value: here it starts at 0.0 dB.|112,27
c1 r2|AUX LEVEL|db:-Inf|Volume of the AUX bus.|112,33
c1 r3|PHONES LVL|db:-Inf|Volume of the headphones. The same as the PHONES knob. The manual gives no start value: here it starts at -Inf, as in its picture.|112
c1 r4|MAIN LIMITER|${OO}|Keeps the main mix below a level that you set.|112,29
c1 r5|PHONES LIMITER|${OO}|Keeps the headphones below a level that you set.|112,29
${eqc('main','112,29')}
c2 r4|REVERB|db:-Inf|How much reverb you hear. The same as the REVERB knob. The manual gives no start value: here it starts at -Inf, as in its picture.|112,29
c2 r5|MB COMP|${OO}|Multi-band compressor: makes loud parts softer, separately for high, middle and low tones.|112,29
c3 r1|AUX DELAY|${DEL}|Holds back the sound of the AUX bus.|112,35
c3 r2|BUS SELECT|>bus|Opens the screen where you choose the mix for each output.|112,33
c3 r3|AUDIO FOLLOW|>follow|Opens the AUDIO FOLLOW screen. The button on the screen says AUDIO FLW.|112,34
c3 r4|SOLO CLEAR|x|Turns every SOLO off at once.|112,30
c3 r5|MUTE CLEAR|x|Turns every MUTE off at once.|112,30
${eqp('main','MAIN','112,29')}
@mainlim|MAIN LIMITER|main|N112,29
=main|MAIN LIMITER
-|MAIN LIMITER THRESHOLD|r:-40:-6:0:1:dB|The main mix stays below this level.|112,29
@mainpl|PHONES LIMITER|main|N112,29
=main|PHONES LIMITER
-|PHONES LIMITER THRESHOLD|r:-40:-6:0:1:dB|The headphones stay below this level.|112,29
@mainrev|REVERB|main|N112,29
=main|REVERB
-|REVERB TIME|r:0:1.5:5:.1:s|How long the reverb lasts.|112,29
-|REVERB TYPE|Room,Hall*|The sound of a room, or of a concert hall.|112,29
@mainmb|MB COMP|main|N112,29
=main|MB COMP
${[['HI','high',-20,'3.20:1'],['MID','middle',-16,'2.50:1'],['LO','low',-20,'3.20:1']].map(([a,b,t])=>`-|${a} THRES|r:-40:${t}:0:1:dB|${b[0].toUpperCase()+b.slice(1)} tones above this level are made softer.|112,29`).join('\n')}
${[['HI','high','3.20:1'],['MID','middle','2.50:1'],['LO','low','3.20:1']].map(([a,b,r])=>`-|${a} RATIO|${RAT(r)}|How strongly the ${b} tones are made softer. 1.00:1 does nothing.|112,29`).join('\n')}
@bus|BUS SELECT|main|113,33
1|MAIN|MAIN*,AUX|The mix on AUDIO OUT.|113,33
2|AUX|MAIN,AUX*|The mix on AUX OUT.|113,33
3|PHONES|MAIN*,AUX|The mix in the headphones.|113,33
4|USB|MAIN*,AUX|The mix that goes to the computer. The picture in the manual shows AUX, the list gives MAIN as the default.|113,33
@follow|AUDIO FOLLOW|main|113,34
-|AUDIO FOLLOW|${OO}|Turns Audio Follow on: you hear only the sounds that are set to ON for the picture on the output.|113,34
${['CH1','CH2','CH3','CH4','CH5/6','CH7/8','HDMI1','HDMI2','HDMI3','HDMI4','USB'].map((n,r)=>[1,2,3,4].map(c=>`-|${n} with video ${c}|${(r<4&&r!=c-1)||(r>5&&r<10&&r-6!=c-1)?'OFF*,ON':'OFF,ON*'}|Whether you hear ${n} while video channel ${c} is on the output. The start value is the one in the picture of the manual.|113,34`).join('\n')).join('\n')}
`;
const pages={};let P;
const parse=v0=>{const ap=v0[0]=='!',v=ap?v0.slice(1):v0,X=o=>ap?{...o,ap:1}:o;if(v=='x')return {t:'exec'};if(v=='pan')return {t:'pan',d:0};if(v[0]=='>')return {t:'go',to:v.slice(1)};let m;if(m=/^i:(.*)$/.exec(v))return {t:'info',v:m[1]};if(m=/^db:(.*)$/.exec(v))return {t:'db',d:m[1]=='-Inf'?-80.1:+m[1]};if(m=/^r:([^:]*):([^:]*):([^:]*):([^:]*):(.*)$/.exec(v))return {t:'num',min:+m[1],d:+m[2],max:+m[3],step:+m[4],u:m[5]};
 const o=v.split(',').map(x=>x.trim()),d=o.filter(x=>x.endsWith('*')).map(x=>x.slice(0,-1));return X({t:'opt',o:o.map(x=>x.replace(/\*$/,'')),d:d[0]??'',D:d})};
for(const l of T.split('\n')){if(!l.trim())continue;if(l[0]=='@'){const [id,t,up,p,b]=l.slice(1).split('|');P=pages[id]={id,t,up,b:b||'',pic:p[0]!='N',p:p.replace('N','').split(',').map(Number),items:[],deco:[]};continue}
 if(l[0]=='='){const [a,b,k]=l.slice(1).split('|');P.items.push({same:[a,b],k});continue}
 const [pos,n,v,w,p,wh]=l.split('|');if(!w||!p)throw Error('line '+l);const it={k:pos.trim(),n,w,p:p.split(',').map(Number),id:P.id+'/'+n,...parse(v)};
 if(it.t=='opt'&&!it.d){it.und=1;it.d=it.o[0]}if(wh){const i=wh.indexOf('=');it.when=[wh.slice(0,i),wh.slice(i+1).split(',')]}if(P.items.some(z=>z.n==n))throw Error('twice '+it.id);P.items.push(it)}
for(const p of Object.values(pages))p.items=p.items.map(i=>{if(!i.same)return i;const o=pages[i.same[0]].items.find(x=>x.n==i.same[1]);if(!o)throw Error('same '+i.same);return {...o,k:i.k||'-'}});
/* < and > on the HDMI and USB pages */
const ring={h1:['h4','h2'],h2:['h1','h3'],h3:['h2','h4'],h4:['h3','h1'],ufrom:['uto','uto'],uto:['ufrom','ufrom']};
/* EDIT in a cell opens this page */
const edit=id=>{const [p,n]=id.split('/');return {'EQ HI':p+'hi','EQ MID':p+'mid','EQ LO':p+'lo',GATE:p+'gate',COMP:p+'comp','MAIN LIMITER':'mainlim','PHONES LIMITER':'mainpl',REVERB:'mainrev','MB COMP':'mainmb'}[n]};
const fmt=(o,v)=>{if(v==null||v==='')return '';if(o.t=='db')return v<-80?'-Inf':v.toFixed(1)+'dB';if(o.t=='pan')return v==0?'CENTER':v<=-50?'LEFT':v>=50?'RIGHT':(v<0?'L':'R')+Math.abs(v);if(o.t=='num'){if(/^SCAN TIME/.test(o.n)&&!v)return 'OFF';if(o.u=='Hz')return v>=1000?(v/1000).toFixed(v>=10000?1:2)+'KHz':v+'Hz';return (o.step<1?v.toFixed(1):String(v))+(o.u||'')}return String(v)};
const range=o=>o.t=='opt'?o.o.join(', '):o.t=='num'?fmt(o,o.min)+' to '+fmt(o,o.max):o.t=='db'?'-Inf to 10.0dB':o.t=='pan'?'LEFT to CENTER to RIGHT':'';
window.VR4MENU={pages,ring,edit,fmt,range,CATS:[['ch4','VIDEO CH4'],['tr','TRANSITION'],['pinp','PinP'],['vfx','VFX'],['key','KEY'],['split','SPLIT'],['vout','VIDEO OUT'],['audio','AUDIO'],['user','USER'],['mem','MEMORY'],['remote','REMOTE'],['sys','SYSTEM']],LOCK};
}

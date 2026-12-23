/* Roland V-02HD MK II menu, from the Reference Manual, pages 38 to 55. Used by the guide and by the practice panel.
   @ id|title|page|what|at       one menu page. The id starts with the main menu it belongs to; at = which of the similar pages this one stands for
   - Name|values|what|page|when  when = "Item:a,b" (only for those values of another line)
   values: a,b*,c (* = default that the manual states; b~ = only shown so in a picture of the manual)   r:min:start:max:step:unit (start 5* or 5~ or empty; min INF = silent)
   f:min:start:max (a frequency in Hz)   PICK:a,b (choose, then confirm)   >id opens a page   EXEC   INFO:text */
{
const N=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)),L=(a,b,f)=>N(a,b,f).join('\n'),J=(a,b,f)=>N(a,b,f).join(',');
const d=(s,v,m='*')=>s.split(',').map(x=>x==v?x+m:x).join(','),OF='OFF*,ON',ON='OFF,ON*',COL='WHITE,YELLOW,CYAN,GREEN,MAGENTA,RED,BLUE,BLACK';
const LV='r:INF:0*:10:0.1:dB',TT='r:0:1*:4:0.1:sec',HP='r:-100:-40*:100:0.1:%',MEMS=J(1,8,i=>'MEMORY '+i),DL='r:0:0*:500:0.1:msec',ST2='OFF*,INPUT 1,INPUT 2,STILL IMAGE',BUS='MASTER OUTPUT*,AUX',LC='RED,GREEN,YELLOW,BLUE,MAGENTA,CYAN,WHITE,OFF';
const RT=v=>d('1.00:1,1.12:1,1.25:1,1.40:1,1.60:1,1.80:1,2.00:1,2.50:1,3.20:1,4.00:1,5.60:1,8.00:1,16.0:1,INF:1',v);
const EDID='INTERNAL*,SVGA (800x600),XGA (1024x768),WXGA (1280x800),FWXG (1366x768),SXGA (1280x1024),SXGA+ (1400x1050),UXGA (1600x1200),WUXGA (1920x1200),720p,1080i,1080p';
const FMT='480p,576p,720p,1080i,1080p*,SVGA (800x600),XGA (1024x768),WXGA (1280x800),FWXG (1366x768),SXGA (1280x1024),SXGA+ (1400x1050),UXGA (1600x1200),WUXGA (1920x1200),HD (1280x720),FHD (1920x1080)';
const pic=p=>['BRIGHTNESS|Lighter or darker.','CONTRAST|More or less difference between light and dark.','SATURATION|Stronger or paler colours.','RED|More or less red.','GREEN|More or less green.','BLUE|More or less blue.'].map(x=>{const [n,w]=x.split('|');return `- ${n}|r:-64:0*:63:1:|${w}|${p}`}).join('\n');
const inp=i=>`@ vin.${i}|INPUT ${i}|38|Settings of the picture on INPUT ${i}.|INPUT 1 and 2
- INPUT STATUS|INFO:ENTER|Shows what comes in, such as the format and the size of the picture.|38
- FLICKER FILTER|${OF}|Reduces flicker in the picture.|38
- FLIP H|${OF}|Swaps left and right.|38
- FLIP V|${OF}|Swaps top and bottom.|38
- EDID|${EDID}|What the switcher tells the connected device about the formats it accepts. INTERNAL offers them all.|38
${i==2?`- SHARED INPUT|${OF}|Uses the picture of INPUT 1 for INPUT 2 too, for example to get a second framing from one camera. The INPUT 2 connector is then ignored.|38`:''}
- ZOOM|r:10:100*:1000:0.1:%|Size of the picture.|38
- SCALING TYPE|FULL*,LETTERBOX,CROP,DOT BY DOT,MANUAL|How the picture is made to fit. FULL fills the screen and may change the shape. LETTERBOX shows everything in its own shape. CROP fills the screen in its own shape and cuts off the rest. DOT BY DOT does not scale.|38
- MANUAL SIZE H|r:-2000:0*:2000:1:|Your own width.|38|SCALING TYPE:MANUAL
- MANUAL SIZE V|r:-2000:0*:2000:1:|Your own height.|38|SCALING TYPE:MANUAL
- POSITION H|r:-1920:0*:1920:1:|Moves the picture sideways.|38
- POSITION V|r:-1200:0*:1200:1:|Moves the picture up or down.|38
${pic(38)}`;
const out=(i,n,w)=>`@ vout.${i}|${n}|39|${w}|${n}
- OUTPUT STATUS|INFO:|Shows the format of the output and whether it carries copy protection. Without a screen it says NOT CONNECTED.|39
${i==2?'- OUTPUT ASSIGN|PROGRAM,PREVIEW*|What this connector carries: the final picture or the preview.|39':''}
- COLOR SPACE|YPbPr(4:4:4)*,YPbPr(4:2:2),RGB(0-255),RGB(16-235)|How colours are sent. Match it with your screen when the colours are wrong.|39
- DVI-D/HDMI SIGNAL|HDMI*,DVI-D|Kind of signal on this HDMI connector.|39
${pic(39)}`;
/* sound of one input. mic = AUDIO IN 1 and 2: these also have gain, plug-in power, de-esser and voice changer */
const lvl=(p,mic)=>`${mic?`- ANALOG GAIN|r:0:0~:55:1:dB|Sensitivity of this input. Raise it until just before the level meter turns red.|${p}`:''}
- INPUT LEVEL|${LV}|Volume of this input.|${p}
- INPUT MUTE|${OF}|Silences this input for the moment.|${p}
${mic?`- PLUG-IN POWER|${OF}|Gives power to small microphones that need it. Keep it off for dynamic microphones and others that do not support it.|${p}`:''}
- MONO|OFF*,L ONLY,R ONLY,LR MIX|Sends only the left channel, only the right channel, or a mix of both to left and right.|${p}
- SOLO|${OF}|Lets you hear only this input in the headphones. Other outputs do not change.|${p}
- EFFECT PRESET|DEFAULT*,MEETING,INTERVIEW,AMBIENT MIC,WINDY FIELD|A ready-made set of effects. Loading one overwrites the high-pass filter, compressor and equalizer settings.|${p}
- DELAY|${DL}|Makes the sound later, to match the picture.|${p}
- REVERB SEND|r:0:0*:127:1:|How much of this sound goes to the reverb.|${p}
- HIGH PASS FILTER 80Hz|${OF}|Removes low rumble below 80 Hz.|${p}
- NOISE GATE|${OF}|Silences this input while the sound is softer than a set level, for example hiss.|${p}
- GATE THRESHOLD|r:-80:-48*:0:1:dB|Sound softer than this is removed.|${p}
- GATE RELEASE|r:30:500*:5000:10:ms|How long it takes to go fully silent.|${p}`;
const eq=p=>`- EQUALIZER|${OF}|Turns the three-band tone control on.|${p}
- Hi GAIN|r:-12:0*:12:0.1:dB|High sounds louder or softer.|${p}
- Hi FREQUENCY|f:1000:10000*:20000|Where the high band is.|${p}
- Mid GAIN|r:-12:0*:12:0.1:dB|Middle sounds louder or softer.|${p}
- Mid FREQUENCY|f:20:2000*:20000|Where the middle band is.|${p}
- Mid Q|r:0.5:1*:16:0.1:|How wide the middle band is.|${p}
- Lo GAIN|r:-12:0*:12:0.1:dB|Low sounds louder or softer.|${p}
- Lo FREQUENCY|f:20:100*:2000|Where the low band is.|${p}`;
const comp=p=>`- COMPRESSOR|${OF}|Makes loud parts softer, so the volume stays more even.|${p}
- COMP THRESHOLD|r:-80:-8*:0:1:dB|Sound louder than this is made softer.|${p}
- RATIO|${RT('2.50:1')}|How strongly the loud sound is made softer. 1.00:1 does nothing.|${p}
- ATTACK|r:0:30*:100:1:msec|How fast it starts working when the sound gets loud.|${p}
- COMP RELEASE|r:30:250*:5000:10:msec|How long it keeps working after the sound gets softer.|${p}
- MAKEUP GAIN|r:-40:0*:40:1:dB|Sets the volume after the compressor.|${p}`;
const mic=(k,n)=>`@ ain.${k}|AUDIO IN ${n}|44|Sound of the AUDIO IN ${n} socket.|AUDIO IN 1 and 2
${lvl(44,1)}
- DE-ESSER|${OF}|Softens sharp “s” sounds.|44
- SENS|r:0:80*:100:1:|How easily an “s” is detected.|44
- DEPTH|r:0:64*:100:1:|How strongly it is softened.|45
${comp(45)}
${eq(45)}
- VOICE CHANGER|${OF}|Changes the pitch and the character of a voice.|45
- PITCH|r:-12::12:1:|Higher or lower in steps of a semitone. 0 is the original pitch.|45
- FORMANT|r:-10:4*:10:1:|Character of the voice: minus is more masculine, plus is more feminine, 0 is the original voice.|45
- ROBOT|${OF}|Holds the voice at one pitch, like a robot.|45
- VOICE MIX|r:0:100*:100:1:|Balance between the original voice (0) and the changed voice (100).|45`;
const ln=(k,n,p,p2)=>`@ ain.${k}|${n}|${p}|Sound that comes in over ${k=='u'?'USB from a computer':'the HDMI connector INPUT '+k}.|${k=='u'?'USB IN':'HDMI IN 1 and 2'}
${lvl(p)}
${comp(46)}
${eq(p2)}`;
const dyn=p=>`- LIMITER|${OF}|Keeps the output from going over a set level.|${p}
- LIMIT THRESHOLD|r:-40:-6*:0:1:dB|That level.|${p}`;
/* VFX: every effect has its own lines, so the name of the effect stands in front here */
const BL='OFF (1x1),4x4,8x8,16x16,32x32,64x64*,128x128,256x256',vfx=(t,p,l)=>l.map(x=>{const [n,v,w]=x.split('|');return `- ${t}: ${n}|${v}|${w}|${p}|VFX TYPE:${t}`}).join('\n')+`\n- ${t}: MIX LEVEL|r:0:255*:255:1:|How strongly the effect is mixed in.|${p}|VFX TYPE:${t}`;
const mos=t=>vfx(t,42,['CONTROL 1 POSITION H|r:-100:0*:100:0.1:%|Moves the chosen area sideways.','CONTROL 2 POSITION V|r:-100:0*:100:0.1:%|Moves the chosen area up or down.','AREA SIZE|r:10:40*:100:0.1:%|Size of the chosen area. With the effect on, turn CONTROL 1 while pressing it.','CORRECTION H|r:-2000:0*:2000:1:|Fine width of the area.','CORRECTION V|r:-2000:0*:2000:1:|Fine height of the area.','BLOCK SIZE|'+BL+'|Size of the mosaic blocks. With the effect on, turn CONTROL 2 while pressing it.']);
const VT={'PART MOSAIC':'mosaic on a chosen area','BACKGROUND MOSAIC':'mosaic outside a chosen area','FULL MOSAIC':'mosaic on the whole picture','WAVE':'wavy picture','RGB REPLACE':'colours swapped','COLOR PASS':'black and white except one colour','NEGATIVE':'brightness and colours inverted','COLORIZE':'colour added','POSTERIZE':'fewer brightness steps','SILHOUETTE':'dark parts black, light parts coloured','EMBOSS':'relief','FIND EDGES':'outlines','MONOCOLOR':'one colour','HUE OFFSET':'hue shifted','SATURATION OFFSET':'colour strength shifted','VALUE OFFSET':'brightness shifted'};
/* jobs of a footswitch and of a pedal: first the group, then the job in that group */
const A5='AUDIO IN 1,AUDIO IN 2,USB IN,HDMI IN 1,HDMI IN 2',CT={'SW CONTROL':'INPUT 1 SW,INPUT 2 SW,EFFECT TYPE SW,VFX SW','TAKE':'◀AUTO TAKE▶,◀CUT▶','EFFECTS':'MIX,WIPE,PinP,KEY','AUDIO INPUT MUTE':A5,'AUDIO OUTPUT MUTE':'MASTER OUTPUT,AUX,USB OUT','AUDIO INPUT SOLO':A5,'VOICE CHANGER SW':'AUDIO IN 1,AUDIO IN 2','OUTPUT FADE':'LEFT,RIGHT','LOAD MEMORY':MEMS,'MEMORY SCAN':'NORMAL,REVERSE'};
const ctw={'SW CONTROL':'Works as this button.','TAKE':'Changes to the other picture, with the transition or as a cut.','EFFECTS':'Chooses this effect.','AUDIO INPUT MUTE':'Mutes this sound input.','AUDIO OUTPUT MUTE':'Mutes this sound output.','AUDIO INPUT SOLO':'Lets you hear only this input in the headphones.','VOICE CHANGER SW':'Turns the voice changer of this input on or off.','OUTPUT FADE':'Works as OUTPUT FADE turned fully to this side, or back to the centre.','LOAD MEMORY':'Recalls this memory.','MEMORY SCAN':'Each press recalls the next or the previous memory.'};
const CATS='N/A,SW CONTROL,TAKE,EFFECTS,STILL IMAGE,AUDIO INPUT MUTE,AUDIO OUTPUT MUTE,AUDIO INPUT SOLO,VOICE CHANGER SW,REVERB(MOMENTARY),REVERB(ALTERNATE),OUTPUT FADE,LOAD MEMORY,MEMORY SCAN';
const EX={'VIDEO FADER':['FADE*,◀CUT▶','The pedal works as the fader, or cuts between the inputs.'],'OUTPUT FADE':['LEFT,RIGHT','The pedal works as OUTPUT FADE, turned to this side.'],'AUDIO LEVEL':[A5+',MASTER OUTPUT,AUX,USB OUT','The pedal sets this volume.'],'VOICE CHANGER':[J(1,2,i=>`AUDIO IN ${i} PITCH,AUDIO IN ${i} FORMANT,AUDIO IN ${i} MIX`),'The pedal changes this setting of the voice changer.']};
const ctl=(k,i)=>`- CTL ${k} CATEGORY|${d(CATS,'SW CONTROL')}|Group of jobs for pedal ${k}.|50|CTL/EXP TYPE:CTL A & CTL B
${Object.entries(CT).map(([c,v])=>`- CTL ${k} VALUE (${c})|${c=='SW CONTROL'?d(v,`INPUT ${i} SW`):v}|${ctw[c]}|50|CTL ${k} CATEGORY:${c}`).join('\n')}`;
const FXA=[...N(1,2,i=>['ANALOG GAIN','LEVEL','DELAY','REVERB SEND','VOICE PITCH','VOICE FORMANT','VOICE MIX'].map(x=>`AUDIO IN ${i} ${x}`)).flat(),...['USB IN','HDMI IN 1','HDMI IN 2'].flatMap(a=>['LEVEL','DELAY','REVERB SEND'].map(x=>a+' '+x)),'MASTER OUTPUT LEVEL','AUX OUT LEVEL','USB OUT LEVEL','USB OUT DELAY','REVERB LEVEL'].join(',');
const OFA='BLACK,WHITE,STILL IMAGE,CONTRAST,AUDIO,BLACK&AUDIO,WHITE&AUDIO,STILL IMAGE&AUDIO';
const src=`@ vin|VIDEO INPUT|38|Settings of the incoming pictures.
- INPUT 1|>vin.1|Settings of INPUT 1.|38
- INPUT 2|>vin.2|Settings of INPUT 2.|38
${inp(1)}
${inp(2)}
@ vout|VIDEO OUTPUT|39|Settings of the outgoing pictures.
- PROGRAM OUT|>vout.1|The connector with the final picture.|39
- PREVIEW OUT|>vout.2|The connector with the preview and the menu.|39
- SCALING|>vout.3|Format, size and place of the output picture.|39
- USB OUT|>vout.4|The picture that goes to a computer.|39
${out(1,'PROGRAM OUT','The connector with the final picture.')}
${out(2,'PREVIEW OUT','The connector with the preview and the menu.')}
@ vout.3|SCALING|39|Format, size and place of the output picture.
- FORMAT|${FMT}|Output format. It changes when you push VALUE. 480p needs a frame rate of 59.94 Hz, 576p needs 50 Hz.|39
- ZOOM|r:10:100*:1000:0.1:%|Size of the picture.|39
- SIZE H|r:-2000:0*:2000:1:|Width.|39
- SIZE V|r:-2000:0*:2000:1:|Height.|39
- POSITION H|r:-1920:0*:1920:1:|Moves the picture sideways.|39
- POSITION V|r:-1200:0*:1200:1:|Moves the picture up or down.|39
@ vout.4|USB OUT|39|The picture that goes to a computer over USB STREAM.
- OUTPUT STATUS|INFO:|Shows whether a computer is connected, and whether by USB 3.0 or 2.0.|39
- OUTPUT ASSIGN|PROGRAM*,PREVIEW|What the computer gets: the final picture or the preview.|39
- CONNECTION RESET|EXEC|Connects to the computer again when the picture is broken or unstable.|39
- OUTPUT FORMAT|YUY2 & MJPEG*,YUY2|Which formats the computer can choose. YUY2 is uncompressed, Motion JPEG is compressed.|39
@ time|TRANSITION TIME|40|How long changes take.
- MIX/WIPE TIME|${TT}|Length of a mix or wipe that you start with a button.|40
- PinP TIME|${TT}|How long the inset takes to appear or disappear.|40
- KEY TIME|${TT}|How long the title or key picture takes to appear or disappear.|40
@ mix|MIX/WIPE|40|How one picture changes into the other.
- MIX TYPE|MIX*,FAM,NAM|MIX is an ordinary blend. FAM keeps both pictures at full brightness. NAM lets the brightest parts come in first.|40
- WIPE TYPE|HORIZONTAL*,VERTICAL,UPPER LEFT,UPPER RIGHT,LOWER LEFT,LOWER RIGHT,H-CENTER,V-CENTER,BOX|Shape of the wipe.|40
- WIPE DIRECTION|NORMAL*,REVERSE,ROUND TRIP|Direction of the wipe.|40
- WIPE BORDER COLOR|${d(COL,'WHITE')},SOFTEDGE|Colour of the line along the edge. SOFTEDGE makes a soft edge.|40
- WIPE BORDER WIDTH|r:0:2*:15:1:|Width of that line.|40
@ pip|PinP|40|The inset picture (picture in picture).
- WINDOW: POSITION H|${HP}|Moves the inset sideways. CONTROL 1 does this too.|40
- WINDOW: POSITION V|${HP}|Moves the inset up or down. CONTROL 2 does this too.|40
- WINDOW: SIZE|r:10:35*:100:0.1:%|Size of the inset.|40
- WINDOW: CROPPING H|r:0:100*:100:0.1:%|Width of the frame.|40
- WINDOW: CROPPING V|r:0:100*:100:0.1:%|Height of the frame.|40
- WINDOW: SHAPE|RECTANGLE*,CIRCLE,DIAMOND|Shape of the inset.|40
- WINDOW: BORDER COLOR|${d(COL,'WHITE')},SOFTEDGE|Colour of the border. SOFTEDGE makes a soft edge.|40
- WINDOW: BORDER WIDTH|r:0:1*:15:1:|Width of the border.|40
- VIEW: POSITION H|r:-50:0*:50:0.1:%|Moves the video inside the inset sideways.|40
- VIEW: POSITION V|r:-50:0*:50:0.1:%|Moves the video inside the inset up or down.|40
- VIEW: ZOOM|r:100:100*:1000:0.1:%|Enlarges the video inside the inset.|40
- PinP PROGRAM OUT MODE|MANUAL*,AUTO|What happens when you choose PinP with TYPE. MANUAL shows it on the preview first. AUTO puts it on the final output at once.|40
@ key|KEY|41|A title, logo or person over another picture.
- KEY SOURCE|INPUT 1,INPUT 2,STILL IMAGE*|The picture that lies on top.|41
- KEY TYPE|LUMINANCE-WHITE,LUMINANCE-BLACK*,CHROMA|What becomes see-through: white parts, black parts, or one colour such as green.|41
- KEY LEVEL|r:0:64*:255:1:|How much becomes see-through. CONTROL 1 does this too.|41
- KEY GAIN|r:0:0*:255:1:|How soft the edge is. CONTROL 2 does this too.|41
- MIX LEVEL|r:0:255*:255:1:|How solid the top picture is.|41
${[['POSITION H',HP,'Moves the top picture sideways.'],['POSITION V',HP,'Moves the top picture up or down.'],['SIZE','r:10:100*:100:0.1:%','Size of the top picture.'],['CROPPING H','r:0:100*:100:0.1:%','Width of the frame.'],['CROPPING V','r:0:100*:100:0.1:%','Height of the frame.']].map(([n,v,w])=>`- WINDOW: ${n}|${v}|${w}|41|KEY SOURCE:INPUT 1,INPUT 2`).join('\n')}
- VIEW: POSITION H|r:-50:0*:50:0.1:%|Moves the video inside the frame sideways.|41|KEY SOURCE:INPUT 1,INPUT 2
- VIEW: POSITION V|r:-50:0*:50:0.1:%|Moves the video inside the frame up or down.|41|KEY SOURCE:INPUT 1,INPUT 2
- VIEW: ZOOM|r:100:100*:1000:0.1:%|Enlarges the video inside the frame.|41|KEY SOURCE:INPUT 1,INPUT 2
- COLOR|GREEN,BLUE*|The colour that becomes see-through. For another colour, use SAMPLING MARKER.|41|KEY TYPE:CHROMA
- HUE WIDTH|r:-30:0*:30:1:|How wide a range of hues is removed.|41|KEY TYPE:CHROMA
- HUE FINE|r:0:120*:360:1:|The middle of that range of hues.|41|KEY TYPE:CHROMA
- SATURATION WIDTH|r:-30:0*:30:1:|How wide a range of colour strength is removed.|41|KEY TYPE:CHROMA
- SATURATION FINE|r:0:0*:255:1:|The middle of that range of colour strength.|41|KEY TYPE:CHROMA
- SAMPLING MARKER|${OF}|Shows a marker on the preview, to point at the colour that must go. It switches off by itself after sampling. It works while KEY is chosen with TYPE.|41|KEY TYPE:CHROMA
- MARKER POSITION H|r:-100:-25*:100:0.1:%|Moves the marker sideways. CONTROL 1 does this too.|41|SAMPLING MARKER:ON
- MARKER POSITION V|r:-100:-25*:100:0.1:%|Moves the marker up or down. CONTROL 2 does this too.|41|SAMPLING MARKER:ON
- SAMPLING EXECUTE|EXEC|Picks up the colour under the marker. The hue and saturation lines are then set for you.|41|SAMPLING MARKER:ON
- FILL TYPE|BUS*,MATTE|MATTE fills the title or picture with one colour.|41
- MATTE COLOR|${d(COL,'RED')}|That one colour.|41|FILL TYPE:MATTE
- EDGE TYPE|OFF*,BORDER,DROP,SHADOW,OUTLINE|The kind of edge around the title or picture.|41
- EDGE COLOR|${d(COL,'BLACK')}|Colour of that edge.|41
- EDGE WIDTH|r:0:4*:15:1:|Width of that edge.|41
- KEY PROGRAM OUT MODE|MANUAL*,AUTO|What happens when you choose KEY with TYPE. MANUAL shows it on the preview first. AUTO puts it on the final output at once.|41
@ vfx|VFX|42|An effect over the whole final picture.
- VFX|${OF}|Turns the effect on or off, like the VFX button.|42
- VFX TYPE|${d(Object.keys(VT).join(','),'PART MOSAIC')}|Which effect. ${Object.entries(VT).map(([a,b])=>a+': '+b).join('. ')}.|42
${mos('PART MOSAIC')}
${mos('BACKGROUND MOSAIC')}
${vfx('FULL MOSAIC',42,['CONTROL 1 BLOCK SIZE|'+BL+'|Size of the mosaic blocks.'])}
${vfx('WAVE',42,['CONTROL 1 GAIN|r:0:127*:255:1:|Height of the waves.','CONTROL 2 TYPE|r:1:4*:7:1:|Number of waves.'])}
${vfx('RGB REPLACE',43,['CONTROL 1 TYPE|OFF (R.G.B),B.R.G*,G.B.R,R.B.G,G.R.B,B.G.R|Which colours change places.'])}
${vfx('COLOR PASS',43,['CONTROL 1 TYPE|r:1:42*:63:1:|Which colour stays.'])}
${vfx('NEGATIVE',43,['CONTROL 1 TYPE|Cr,Cb,CbCr,Y*,YCr,YCb,YCbCr|Which parts of the picture are inverted.'])}
${vfx('COLORIZE',43,['CONTROL 1 TYPE|r:1:1*:8:1:|Kind of colour.'])}
${vfx('POSTERIZE',43,['CONTROL 1 LEVEL|r:1:3*:4:1:|Number of brightness steps.'])}
${vfx('SILHOUETTE',43,['CONTROL 1 TYPE|r:1:1*:128:1:|Hue of the light parts.'])}
${vfx('EMBOSS',43,['CONTROL 1 TYPE|r:1:1*:128:1:|Kind of relief.','CONTROL 2 CONTRAST|r:0:0*:15:1:|Contrast.'])}
${vfx('FIND EDGES',43,['CONTROL 1 FG COLOR|r:0:0*:15:1:|Colour of the outlines.','CONTROL 2 BG COLOR|r:0:3*:15:1:|Colour of the background.'])}
${vfx('MONOCOLOR',43,['CONTROL 1 Pb COLOR|r:0:0*:63:1:|Amount of blue.','CONTROL 2 Pr COLOR|r:0:0*:63:1:|Amount of red.'])}
${vfx('HUE OFFSET',44,['CONTROL 1 VALUE|r:0:180*:359:1:|How far the hue is shifted.'])}
${vfx('SATURATION OFFSET',44,['CONTROL 1 VALUE|r:-255:0*:255:1:|Colour strength.'])}
${vfx('VALUE OFFSET',44,['CONTROL 1 VALUE|r:-255:0*:255:1:|Brightness.'])}
@ ain|AUDIO INPUT|44|Sound that comes in.
- AUDIO IN 1|>ain.a|Sound of the AUDIO IN 1 socket.|44
- AUDIO IN 2|>ain.b|Sound of the AUDIO IN 2 socket.|44
- USB IN|>ain.u|Sound from the computer.|45
- HDMI IN 1|>ain.1|Sound that comes with the picture of INPUT 1.|46
- HDMI IN 2|>ain.2|Sound that comes with the picture of INPUT 2.|46
${mic('a',1)}
${mic('b',2)}
${ln('u','USB IN',45,46)}
${ln('1','HDMI IN 1',46,47)}
${ln('2','HDMI IN 2',46,47)}
@ aout|AUDIO OUTPUT|47|Sound that goes out.
- OUTPUT ASSIGN|>aout.o|Which mix each output carries.|47
- MASTER OUTPUT|>aout.m|The main mix.|47
- AUX|>aout.x|The second mix.|48
- USB OUT|>aout.u|The sound that goes to the computer.|48
@ aout.o|OUTPUT ASSIGN|47|Which mix each output carries.
- PHONES OUT|${BUS}|Mix in the headphones.|47
- USB OUT|${BUS}|Mix that goes to the computer.|47
- HDMI OUT PROGRAM|${BUS}|Mix on PROGRAM OUT.|47
- HDMI OUT PREVIEW|${BUS}|Mix on PREVIEW OUT.|47
@ aout.m|MASTER OUTPUT|47|The main mix.
- MASTER OUTPUT LEVEL|${LV}|Volume of the main mix.|47
- OUTPUT MUTE|${OF}|Silences the main mix for the moment.|47
- OUTPUT DELAY|${DL}|Makes the sound later.|47
${dyn(47)}
- REVERB|${OF}|Adds the sound of a room.|47
- LEVEL|r:0:0*:127:1:|How much reverb you hear.|47
- TYPE|ROOM*,HALL|ROOM sounds like a room, HALL like a concert hall.|47
- SIZE|r:1:10*:20:1:|Size of the room. Larger gives a longer reverb.|47
${eq(47)}
- MULTI BAND COMPRESSOR|${OF}|Evens out the volume in three bands separately.|47
- Hi THRESHOLD|r:-40:-20*:0:1:dB|High sound louder than this is made softer.|47
- Hi RATIO|${RT('3.20:1')}|How strongly.|48
- Mid THRESHOLD|r:-40:-16*:0:1:dB|Middle sound louder than this is made softer.|48
- Mid RATIO|${RT('2.50:1')}|How strongly.|48
- Lo THRESHOLD|r:-40:-20*:0:1:dB|Low sound louder than this is made softer.|48
- Lo RATIO|${RT('3.20:1')}|How strongly.|48
@ aout.x|AUX|48|The second mix, for example for a recording.
- AUX LEVEL|${LV}|Volume of the second mix.|48
- AUX MUTE|${OF}|Silences the second mix for the moment.|48
- AUX DELAY|${DL}|Makes the sound later.|48
${dyn(48)}
- AUX SEND|>aout.x.s|How much of each input goes to this mix.|48
- AUX EFFECT|>aout.x.e|Whether each input goes there with or without its effects.|48
@ aout.x.s|AUX SEND|48|How much of each input goes to the second mix.
${A5.split(',').map(a=>`- ${a}|r:INF:INF*:0:1:dB|Amount of ${a} in the second mix.|48`).join('\n')}
@ aout.x.e|AUX EFFECT|48|Whether each input goes to the second mix with or without its effects.
${A5.split(',').map(a=>`- ${a}|DRY,PRE FADER*,POST FADER|DRY: without effects. PRE FADER: with effects, and INPUT LEVEL does not matter. POST FADER: with effects, and INPUT LEVEL counts.|48`).join('\n')}
@ aout.u|USB OUT|48|The sound that goes to the computer.
- USB OUT LEVEL|${LV}|Volume of the sound to the computer.|48
- USB OUT MUTE|${OF}|Silences the sound to the computer for the moment.|48
- USB OUT DELAY|${DL}|Makes the sound later.|48
${eq(48)}
@ follow|AUDIO FOLLOW|49|Lets the sound change together with the picture.
- HDMI IN 1|${ON}|Lets you hear the sound of INPUT 1 only while its picture is chosen.|49
- HDMI IN 2|${ON}|Lets you hear the sound of INPUT 2 only while its picture is chosen.|49
- AUDIO IN 1|${ST2}|Lets you hear AUDIO IN 1 only with this picture. OFF: always.|49
- AUDIO IN 2|${ST2}|Lets you hear AUDIO IN 2 only with this picture. OFF: always.|49
- USB IN|${ST2}|Lets you hear the sound of the computer only with this picture. OFF: always.|49
@ mem|PRESET MEMORY|49|Eight memories for the settings and the state of the panel.
- LOAD|PICK:${d(MEMS,'MEMORY 1')}|Recalls a memory.|49
- SAVE|PICK:${d(MEMS,'MEMORY 1')}|Saves the present settings. Headphone volume and the menus PRESET MEMORY, CTL/EXP, CAPTURE IMAGE and SYSTEM are not included.|49
- INITIALIZE|PICK:${d(MEMS,'MEMORY 1')}|Puts one memory back to its factory state.|49
- NAME EDIT|PICK:${d(MEMS,'MEMORY 1')}|Gives a memory a name of up to 8 characters.|49
- START UP|LAST MEMORY*,${MEMS}|What is loaded when you turn the switcher on. LAST MEMORY goes on where you stopped.|49
- MEMORY PROTECT|${OF}|Blocks saving, initializing and renaming.|49
- FADE TIME|r:0:0*:4:0.1:sec|How long the inset takes to fade in when a memory with PinP is recalled.|49
${['VIDEO INPUT','VIDEO OUTPUT','TRANSITION TIME','MIX/WIPE/PinP/KEY'].map(x=>`- LOAD PARAMETER: ${x}|${ON}|Whether the ${x} settings are recalled too.|49`).join('\n')}
- LOAD PARAMETER: VIDEO FADER|INITIALIZE,ON*|What happens with the position of the fader. INITIALIZE recalls it when you have pushed the fader fully to one side.|49|LOAD PARAMETER: MIX/WIPE/PinP/KEY:ON
${['VFX','AUDIO INPUT','AUDIO OUTPUT','AUDIO FOLLOW'].map(x=>`- LOAD PARAMETER: ${x}|${ON}|Whether the ${x} settings are recalled too.|49`).join('\n')}
@ exp|CTL/EXP|50|What a footswitch or expression pedal does.
- CTL/EXP TYPE|OFF*,CTL A & CTL B,EXP|What is connected: CTL A & CTL B for a footswitch, EXP for an expression pedal.|50
${ctl('A',1)}
${ctl('B',2)}
- EXP CATEGORY|N/A,VIDEO FADER*,VFX MIX LEVEL,OUTPUT FADE,STILL IMAGE,AUDIO LEVEL,VOICE CHANGER,REVERB LEVEL|Group of jobs for the expression pedal.|51|CTL/EXP TYPE:EXP
${Object.entries(EX).map(([c,[v,w]])=>`- EXP VALUE (${c})|${v}|${w}|51|EXP CATEGORY:${c}`).join('\n')}
- EXP CALIBRATE|INFO:ENTER|Sets the lowest and highest position of the pedal. Do this the first time you use one.|51|CTL/EXP TYPE:EXP
@ cap|CAPTURE IMAGE|52|Takes one still picture from an input.
- CAPTURE SOURCE|INPUT 1*,INPUT 2|The input to take the still from.|52
- CAPTURE EXECUTE|EXEC|Takes the still. It replaces the one that is stored.|52
- SHORTCUT (INPUT SW)|DISABLE*,ENABLE|Lets you take a still by holding button 1 or 2.|52
- SAVE TO INTERNAL STORAGE|DISABLE,ENABLE*|ENABLE keeps the still after power off, but at 640 x 360. DISABLE keeps the full resolution, but only until you turn the switcher off.|52
- DELETE STILL IMAGE|EXEC|Removes the stored still.|52
@ sys|SYSTEM|52|Settings of the switcher itself.
- HDCP|${OF}|Lets copy-protected pictures in. The output is then protected too.|52
- FRAME RATE|59.94Hz~,50Hz|Pictures per second. It changes when you push VALUE.|52
- INPUT 1 SW ASSIGN|◀AUTO TAKE*,◀AUTO TAKE▶,◀CUT,◀CUT▶,◀TRANSFORM|Job of button 1. AUTO TAKE uses the transition, CUT changes at once. With arrows on both sides each press changes to the other input. TRANSFORM only lasts while you hold the button.|52
- INPUT 2 SW ASSIGN|AUTO TAKE▶*,◀AUTO TAKE▶,CUT▶,◀CUT▶,TRANSFORM▶|Job of button 2, in the same way.|52
- FADE TURN LEFT|${d(OFA,'BLACK&AUDIO')}|What OUTPUT FADE does when you turn it left.|52
- FADE TURN RIGHT|${d(OFA,'STILL IMAGE')}|What OUTPUT FADE does when you turn it right.|52
- AUDIO FX CTR 1|${d(FXA,'AUDIO IN 1 LEVEL')}|What CONTROL 1 adjusts while you hold VFX.|53
- AUDIO FX CTR 2|${d(FXA,'AUDIO IN 2 LEVEL')}|What CONTROL 2 adjusts while you hold VFX.|53
- PANEL LOCK|>sys.l|Chooses which buttons and knobs are locked.|53
- LED ASSIGN|>sys.d|Colours of the buttons, and which lights work.|54
- EFFECT TYPE SW ASSIGN|>sys.e|Which effects you can choose with TYPE.|54
- PREVIEW LABEL|${ON}|Shows the word PREVIEW on the preview screen.|54
- AUDIO LEVEL METER|${ON}|Shows the sound level meters on the preview screen.|54
- AUTO SWITCHING|${OF}|Changes the pictures by itself.|54
- TYPE|INPUT SCAN*,PRESET MEMORY SCAN|What is changed: the two inputs, or the saved memories.|54
- TIME|>sys.t|How long each picture or memory stays.|54
- SEQUENCE|NORMAL*,REVERSE,RANDOM|Order of the memories.|54|TYPE:PRESET MEMORY SCAN
- TEST PATTERN: PATTERN|OFF*,75% COLOR BAR,100% COLOR BAR,RAMP,STEP,HATCH|Sends a test picture.|54
- TEST PATTERN: MOTION|DISABLE*,SLOW,FAST|Lets the test picture move.|54
- TEST TONE: LEVEL|OFF*,-20dB,-10dB,0dB|Sends a test tone at this volume.|54
- TEST TONE: FREQUENCY L|500Hz,1kHz*,2kHz|Pitch of the tone on the left.|54
- TEST TONE: FREQUENCY R|500Hz,1kHz*,2kHz|Pitch of the tone on the right.|54
- AUTO INPUT DETECT|${ON}|Changes to the other input by itself when the picture on the final output disappears.|54
- AUTO OFF|${ON}|Turns the switcher off after 240 minutes without use, picture, sound and connected screen. From system version 1.08 the time is 20 minutes, says the update history.|54
- VIDEO FADER CALIBRATE|INFO:ENTER|Adjusts the fader when the picture no longer changes completely at the end.|55
- OUTPUT FADE CALIBRATE|INFO:ENTER|Adjusts the OUTPUT FADE knob.|55
- FACTORY RESET|EXEC|Puts everything back to the factory state. All memories and your still are lost. It takes about 40 seconds.|55
- VERSION|INFO:1.00|Version of the software in the switcher. 1.00 is what the picture in the manual shows.|55
@ sys.l|PANEL LOCK|53|Chooses which buttons and knobs are locked.
${[['ALL SW & VOLUME','Everything below together.'],['INPUT 1 SW','Button 1.'],['INPUT 2 SW','Button 2.'],['VIDEO FADER','The fader.'],['OUTPUT FADE','The OUTPUT FADE knob.'],['VFX SW','The VFX button.'],['EFFECT TYPE SW','The TYPE button.'],['CONTROL 1 ENCODER','The CONTROL 1 knob.'],['CONTROL 2 ENCODER','The CONTROL 2 knob.']].map(([n,w])=>`- ${n}|${OF}|${w}|53`).join('\n')}
@ sys.d|LED ASSIGN|54|Colours of the buttons, and which lights work.
- PROGRAM LED COLOR|${d(LC,'RED')}|Colour of button 1 or 2 when its picture is on the final output.|54
- PREVIEW LED COLOR|${d(LC,'GREEN')}|Colour of button 1 or 2 when its picture is on the preview.|54
- BG SELECT COLOR|${d(LC,'YELLOW')}|Colour of button 1 while it chooses the background, with PinP and KEY.|54
${[['ALL LED','All lights below together.'],['INPUT 1 LED','Button 1.'],['INPUT 2 LED','Button 2.'],['VIDEO FADER LED','The two lights beside the fader.'],['MENU LED','The MENU button.'],['VFX LED','The VFX button.'],['EFFECTS LED','The lights MIX, WIPE, PinP and KEY.'],['OUTPUT FADE LEFT LED','The light left of OUTPUT FADE.'],['OUTPUT FADE RIGHT LED','The light right of OUTPUT FADE.']].map(([n,w])=>`- ${n}|${ON}|${w}|54`).join('\n')}
@ sys.e|EFFECT TYPE SW ASSIGN|54|Which effects you can choose with TYPE.
${[['MIX','the mix'],['WIPE','the wipe'],['PinP','the inset picture'],['KEY','the key']].map(([n,w])=>`- ${n}|DISABLE,ENABLE*|Whether TYPE can choose ${w}.|54`).join('\n')}
@ sys.t|TIME|54|How long each picture or memory stays with automatic switching.
${N(1,2,i=>`- INPUT ${i} TIME|OFF,${d(J(5,120,k=>k+'sec'),'5sec')}|How long INPUT ${i} stays. OFF skips it.|54`).join('\n')}
- SCAN TRANSITION TIME|${TT}|Length of the change between the inputs.|54
${N(1,8,i=>`- MEMORY ${i} TIME|OFF,${d(J(1,120,k=>k+'sec'),'5sec')}|How long memory ${i} stays. OFF skips it.|54`).join('\n')}`;
const pages={};let c;const mk=x=>x.replace(/[*~]$/,'');
for(const l of src.split('\n')){if(!l.trim())continue;const f=l.slice(2).split('|');
 if(l[0]=='@'){if(pages[f[0]])throw Error('twice '+f[0]);c=pages[f[0]]={id:f[0],n:f[1],p:+f[2],what:f[3],at:f[4]||'',items:[]};continue}
 const o={n:f[0],what:f[2],p:+f[3]};let r=f[1];if(!r||!(o.p>37&&o.p<56)||!o.what||f.length>5)throw Error('menu line '+l);
 if(f[4]){const i=f[4].lastIndexOf(':');o.when=[f[4].slice(0,i),f[4].slice(i+1).split(',')]}
 const st=x=>{if(x=='')return;const v=/^INF/.test(x)?-80.1:parseFloat(x);if(x.endsWith('*'))o.def=v;else o.pic=v};
 if(r[0]=='>'){o.t='enter';o.to=r.slice(1)}else if(r=='EXEC')o.t='exec';else if(r.startsWith('INFO:')){o.t='info';o.v=r.slice(5)}
 else if(r.startsWith('r:')){const q=r.split(':');Object.assign(o,{t:'range',inf:q[1]=='INF',min:q[1]=='INF'?-80.1:+q[1],max:+q[3],step:+q[4],u:q.slice(5).join(':')});st(q[2])}
 else if(r.startsWith('f:')){const q=r.split(':');Object.assign(o,{t:'range',hz:1,min:+q[1],max:+q[3],u:'Hz'});st(q[2])}
 else{const m=/^(PICK):/.exec(r);if(m){o.do=m[1];r=r.slice(5)}const a=r.split(','),i=a.findIndex(x=>/[*~]$/.test(x));o.t='opt';o.o=a.map(mk);if(i>=0)o[a[i].endsWith('*')?'def':'pic']=o.o[i];if(i<0)o.pic=o.o[0]}
 if(c.items.some(x=>x.n==o.n))throw Error('twice: '+c.id+' '+l);c.items.push(o)}
for(const q of Object.values(pages))for(const o of q.items){if(o.t=='enter'&&!pages[o.to])throw Error('no page '+o.to);if(o.when&&!q.items.some(x=>x.n==o.when[0]&&o.when[1].every(v=>x.o.includes(v))))throw Error('when '+q.id+' '+o.n)}
pages['ain.u'].items.find(o=>o.n=='GATE RELEASE').p=46;for(const k of ['1','2'])for(const n of ['ATTACK','COMP RELEASE','MAKEUP GAIN'])pages['ain.'+k].items.find(o=>o.n==n).p=47;
const cats=['vin','vout','time','mix','pip','key','vfx','ain','aout','follow','mem','exp','cap','sys'];
/* values as the pictures write them: 100.0%, 1.0sec, 0.0dB, -48dB, 10.0kHz */
const fmt=(o,v)=>{if(v==null)return '';if(o.t!='range')return v;if(o.inf&&v<=-80.05)return '-INFdB';if(o.hz)return v>=1000?(v/1000).toPrecision(3)+'kHz':v.toPrecision(3)+'Hz';return (o.step<1?v.toFixed(1):String(v))+o.u};
const start=o=>o.def!=null?` Default: ${fmt(o,o.def)}.`:o.do?'':o.pic!=null&&(o.t!='opt'||o.o[0]!=o.pic||/^(FRAME RATE|TAP RESET)$/.test(o.n))?` The manual prints no default; its picture shows ${fmt(o,o.pic)}.`:/^LOAD FROM/.test(o.n)?'':' The manual prints no default.';
window.V02MENU={pages,cats,fmt,opts:o=>o.t=='opt'?(o.o.length>16?o.o.slice(0,3).join(', ')+' … '+o.o.at(-1):o.o.join(', '))+'.'+start(o):o.t=='range'?`${fmt(o,o.min)} to ${fmt(o,o.max)}.`+start(o):o.t=='exec'?'Press VALUE to run it':''};
}

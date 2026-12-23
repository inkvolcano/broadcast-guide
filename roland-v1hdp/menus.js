/* Roland V-1HD+ menu, from the Reference Manual, pages 44 to 60. Used by the guide and by the practice panel.
   @ id|title|page|what|at       one menu page. The id starts with the main menu it belongs to; at = which of the similar pages this one stands for
   - Name|values|what|page|when  when = "Item:a,b" (only for those values of another line)
   values: a,b*,c (* = default that the manual states; b~ = only shown so in a picture of the manual)   r:min:start:max:step:unit (start 5* or 5~ or empty; min INF = silent)
   f:min:start:max (a frequency in Hz)   PICK:a,b (choose, then confirm)   >id opens a page   EXEC   INFO:text */
{
const N=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)),L=(a,b,f)=>N(a,b,f).join('\n'),J=(a,b,f)=>N(a,b,f).join(',');
const d=(s,v,m='*')=>s.split(',').map(x=>x==v?x+m:x).join(','),OF='OFF*,ON',ON='OFF,ON*',COL='WHITE,YELLOW,CYAN,GREEN,MAGENTA,RED,BLUE,BLACK',HS='HDMI 1,HDMI 2,HDMI 3,HDMI 4,STILL 1,STILL 2,STILL 3,STILL 4',ST='STILL 1,STILL 2,STILL 3,STILL 4';
const LV='r:INF:0*:10:0.1:dB',DG='r:-42:0*:42:0.1:dB',TT='r:0:1*:4:0.1:sec',PC='r:-50:0*:50:0.1:%',MEMS=J(1,8,i=>'MEMORY '+i);
const RT=v=>d('1.00:1,1.12:1,1.25:1,1.40:1,1.60:1,1.80:1,2.00:1,2.50:1,3.20:1,4.00:1,5.60:1,8.00:1,16.0:1,INF:1',v);
const EDID='INTERNAL*,SVGA (800x600),XGA (1024x768),WXGA (1280x800),FWXGA (1366x768),SXGA (1280x1024),SXGA+ (1400x1050),UXGA (1600x1200),WUXGA (1920x1200),720p,1080i,1080p';
const pic8=['BRIGHTNESS|Lighter or darker.','CONTRAST|More or less difference between light and dark.','SATURATION|Stronger or paler colours.'],rgb=['RED|More or less red.','GREEN|More or less green.','BLUE|More or less blue.'];
const adj=(l,a,b,p)=>l.map(x=>{const [n,w]=x.split('|');return `- ${n}|r:${a}:0*:${b}:1:|${w}|${p}`}).join('\n');
const inp=i=>`@ vin.${i}|INPUT ${i}${i==4?' (SCALER)':''}|44|Settings of the picture on INPUT ${i}.|INPUT 1 to 4
- INPUT STATUS|>vin.${i}.s|Shows the format of the picture that comes in.|44
- INPUT ASSIGN|HDMI*,${ST}|What cross-point buttons ${i} show: the picture from the socket, or a still image from the memory.|44
${i==4?`- FLICKER FILTER|${OF}|Reduces flicker in the picture.|44`:''}
- FLIP H|${OF}|Swaps left and right.|44
- FLIP V|${OF}|Swaps top and bottom.|44
${i==4?`- EDID|${EDID}|What the switcher tells the connected device about the formats it accepts. INTERNAL offers them all.|44
- ZOOM|r:10:100*:1000:0.1:%|Size of the picture.|44
- SCALING TYPE|FULL*,LETTERBOX,CROP,DOT BY DOT,MANUAL|How the picture is made to fit. FULL fills the screen and may change the shape. LETTERBOX shows everything in its own shape. CROP fills the screen in its own shape and cuts off the rest. DOT BY DOT does not scale.|44
- MANUAL SIZE H|r:-2000:0*:2000:1:|Your own width.|44|SCALING TYPE:MANUAL
- MANUAL SIZE V|r:-2000:0*:2000:1:|Your own height.|44|SCALING TYPE:MANUAL
- POSITION H|r:-1920:0*:1920:1:|Moves the picture sideways.|44
- POSITION V|r:-1200:0*:1200:1:|Moves the picture up or down.|44`:''}
${adj(pic8,-32,31,44)}
${i==4?adj(rgb,-64,63,44):''}
@ vin.${i}.s|INPUT ${i}${i==4?' (SCALER)':''}|44|Shows the format of the picture that comes in.|INPUT STATUS
${[['STATUS','Whether a picture comes in.'],['H PIXELS','Width of the picture.'],['V PIXELS','Height of the picture.'],['FRAME RATE','Pictures per second.'],['SCAN TYPE','Interlaced or progressive.'],['HDCP','Says DETECT when the picture is copy protected.']].map(([n,w])=>`- ${n}|INFO:|${w}|44`).join('\n')}`;
const chroma=(p,w)=>`- COLOR|GREEN,BLUE*|The colour that becomes see-through. For another colour, use SAMPLING MARKER.|${p}|${w}
- HUE WIDTH|r:-30:0*:30:1:|How wide a range of hues is removed.|${p}|${w}
- HUE FINE|r:0:240*:360:1:|The middle of that range of hues.|${p}|${w}
- SATURATION WIDTH|r:-128:0*:127:1:|How wide a range of colour strength is removed.|${p}|${w}
- SATURATION FINE|r:0:0*:255:1:|The middle of that range of colour strength.|${p}|${w}
- SAMPLING MARKER|${OF}|Shows a cross on the preview, to point at the colour that must go. It switches off by itself after sampling.|${p}|${w}
- MARKER POSITION H|r:-50:0*:50:1:%|Moves the cross sideways.|${p}|SAMPLING MARKER:ON
- MARKER POSITION V|r:-50:0*:50:1:%|Moves the cross up or down.|${p}|SAMPLING MARKER:ON
- SAMPLING EXECUTE|EXEC|Picks up the colour under the cross. The hue and saturation lines are then set for you.|${p}|SAMPLING MARKER:ON`;
const fill=(p,w='')=>`- FILL TYPE|BUS*,MATTE|MATTE fills the title or picture with one colour.|${p}${w}
- MATTE COLOR|${d(COL,'RED')}|That one colour.|${p}|FILL TYPE:MATTE
- EDGE TYPE|OFF*,BORDER,DROP,SHADOW,OUTLINE|The kind of edge around the title or picture.|${p}${w}
- EDGE COLOR|${d(COL,'BLACK')}|Colour of that edge.|${p}${w}
- EDGE WIDTH|r:0:3*:14:1:|Width of that edge.|${p}${w}`;
/* sound of one input. s = has mono, m = microphone input */
const FX='DEFAULT*,MEETING,INTERVIEW,AMBIENT MIC';
const snd=(p,p2,mic,lin)=>`- REVERB SEND|r:0:0*:127:1:|How much of this sound goes to the reverb.|${p}
- DELAY|r:0:0*:500:0.1:msec|Makes the sound later, to match the picture.|${p}
- EFFECT PRESET|${FX}|A ready-made set of effects. Loading one overwrites the filter, gate, ${mic?'de-esser, ':''}compressor and equalizer settings below.|${p}
- HIGH PASS FILTER 80Hz|${OF}|Removes low rumble below 80 Hz.|${p}
- NOISE GATE|${OF}|Silences this input while the sound is softer than a set level, for example hiss.|${p}
- GATE THRESHOLD|r:-80:-48*:0:1:dB|Sound softer than this is removed.|${p}
- GATE RELEASE|r:30:500*:5000:10:ms|How long it takes to go fully silent.|${p}
${mic?`- DE-ESSER|${OF}|Softens sharp “s” sounds.|${p}
- SENS|r:0:80*:100:1:|How easily an “s” is detected.|${p}
- DEPTH|r:0:64*:100:1:|How strongly it is softened.|${p}`:''}
- COMPRESSOR|${OF}|Makes loud parts softer, so the volume stays more even.|${p}
- COMP THRESHOLD|r:-50:-8*:0:1:dB|Sound louder than this is made softer.|${p}
- RATIO|${RT('2.50:1')}|How strongly the loud sound is made softer. 1.00:1 does nothing.|${p}
- ATTACK|r:0:30*:100:1:ms|How fast it starts working when the sound gets loud.|${p}
- COMP RELEASE|r:30:250*:5000:10:ms|How long it keeps working after the sound gets softer.|${p}
- MAKEUP GAIN|r:-40:0*:40:1:dB|Sets the volume after the compressor.|${p}
${eq(p,mic)}`;
const eq=(p,mic)=>`- EQUALIZER|${OF}|Turns the three-band tone control on.|${p}
- Hi GAIN|r:-15:0*:15:0.1:dB|High sounds louder or softer.|${p}
- Hi FREQUENCY|f:1000:10000*:20000|Where the high band is.|${p}
- Mid GAIN|r:-15:0*:15:0.1:dB|Middle sounds louder or softer.|${p}
- Mid FREQUENCY|f:20:${mic?500:2000}*:20000|Where the middle band is.|${p}
- Mid Q|r:0.5:1*:16:0.1:|How wide the middle band is.|${p}
- Lo GAIN|r:-15:0*:15:0.1:dB|Low sounds louder or softer.|${p}
- Lo FREQUENCY|f:20:${mic?500:100}*:${mic?20000:2000}|Where the low band is.|${p}`;
const lv=(p,w='')=>`- DIGITAL GAIN|${DG}|Sensitivity of this input, after the sound is made digital.|${p}
- INPUT LEVEL|${LV}|Volume of this input.${w}|${p}
- INPUT MUTE|${OF}|Silences this input for the moment.|${p}
- SOLO|${OF}|Lets you hear only this input in the headphones. The outputs do not change.|${p}`,mono=p=>`- MONO|OFF*,L MONO,R MONO,LR MIX|Makes one signal of left and right: only the left, only the right, or both mixed.|${p}`;
const AUX=['AUDIO IN 1','AUDIO IN 2','LINE IN','MIC/AUX IN'],ALL8=[...N(1,4,i=>'INPUT '+i),...AUX];
const FADE=[...'BLACK,WHITE,AUDIO,BLACK&AUDIO,WHITE&AUDIO'.split(','),...N(1,4,i=>`STILL ${i} OUTPUT`)].join(',');
const JOB=['N/A','DSK SW','DSK PVW','FREEZE','AUTO SWITCHING','BPM TAP',...N(1,4,i=>`INPUT ${i} ASSIGN`),...N(1,4,i=>`STILL ${i} OUTPUT`),...N(1,4,i=>`INPUT ${i} MUTE`),'AUDIO IN 1 MUTE','AUDIO IN 2 MUTE','LINE IN MUTE','MIC/AUXIN MUTE','OUTPUT MUTE','REVERB SW','INPUT SCAN N','INPUT SCAN R','MEMORY SCAN N','MEMORY SCAN R','REC START/STOP'].join(',');
const TIME='OFF,'+J(1,120,i=>i+'sec'+(i==5?'*':''));
const KEYS='PinP TYPE:LUMINANCE-WHITE KEY,LUMINANCE-BLACK KEY,CHROMA KEY',pi='PinP TYPE:PinP',ck='PinP TYPE:CHROMA KEY',dk='DSK TYPE:CHROMA';
const src=`
@ vin|VIDEO INPUT|44|Settings of the pictures that come in.
${L(1,4,i=>`- INPUT ${i}${i==4?' (SCALER)':''}|>vin.${i}|Settings of the INPUT ${i} socket.${i==4?' This one can also scale the picture.':''}|44`)}
${L(1,4,inp)}
@ vout|VIDEO OUTPUT|45|Settings of the pictures that go out.
- OUTPUT 1|>vout.1|Settings of the OUTPUT 1 socket.|45
- OUTPUT 2|>vout.2|Settings of the OUTPUT 2 socket, where the menu is shown.|45
${[1,2].map(i=>`@ vout.${i}|OUTPUT ${i}|45|Settings of the picture on OUTPUT ${i}.|OUTPUT 1 and 2
- OUTPUT STATUS|INFO:|Shows whether a screen is connected.|45
- OUTPUT ASSIGN|${d('PROGRAM,PREVIEW,MULTI-VIEW',i==1?'PROGRAM':'MULTI-VIEW')}|What this socket carries: the final output, the picture that comes next, or the overview of all pictures.|45
- COLOR SPACE|YPbPr*,RGB (0-255),RGB (16-235)|How the colours are sent.|45
- DVI-D/HDMI SIGNAL|HDMI*,DVI-D|The kind of signal that goes out.|45
${adj([...pic8,...rgb],-64,63,45)}
- REC CONTROL|${ON}|Lets the switcher start and stop a recorder that supports this. One of the two DSK buttons must have the job REC START/STOP.|45`).join('\n')}
@ time|TRANSITION TIME|45|How long changes take.
- MIX/WIPE TIME|${TT}|Time of a change with AUTO.|45
- PinP TIME|${TT}|How long the inset takes to fade in or out.|45
- DSK TIME|${TT}|How long the title takes to fade in or out.|45
@ mix|MIX/WIPE|45|The effect between two pictures.
- TRANSITION TYPE|MIX*,WIPE|Mix fades one picture into the other. Wipe slides the next one over it. Same as the TRANSITION button.|45
- MIX TYPE|MIX*,FAM,NAM|MIX is an ordinary fade. FAM keeps both pictures at full brightness. NAM starts with the brightest parts.|45
- WIPE TYPE|HORIZONTAL*,VERTICAL,UPPER LEFT,UPPER RIGHT,LOWER LEFT,LOWER RIGHT,H-CENTER,V-CENTER|The shape of the wipe.|45
- WIPE DIRECTION|NORMAL,REVERSE,ROUND TRIP*|The way the wipe moves.|45
- WIPE BORDER COLOR|${d(COL,'WHITE')},SOFTEDGE|Colour of the edge of the wipe. SOFTEDGE blurs it.|45
- WIPE BORDER WIDTH|r:0:3*:14:1:|Width of that edge.|45
@ split|SPLIT|46|Two pictures next to each other or above each other.
- SPLIT|${OF}|Turns the split on. Same as the SPLIT button.|46
- SPLIT TYPE|SPLIT V*,SPLIT H|SPLIT V: left and right. SPLIT H: above and below.|46
- A-CENTER|${PC}|Moves the A/PGM picture inside its half (left or above).|46
- B-CENTER|${PC}|Moves the B/PST picture inside its half (right or below).|46
- CENTER POSITION|${PC}|Moves the line between the two pictures.|46
- BORDER COLOR|${d(COL,'WHITE')}|Colour of that line.|46
- BORDER WIDTH|r:0:3*:14:1:|Width of that line.|46
@ pip|PinP|47|A small picture inside the large one.
- PinP SOURCE|${d(HS,'HDMI 1')}|What the inset shows. With MODE on yellow you can also choose HDMI 1 to 4 with the small buttons.|47
- PinP TYPE|PinP*,LUMINANCE-WHITE KEY,LUMINANCE-BLACK KEY,CHROMA KEY|An ordinary inset, or an inset of which the white parts, the black parts or one colour become see-through.|47
- PinP TARGET|PVW.PGM*,PVW|PVW.PGM: the PinP button puts the inset on the final output at once. PVW: the button shows it on the preview first; CUT, AUTO or the fader puts it on air.|47
- WINDOW: POSITION H|r:-50:-40*:50:0.1:%|Moves the inset sideways. Same as CONTROL 1.|47
- WINDOW: POSITION V|r:-50:-40*:50:0.1:%|Moves the inset up or down. Same as CONTROL 2.|47
- WINDOW: SIZE|r:10:35*:100:0.1:%|Size of the inset. Same as turning CONTROL 1 while you press it.|47
- WINDOW: CROPPING H|r:0:100*:100:0.1:%|Width of the inset.|47
- WINDOW: CROPPING V|r:0:100*:100:0.1:%|Height of the inset.|47
- WINDOW: SHAPE|RECTANGLE*,CIRCLE,DIAMOND|Shape of the inset.|47|${pi}
- WINDOW: BORDER COLOR|${d(COL,'WHITE')},SOFTEDGE|Colour of the edge of the inset. SOFTEDGE blurs it.|47|${pi}
- WINDOW: BORDER WIDTH|r:0:1*:14:1:|Width of that edge.|47|${pi}
- VIEW: POSITION H|${PC}|Moves the picture inside the inset sideways.|47
- VIEW: POSITION V|${PC}|Moves the picture inside the inset up or down.|47
- VIEW: ZOOM|r:100:100*:400:1:%|Zooms in on the picture inside the inset. Same as turning CONTROL 2 while you press it.|47
- KEY LEVEL|r:0:64*:255:1:|How much becomes see-through.|47|${KEYS}
- KEY GAIN|r:0:0*:255:1:|How soft the edge is.|47|${KEYS}
- MIX LEVEL|r:0:255*:255:1:|How solid the keyed picture is.|47|${KEYS}
${chroma(48,ck)}
${fill(48,'|'+KEYS)}
@ dsk|DSK|49|Puts a title, logo or keyed picture over everything.
- DSK PVW|${ON}|Shows the title on the preview. Same as the DSK PVW button.|49
- DSK|${ON}|Shows the title on the final output. Same as the DSK ON button.|49
- DSK SOURCE|${d(HS,'HDMI 4')}|The picture with the title or logo. The menu list in the manual calls this KEY SOURCE.|49
- DSK TYPE|LUMINANCE-WHITE,LUMINANCE-BLACK*,CHROMA|What becomes see-through: the white parts, the black parts or one colour.|49
- DSK LEVEL|r:0:64*:255:1:|How much becomes see-through.|49
- DSK GAIN|r:0:0*:255:1:|How soft the edge is.|49
- MIX LEVEL|r:0:255*:255:1:|How solid the title is.|49
${chroma(49,dk)}
${fill(49)}
@ ain|AUDIO INPUT|50|Settings of the sound that comes in. The SETUP button opens this page.
${L(1,4,i=>`- INPUT ${i}|>ain.${i}|Sound that comes with the picture on INPUT ${i}.|50`)}
- AUDIO IN 1|>ain.a|Sound from the AUDIO IN 1 socket.|51
- AUDIO IN 2|>ain.b|Sound from the AUDIO IN 2 socket.|51
- AUDIO IN 1/2 (LINKED)|>ain.a|Both AUDIO IN sockets together, while SETUP (LINK) SW is on.|51
- LINE IN|>ain.l|Sound from the LINE IN sockets.|52
- MIC/AUX IN|>ain.m|Sound from the MIC/AUX IN jack on the left side.|52
- MUTE/SOLO|>ain.x|All mute and solo switches on one page.|53
${L(1,4,i=>`@ ain.${i}|INPUT ${i}|50|Sound that comes with the picture on INPUT ${i}.|INPUT 1 to 4
${lv(50)}
${mono(50)}
${snd(50,50,0)}`)}
${[['a',1],['b',2]].map(([k,i])=>`@ ain.${k}|AUDIO IN ${i}|51|Sound from the AUDIO IN ${i} socket.|AUDIO IN 1 and 2
- ANALOG GAIN|r:0:0*:64:1:dB|Sensitivity for a microphone or other source. Same as the GAIN ${i} knob.|51
${lv(51,` Same as the AUDIO IN ${i} knob.`)}
- PHANTOM +48V|${OF}|Sends power to microphones that need it. Only turn it on for those: it can damage other equipment.|51
- SETUP (LINK) SW|${OF}|Joins AUDIO IN 1 and 2 to one stereo channel. Same as holding the SETUP button. Switching it turns phantom power off.|51
- PAN|r:-50:0*:50:1:pan|Places the sound more to the left or to the right.|51|SETUP (LINK) SW:OFF
${snd(51,51,1)}`).join('\n')}
@ ain.l|LINE IN|52|Sound from the LINE IN sockets.
${lv(52,' Same as the LINE IN knob.')}
${mono(52)}
${snd(52,52,0)}
@ ain.m|MIC/AUX IN|52|Sound from the MIC/AUX IN jack.
- ANALOG GAIN|r:0:0*:55:1:dB|Sensitivity for a microphone or other source.|52
${lv(52,' Same as the MIC/AUX IN knob.')}
- PLUG-IN POWER|${OF}|Sends power to small microphones that need it. Leave it off for other microphones.|52
${mono(53)}
${snd(53,53,1)}
@ ain.x|MUTE/SOLO|53|Mute and solo of all inputs. These are the same switches as on the pages of the inputs.
${ALL8.map(a=>`- ${a} MUTE|${OF}|Silences ${a} for the moment.|53`).join('\n')}
${ALL8.map(a=>`- ${a} SOLO|${OF}|Lets you hear only ${a} in the headphones.|53`).join('\n')}
- SOLO CLEAR|EXEC|Turns all solo switches off.|53
@ aout|AUDIO OUTPUT|54|Settings of the sound that goes out.
- MAIN OUTPUT|>aout.m|The mixed sound for the AUDIO OUT sockets.|54
- PHONES|>aout.p|The headphones.|54
- REVERB|>aout.r|Room sound that you can add to the inputs.|54
@ aout.m|MAIN OUTPUT|54|The mixed sound for the AUDIO OUT sockets.
- OUTPUT LEVEL|${LV}|Volume of the output. Same as the MAIN knob.|54
- OUTPUT MUTE|${OF}|Silences the output for the moment.|54
- LIMITER|${OF}|Does not let the volume pass a set level. Same as the LIMITER button.|54
- LIMIT THRESHOLD|r:-40:-6*:0:1:dB|The level that the sound may not pass.|54
- LIMIT MAKEUP GAIN|INFO:0dB|This line is in the picture on page 37, but the manual does not explain it or list its values.|54
- SOFT CLIP|INFO:OFF|This line is in the picture on page 37, but the manual does not explain it or list its values.|54
${eq(54,1)}
- COMPRESSOR|${OF}|Makes loud parts softer, so the volume stays more even.|54
- THRESHOLD|r:-40:-20*:0:1:dB|Sound louder than this is made softer.|54
- RATIO|${RT('3.20:1')}|How strongly the loud sound is made softer. 1.00:1 does nothing.|54
- ATTACK|r:0:30*:100:1:ms|How fast it starts working when the sound gets loud.|54
- RELEASE|r:30:250*:5000:10:ms|How long it keeps working after the sound gets softer.|54
- MAKEUP GAIN|r:-40:0*:40:1:dB|Sets the volume after the compressor.|54
@ aout.p|PHONES|54|The headphones.
- OUTPUT LEVEL|r:0::127:1:|Volume of the headphones. Same as the PHONES knob.|54
- HDMI SOLO|NORMAL*,USE CROSS-POINT SW|NORMAL: solo is switched in the menu. USE CROSS-POINT SW: hold a cross-point button to hear that input in the headphones.|54
@ aout.r|REVERB|54|Room sound that you can add to the inputs.
- REVERB|${OF}|Turns the reverb on.|54
- LEVEL|r:0:0*:127:1:|How much reverb you hear.|54
- TYPE|ROOM*,HALL|The sound of a room or of a concert hall.|54
- SIZE|r:1:10*:20:1:|Size of the room. Larger is longer.|54
@ follow|AUDIO FOLLOW|55|Lets the sound switch together with the picture.
- ALL AUDIO FOLLOW|${OF}|Turns INPUT 1 to 4 on or off together.|55
${L(1,4,i=>`- INPUT ${i}|${OF}|ON: you only hear INPUT ${i} while its picture is chosen. OFF: you always hear it.|55`)}
${AUX.map(a=>`- ${a}|OFF*,INPUT 1,INPUT 2,INPUT 3,INPUT 4|You only hear ${a} while this picture is chosen. OFF: you always hear it.|55`).join('\n')}
@ mem|PRESET MEMORY|55|Eight memories for the settings.
- LOAD|PICK:${MEMS}|Recalls a memory.|55
- SAVE|PICK:${MEMS}|Keeps the present settings in a memory. Headphone volume, stereo link, phantom power, plug-in power and the menus PRESET MEMORY, STILL IMAGE and SYSTEM are not kept.|55
- INITIALIZE|PICK:${MEMS}|Puts a memory back to the factory state.|55
- NAME EDIT|PICK:${MEMS}|Changes the name of a memory.|55
- START UP|LAST MEMORY*,${MEMS}|What the switcher starts with: the state it had when it was turned off, or a memory.|55
- MEMORY PROTECT|${OF}|Prevents saving and initializing. A factory reset still clears everything.|55
- PinP FADE TIME|r:0:0*:1:0.1:sec|How long the inset takes to fade in when you recall a memory.|55
- PRIORITY|PANEL*,MEMORY|PANEL: the knobs keep their present values. MEMORY: the values in the memory are used, so a knob may no longer match.|55
${[['VIDEO INPUT','the VIDEO INPUT menu'],['VIDEO OUTPUT','the VIDEO OUTPUT menu'],['TRANSITION TIME','the TRANSITION TIME menu'],['MIX/WIPE','the MIX/WIPE menu'],['SPLIT','the SPLIT menu'],['PinP','the PinP menu'],['DSK','the DSK menu'],['VIDEO CROSSPOINT','the state of the cross-point buttons',56],['STILL IMAGE OUTPUT','the still image that is shown with the small buttons',56],['AUDIO INPUT','the AUDIO INPUT menu',56],['AUDIO OUTPUT','the AUDIO OUTPUT menu',56],['AUDIO FOLLOW','the AUDIO FOLLOW menu',56]].map(([n,w,p])=>`- LOAD PARAMETER: ${n}|${ON}|Recall ${w} too when you load a memory.|${p||55}`).join('\n')}
@ still|STILL IMAGE|56|Four memories for still images. The menu list in the manual calls this CAPTURE IMAGE.
- LOAD FROM USB MEMORY|${ST}|Copies a picture from a USB flash drive to this memory. BMP (24 bit, not compressed) or PNG, at most 1920 x 1080.|56
- DELETE STILL IMAGE|PICK:${ST}|Deletes a still image.|56
- CAPTURE IMAGE|INFO:ENTER|Takes a still from an input.|56
@ freeze|FREEZE|56|Stops the picture of the inputs.
- FREEZE|${OF}|Freezes the inputs.|56
- TYPE|ALL*,SELECT|All inputs, or only the ones you choose.|56
${L(1,4,i=>`- INPUT ${i}|DISABLE,ENABLE*|Whether INPUT ${i} freezes too.|56|TYPE:SELECT`)}
@ scan|AUTO SWITCHING|57|Lets the switcher change the picture by itself.
- AUTO SWITCHING|${OF}|Starts and stops it.|57
- TYPE|INPUT SCAN*,PRESET MEMORY SCAN,BPM SYNC|Go through the inputs, go through the memories, or switch between A/PGM and B/PST on the beat.|57
- SCAN SEQUENCE|NORMAL*,REVERSE,RANDOM|The order. Inputs without a picture and empty memories are skipped.|57|TYPE:INPUT SCAN,PRESET MEMORY SCAN
- SCAN TRANSITION TIME|${TT}|How long each change takes.|57|TYPE:INPUT SCAN
${L(1,4,i=>`- INPUT ${i} TIME|${TIME}|How long INPUT ${i} is shown. OFF skips it.|57|TYPE:INPUT SCAN`)}
${L(1,8,i=>`- MEMORY ${i} TIME|${TIME}|How long memory ${i} stays. OFF skips it.|57|TYPE:PRESET MEMORY SCAN`)}
- BPM|r:20:120*:250:1:|Beats per minute.|57|TYPE:BPM SYNC
- MODE|TRANSITION*,CUT|Switch with the chosen mix or wipe, or without an effect.|57|TYPE:BPM SYNC
- SPEED|x1/4,x1/2,x1*,x2|How often it switches, compared with the beat.|57|TYPE:BPM SYNC
- TAP RESET|OFF,ON~|What happens when you tap a new beat: OFF keeps switching while the beat changes, ON starts again at the new beat.|57|TYPE:BPM SYNC
@ usb|USB MEMORY|57|Settings on a USB flash drive.
- RESTORE ALL SETTINGS|INFO:ENTER|Reads all settings from a file on the drive. The present settings are overwritten.|57
- BACKUP ALL SETTINGS|INFO:ENTER|Writes all settings to a file (.V1P) on the drive. Still images are not in it.|57
- FORMAT|EXEC|Prepares the drive for the switcher. Everything on it is erased.|57
@ tally|TALLY/RS-232|58|The two 9-pin connectors on the back.
- TALLY|${ON}|Sends signals for tally lights to the TALLY connector.|58
- RS-232|${ON}|Lets a computer control the switcher over the RS-232 connector.|58
- RATE|38400,115200*|Speed of that connection, in bits per second.|58
@ sys|SYSTEM|58|Settings of the whole switcher.
- HDCP|${OF}|Lets copy-protected pictures in. The outputs are then copy protected too.|58
- FRAME RATE|59.94Hz~,50Hz|Pictures per second.|58
- SYSTEM FORMAT|1080p*,1080i,720p|The format that the switcher works in and sends out.|58
- CUT SW ASSIGN|▲AUTO TAKE,▲AUTO TAKE▼,▲CUT,▲CUT▼*,▲TRANSFORM|Job of the CUT button. ▲ goes to A/PGM, ▼ to B/PST, ▲▼ back and forth. TRANSFORM only lasts while you hold the button.|58|PANEL OPERATION:A/B
- AUTO SW ASSIGN|AUTO TAKE▼,▲AUTO TAKE▼*,CUT▼,▲CUT▼,TRANSFORM▼|Job of the AUTO button. ▲ goes to A/PGM, ▼ to B/PST, ▲▼ back and forth. TRANSFORM only lasts while you hold the button.|58|PANEL OPERATION:A/B
- PANEL OPERATION|A/B*,PGM/PST|A/B: the bus where the fader points is the final output. PGM/PST: A/PGM is always the final output and B/PST is always next.|58
- PANEL LOCK|>sys.l|Locks buttons and knobs, so nobody changes something by accident.|58
- CONTROL KNOB PRIORITY|SPLIT,PinP*|What CONTROL 1 and 2 adjust while split and PinP are both on.|59
- FADE TURN LEFT|${d(FADE,'BLACK&AUDIO')}|What OUTPUT FADE does when you turn it to the left.|59
- FADE TURN RIGHT|${d(FADE,'WHITE&AUDIO')}|What OUTPUT FADE does when you turn it to the right.|59
- DSK PVW SW ASSIGN|${d(JOB,'DSK PVW')}|Job of the DSK PVW button.|59
- DSK ON SW ASSIGN|${d(JOB,'DSK SW')}|Job of the DSK ON button.|59
- LED DIMMER|r:1:8*:8:1:|Brightness of the buttons and lights.|59
- ON SCREEN MENU|UPPER LEFT*,UPPER RIGHT,LOWER LEFT,LOWER RIGHT|Corner of the multi-view where the menu appears.|59
- TALLY FRAME|${ON}|Red and green frames in the multi-view around the picture on air and the next one.|59
- STILL/PinP INDICATOR|${ON}|Marks in the multi-view: yellow for the source of the inset, red for a still image that is on the output.|59
- REC INDICATOR|${ON}|Shows in the multi-view that a camera is recording, if the camera supports this.|59
- AUDIO LEVEL METER|${ON}|Shows the sound level meters in the multi-view.|60
- AUDIO IN/LINE IN|OFF,LOWER,UPPER*|Where the meter of the audio sockets stands in the multi-view.|60
- MULTI-VIEW LABEL|${ON}|Shows the names of the pictures in the multi-view.|60
- MULTI-VIEW LABEL EDIT|INFO:ENTER|Changes the names of HDMI 1 to 4 and STILL 1 to 4.|60
- MULTI-VIEW LAYOUT|PVW.PGM*,PGM.PVW,BLACK.PGM,PGM.BLACK|Which side the two large pictures are on. The last two hide the preview.|60
- OUTPUT 2 OSD|>sys.o|What is drawn over the multi-view on OUTPUT 2.|60
- AUTO INPUT DETECT|${OF}|Switches to another input by itself when the picture on air is lost.|60
- AUTO OFF|${ON}|Turns the switcher off after 240 minutes without use, sound, picture and connected screen.|60
- TEST PATTERN|OFF*,75% COLOR BAR,100% COLOR BAR,RAMP,STEP,HATCH|Sends a test picture.|60
- TEST TONE|OFF*,-20dB@1kHz,-10dB@1kHz,0dB@1kHz,-20dB@1kHz:500Hz,-10dB@1kHz:500Hz,0dB@1kHz:500Hz|Sends a test tone.|60
- VIDEO FADER CALIBRATE|INFO:ENTER|Adjusts the fader when the picture no longer changes completely at the end.|60
- FACTORY RESET|EXEC|Puts everything back to the factory state. All memories and still images are lost.|60
- VERSION|INFO:1.00|Version of the software in the switcher. 1.00 is what the picture in the manual shows.|60
@ sys.l|PANEL LOCK|58|Chooses which controls are locked. A locked control does nothing; the MENU button blinks when you touch it.|PANEL LOCK
${[['ALL SW & VOLUME','Everything below together.'],...N(1,4,i=>[`A/PGM ${i} SW`,`A/PGM button ${i}.`]),...N(1,4,i=>[`B/PST ${i} SW`,`B/PST button ${i}.`]),['CUT SW','The CUT button.'],['AUTO SW','The AUTO button.'],...N(1,4,i=>[`${i}/${i+4} SW`,`The small button ${i}/${i+4}.`]),['MODE SW','The MODE button.'],['TRANSITION SW','The TRANSITION button.'],['VIDEO FADER','The fader.'],['PinP SW','The PinP button.'],['SPLIT SW','The SPLIT button.'],['CONTROL KNOB','CONTROL 1 and 2.'],['DSK PVW SW','The DSK PVW button.'],['DSK ON SW','The DSK ON button.'],['OUTPUT FADE','The OUTPUT FADE knob.'],['AUDIO LEVEL','The AUDIO IN 1, AUDIO IN 2, LINE IN and MAIN knobs.'],['AUDIO GAIN','The GAIN 1 and GAIN 2 knobs.'],['SETUP (LINK) SW','The SETUP button.'],['LIMITER SW','The LIMITER button.']].map(([n,w])=>`- ${n}|${OF}|${w}|58`).join('\n')}
@ sys.o|OUTPUT 2 OSD|60|What is drawn over the multi-view on OUTPUT 2.|OUTPUT 2 OSD
- TALLY FRAME|${ON}|The red and green frames.|60
- LABEL/LEVEL METER/MARK|${ON}|The names, sound level meters and recording mark.|60`;
const pages={};let c;const mk=x=>x.replace(/[*~]$/,'');
for(const l of src.split('\n')){if(!l.trim())continue;const f=l.slice(2).split('|');
 if(l[0]=='@'){if(pages[f[0]])throw Error('twice '+f[0]);c=pages[f[0]]={id:f[0],n:f[1],p:+f[2],what:f[3],at:f[4]||'',items:[]};continue}
 const o={n:f[0],what:f[2],p:+f[3]};let r=f[1];if(!r||!(o.p>43&&o.p<61)||!o.what||f.length>5)throw Error('menu line '+l);
 if(f[4]){const i=f[4].lastIndexOf(':');o.when=[f[4].slice(0,i),f[4].slice(i+1).split(',')]}
 const st=x=>{if(x=='')return;const v=/^INF/.test(x)?-80.1:parseFloat(x);if(x.endsWith('*'))o.def=v;else o.pic=v};
 if(r[0]=='>'){o.t='enter';o.to=r.slice(1)}else if(r=='EXEC')o.t='exec';else if(r.startsWith('INFO:')){o.t='info';o.v=r.slice(5)}
 else if(r.startsWith('r:')){const q=r.split(':');Object.assign(o,{t:'range',inf:q[1]=='INF',min:q[1]=='INF'?-80.1:+q[1],max:+q[3],step:+q[4],u:q.slice(5).join(':')});st(q[2])}
 else if(r.startsWith('f:')){const q=r.split(':');Object.assign(o,{t:'range',hz:1,min:+q[1],max:+q[3],u:'Hz'});st(q[2])}
 else{const m=/^(PICK):/.exec(r);if(m){o.do=m[1];r=r.slice(5)}const a=r.split(','),i=a.findIndex(x=>/[*~]$/.test(x));o.t='opt';o.o=a.map(mk);if(i>=0)o[a[i].endsWith('*')?'def':'pic']=o.o[i];if(i<0)o.pic=o.o[0]}
 if(c.items.some(x=>x.n==o.n))throw Error('twice: '+c.id+' '+l);c.items.push(o)}
for(const q of Object.values(pages))for(const o of q.items){if(o.t=='enter'&&!pages[o.to])throw Error('no page '+o.to);if(o.when&&!q.items.some(x=>x.n==o.when[0]&&o.when[1].every(v=>x.o.includes(v))))throw Error('when '+q.id+' '+o.n)}
const cats=['vin','vout','time','mix','split','pip','dsk','ain','aout','follow','mem','still','freeze','scan','usb','tally','sys'];
/* values as the pictures write them: 100.0%, 1.0sec, 0.0dB, -48dB, 10.0kHz */
const fmt=(o,v)=>{if(v==null)return '';if(o.t!='range')return v;if(o.inf&&v<=-80.05)return '-INFdB';if(o.hz)return v>=1000?(v/1000).toPrecision(3)+'kHz':v.toPrecision(3)+'Hz';if(o.u=='pan')return v?(v<0?'L':'R')+Math.abs(v):'CENTER';return (o.step<1?v.toFixed(1):String(v))+o.u};
const start=o=>o.def!=null?` Default: ${fmt(o,o.def)}.`:o.do?'':o.pic!=null&&(o.t!='opt'||o.o[0]!=o.pic||/^(FRAME RATE|TAP RESET)$/.test(o.n))?` The manual prints no default; its picture shows ${fmt(o,o.pic)}.`:/^LOAD FROM/.test(o.n)?'':' The manual prints no default.';
window.V1PMENU={pages,cats,fmt,opts:o=>o.t=='opt'?(o.o.length>16?o.o.slice(0,3).join(', ')+' … '+o.o.at(-1):o.o.join(', '))+'.'+start(o):o.t=='range'?`${fmt(o,o.min)} to ${fmt(o,o.max)}.`+start(o):o.t=='exec'?'Press VALUE to run it':''};
}

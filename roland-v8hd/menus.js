/* Roland V-8HD menu, from the Reference Manual version 3 (pages 69 to 93). Used by the guide and by the practice panel.
   = number|CATEGORY|page|what       > SUBMENU name(s), split by ;|page
   - NAME|values|what|page|only when ITEM=a,b     + NAME... belongs to the ENTER item above it
   values: a,b*,c (* = default)   r:min:default:max:step:unit   ENTER   EXEC   INFO:text */
{
const C8='WHITE,YELLOW,CYAN,GREEN,MAGENTA,RED,BLUE,BLACK',IN='HDMI 1,HDMI 2,HDMI 3,HDMI 4,HDMI 5,HDMI 6,HDMI 7,HDMI 8',ST='STILL 1,STILL 2,STILL 3,STILL 4,STILL 5,STILL 6,STILL 7,STILL 8',CH='INPUT 1,INPUT 2,INPUT 3,INPUT 4,INPUT 5,INPUT 6,INPUT 7,INPUT 8',RAT='1.00:1,1.12:1,1.25:1,1.40:1,1.60:1,1.80:1,2.00:1,2.50:1,3.20:1,4.00:1,5.60:1,8.00:1,16.0:1,INF:1',MOS='OFF (1x1),4x4,8x8,16x16,32x32,64x64,128x128,256x256',DLY='r:0:0:500:1:msec';
const d=(s,v)=>s.split(',').map(x=>x==v?x+'*':x).join(',');
const LUMK='PinP TYPE=LUMINANCE-WHITE KEY,LUMINANCE-BLACK KEY,CHROMA KEY',CHR=k=>`
- CHROMA: COLOR|${d('GREEN,BLUE','BLUE')}|The colour to remove. For any other colour, use the sampling marker below.|78|${k}
- CHROMA: HUE WIDTH|r:-30:0:30:1:|How wide a range of hues is removed.|78|${k}
- CHROMA: HUE FINE|r:0:240:360:1:|Shifts the centre of that hue range.|78|${k}
- CHROMA: SATURATION WIDTH|r:-30:0:30:1:|How wide a range of saturation is removed.|78|${k}
- CHROMA: SATURATION FINE|r:0:255:255:1:|Shifts the centre of the saturation range.|78|${k}
- CHROMA: VALUE WIDTH|r:-128:0:127:1:|How wide a range of brightness is removed.|78|${k}
- CHROMA: VALUE FINE|r:0:0:255:1:|Shifts the centre of the brightness range.|78|${k}
- CHROMA: DESPILL|OFF*,ON|Takes away the green or blue glow the backdrop leaves on the subject.|78|${k}
- CHROMA: SAMPLING MARKER|OFF*,ON|Shows a cross on the preview picture, so you can point at the colour to remove. Goes off by itself after sampling.|78|${k}
- CHROMA: MARKER POSITION H|r:-50:0:50:1:%|Moves the cross left or right.|78|${k}
- CHROMA: MARKER POSITION V|r:-50:0:50:1:%|Moves the cross up or down.|78|${k}
- CHROMA: SAMPLING EXECUTE|EXEC|Picks up the colour under the cross. Hue and saturation are then set for you.|78|${k}`,FILL=(k,p)=>`
- FILL TYPE|BUS*,MATTE|MATTE fills the keyed shape with one flat colour instead of its own picture.|${p}|${k}
- MATTE COLOR|${d(C8,'RED')}|The flat colour, used when FILL TYPE is MATTE.|${p}|${k}
- EDGE TYPE|OFF*,BORDER,DROP,SHADOW,OUTLINE|Adds an edge around the keyed shape.|${p}|${k}
- EDGE COLOR|${d(C8,'BLACK')}|Colour of that edge.|${p}|${k}
- EDGE WIDTH|r:0:3:14:1:|Width of that edge.|${p}|${k}`;
const vf='SPLIT/VFX TYPE=',MIXL='PART MOSAIC,BACKGROUND MOSAIC,FULL MOSAIC,WAVE,RGB REPLACE,COLORPASS,NEGATIVE,COLORIZE,POSTERIZE,SILHOUETTE,EMBOSS,FIND EDGES,MONOCOLOR,HUE OFFSET,SATURATION OFFSET,VALUE OFFSET';
const EQ=(p,q)=>`
- EQUALIZER|OFF*,ON|Turns the three-band tone control on.|${p}
- Hi GAIN|r:-15:0:15:.5:dB|More or less treble.|${p}
- Hi FREQUENCY|r:1:10:20:.5:kHz|Where the treble band sits.|${p}
- Mid GAIN|r:-15:0:15:.5:dB|More or less of the middle band.|${p}
- Mid FREQUENCY|r:20:500:20000:20:Hz|Where the middle band sits.|${q}
- Mid Q|r:.5:1:16:.5:|How wide the middle band is.|${q}
- Lo GAIN|r:-15:0:15:.5:dB|More or less bass.|${q}
- Lo FREQUENCY|r:20:500:20000:20:Hz|Where the bass band sits.|${q}`;
const FN=`N/A,A/PGM CH SELECT,B/PST CH SELECT,AUX CH SELECT,INPUT ASSIGN,STILL OUTPUT,PinP 1 SOURCE,PinP 2 SOURCE,DSK SOURCE,SW CONTROL,TAKE,AUDIO INPUT MUTE,AUDIO OUTPUT MUTE,AUDIO INPUT SOLO,OUTPUT FADE,LOAD MEMORY,INPUT SCAN,MEMORY SCAN,MACRO EXECUTE,SEQUENCER,GRAPHICS PRESENTER`;
const MEM=n=>Array.from({length:24},(_,i)=>`${i+1}: MEMORY${i+1}${i?'':'*'}`).join(','),MAC='1: DEMO 1*,'+Array.from({length:99},(_,i)=>`${i+2}: MACRO${i+2}`).join(',');
const LOCK=[['ALL SW & VOLUME','Locks or frees everything below in one go.'],...[1,2,3,4,5,6,7,8].map(i=>[`A/PGM ${i} SW`,`Cross-point A button ${i}.`]),['B/PST 1-8 SW','Cross-point B buttons 1 to 8.'],['CUT SW','CUT button.'],['AUTO SW','AUTO button.'],['MODE SW','MODE button.'],['AUX SW','The 1 to 8 buttons while they work the AUX bus.'],['PinP 1 SOURCE SW','The 1 to 8 buttons while they choose the PinP 1 source.'],['PinP 2 SOURCE SW','The 1 to 8 buttons while they choose the PinP 2 source.'],['MEMORY SW','The 1 to 8 buttons while they work preset memories.'],['MACRO SW','The 1 to 8 buttons while they work macros.'],['TRANSITION SW','TRANSITION button.'],['VIDEO FADER','Video fader.'],['SPLIT/VFX A BLOCK','SPLIT/VFX A knob and button.'],['SPLIT/VFX B BLOCK','SPLIT/VFX B knob and button.'],['PinP 1 BLOCK','All PinP 1 knobs and buttons.'],['PinP 2 BLOCK','All PinP 2 knobs and buttons.'],['DSK BLOCK','All DSK knobs and buttons.'],['USER 1 SW','USER 1 button.'],['USER 2 SW','USER 2 button.'],['CAPTURE IMAGE SW','CAPTURE IMAGE button.'],['OUTPUT FADE','OUTPUT FADE knob.']];
const seq=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)).join(','),SEC=seq(1,120,i=>i+'sec').replace('5sec,6','5sec*,6'),MEMN=seq(1,24,i=>i+': MEMORY'+i);
const src=`
= 1|VIDEO INPUT|69|Picks and adjusts the picture of each input. Inputs 7 and 8 also have a scaler.
> INPUT 1;INPUT 2;INPUT 3;INPUT 4;INPUT 5;INPUT 6|69
- INPUT STATUS|ENTER|Shows what is coming in: format, size and so on.|69
- INPUT ASSIGN|HDMI*,${ST}|Shows the HDMI connector on this channel, or one of the eight stored still images.|69
- FLIP H|OFF*,ON|Mirrors the picture left to right.|69
- FLIP V|OFF*,ON|Turns the picture upside down.|69
- BRIGHTNESS|r:-32:0:31:1:|Brightness of this input.|69
- CONTRAST|r:-32:0:31:1:|Contrast of this input.|69
- SATURATION|r:-32:0:31:1:|Strength of the colours.|69
> INPUT 7 (SCALER);INPUT 8 (SCALER)|69
- INPUT STATUS|ENTER|Shows what is coming in: format, size and so on.|69
- INPUT ASSIGN|HDMI*,${ST}|Shows the HDMI connector on this channel, or one of the eight stored still images.|69
- TEST PATTERNS|OFF,COLOR BARS 75%,COLOR BARS 100%,RAMP,STEP,HATCH,DIAMOND,CIRCLE,COLOR BARS 75%-SP,COLOR BARS 100%-SP,RAMP-SP,STEP-SP,HATCH-SP|Puts a test pattern on this channel.|69
- FLICKER FILTER|OFF*,ON|Calms flickering in the picture.|69
- FLIP H|OFF*,ON|Mirrors the picture left to right.|69
- FLIP V|OFF*,ON|Turns the picture upside down.|69
- EDID|INTERNAL*,SVGA (800x600),XGA (1024x768),WXGA (1280x800),FWXGA (1366x768),SXGA (1280x1024),SXGA+ (1400x1050),UXGA (1600x1200),WUXGA (1920x1200),720p,1080i,1080p|Tells the connected computer or player which format to send. INTERNAL offers every format the input accepts.|70
- ZOOM|r:10:100:1000:5:%|Zooms the picture in or out.|70
- SCALING TYPE|FULL*,LETTERBOX,CROP,DOT BY DOT,MANUAL|How the picture is fitted. FULL stretches it to fill the screen, LETTERBOX keeps the shape and adds bars, CROP keeps the shape and cuts off the edges, DOT BY DOT does not scale.|70
- MANUAL SIZE H|r:-2000:0:2000:10:|Width, when SCALING TYPE is MANUAL.|70|SCALING TYPE=MANUAL
- MANUAL SIZE V|r:-2000:0:2000:10:|Height, when SCALING TYPE is MANUAL.|70|SCALING TYPE=MANUAL
- POSITION H|r:-1920:0:1920:10:|Moves the picture left or right.|70
- POSITION V|r:-1920:0:1920:10:|Moves the picture up or down.|70
- BRIGHTNESS|r:-32:0:31:1:|Brightness of this input.|70
- CONTRAST|r:-32:0:31:1:|Contrast of this input.|70
- SATURATION|r:-32:0:31:1:|Strength of the colours.|70
- RED|r:-64:0:63:1:|Red level.|70
- GREEN|r:-64:0:63:1:|Green level.|70
- BLUE|r:-64:0:63:1:|Blue level.|70
= 2|VIDEO OUTPUT|71|Decides which picture each HDMI output sends, and adjusts it.
> OUTPUT 1;OUTPUT 2;OUTPUT 3|71
- OUTPUT STATUS|INFO:CONNECTED|Shows what is connected here, or NOT CONNECTED.|71
- OUTPUT ASSIGN|PROGRAM,PREVIEW,AUX,MULTI-VIEW|Which picture this output sends. From the factory: output 1 program, output 2 preview, output 3 multi-view.|71
- COLOR SPACE|YPbPr 4:4:4*,RGB (0-255),RGB (16-235),YPbPr 4:2:2|How colours are coded. Match it to the screen if colours look wrong.|71
- DVI-D/HDMI SIGNAL|HDMI*,DVI-D|Choose DVI-D for a screen with a DVI input.|71
- BRIGHTNESS|r:-64:0:63:1:|Brightness of this output.|71
- CONTRAST|r:-64:0:63:1:|Contrast of this output.|71
- SATURATION|r:-64:0:63:1:|Strength of the colours.|71
- RED|r:-64:0:63:1:|Red level.|71
- GREEN|r:-64:0:63:1:|Green level.|71
- BLUE|r:-64:0:63:1:|Blue level.|71
- REC CONTROL|OFF,ON*|Lets the V-8HD start and stop a recorder that understands HDMI REC TRIGGER.|71
= 3|TRANSITION TIME|71|How long fades and effects take.
- MIX/WIPE TIME|r:0:1:4:.1:sec|Length of the change when you press AUTO.|71
- PinP 1 TIME|r:0:1:4:.1:sec|Fade time of the first inset picture.|71
- PinP 2 TIME|r:0:1:4:.1:sec|Fade time of the second inset picture.|71
- DSK TIME|r:0:1:4:.1:sec|Fade time of the title or logo.|71
= 4|MIX/WIPE|72|The look of the change between two sources.
- TRANSITION TYPE|MIX*,WIPE|Dissolve or wipe. The TRANSITION button changes the same setting.|72
- MIX TYPE|MIX*,FAM,NAM|MIX is a normal dissolve. FAM keeps both pictures at full brightness while they change. NAM lets the brighter parts appear first.|72
- WIPE TYPE|HORIZONTAL*,VERTICAL,UPPER LEFT,UPPER RIGHT,LOWER LEFT,LOWER RIGHT,H-CENTER,V-CENTER|The shape in which the new picture comes in.|72
- WIPE DIRECTION|NORMAL,REVERSE,ROUND TRIP*|Which way the wipe moves.|72
- WIPE BORDER COLOR|${d(C8,'WHITE')},SOFT EDGE|Colour of the line along the wipe. SOFT EDGE blurs it instead.|72
- WIPE BORDER WIDTH|r:0:3:14:1:|Width of that line.|72
= 5|SPLIT/VFX|73|A split screen or a picture effect, separately for the A and B rows.
> SPLIT/VFX A;SPLIT/VFX B|73
- SPLIT/VFX|OFF*,ON|Same as pressing the SPLIT/VFX button.|73
- SPLIT/VFX TYPE|SPLIT V*,SPLIT H,${MIXL}|SPLIT V and SPLIT H show two sources side by side or one above the other. The rest are effects: mosaics, waves, colour changes and more.|73
- A-CENTER|r:-25:0:25:.5:%|Moves the A picture inside its half: sideways for SPLIT V, up and down for SPLIT H.|73|${vf}SPLIT V,SPLIT H
- B-CENTER|r:-25:0:25:.5:%|The same for the B picture.|73|${vf}SPLIT V,SPLIT H
- CENTER POSITION|r:-50:0:50:.5:%|Moves the line between the two pictures.|73|${vf}SPLIT V,SPLIT H
- BORDER COLOR|${d(C8,'WHITE')},CUSTOM|Colour of the line. CUSTOM is listed for SPLIT H only.|73|${vf}SPLIT V,SPLIT H
- BORDER WIDTH|r:0:3:14:1:|Width of the line.|73|${vf}SPLIT V,SPLIT H
- POSITION H|r:-100:0:100:1:%|Moves the mosaic area left or right.|73|${vf}PART MOSAIC,BACKGROUND MOSAIC
- POSITION V|r:-100:0:100:1:%|Moves the mosaic area up or down.|73|${vf}PART MOSAIC,BACKGROUND MOSAIC
- AREA SIZE|r:10:40:100:1:%|Size of the mosaic area.|73|${vf}PART MOSAIC,BACKGROUND MOSAIC
- AREA SIZE: CORRECTION H|r:-2000:0:2000:10:|Makes the area wider or narrower.|73|${vf}PART MOSAIC,BACKGROUND MOSAIC
- AREA SIZE: CORRECTION V|r:-2000:0:2000:10:|Makes the area taller or lower.|73|${vf}PART MOSAIC,BACKGROUND MOSAIC
- BLOCK SIZE|${d(MOS,'64x64')}|How coarse the mosaic is.|73|${vf}PART MOSAIC,BACKGROUND MOSAIC,FULL MOSAIC
- GAIN|r:0:127:255:1:|Height of the waves.|74|${vf}WAVE
- TYPE (WAVE)|r:1:4:7:1:|Number of waves.|74|${vf}WAVE
- TYPE (RGB REPLACE)|OFF (R.G.B),B.R.G*,G.B.R,R.B.G,G.R.B,B.G.R|Swaps the red, green and blue parts of the picture.|74|${vf}RGB REPLACE
- TYPE (COLORPASS)|r:1:42:63:1:|Which colour stays while the rest turns black and white.|74|${vf}COLORPASS
- TYPE (NEGATIVE)|Pr,Pb,PbPr,Y*,YPr,YPb,YPbPr|Which parts of the signal are inverted.|74|${vf}NEGATIVE
- TYPE (COLORIZE)|r:1:8:8:1:|Which colour is added.|74|${vf}COLORIZE
- LEVEL|r:1:3:4:1:|How few steps of brightness are left.|75|${vf}POSTERIZE
- TYPE (SILHOUETTE)|r:1:128:128:1:|Colour of the light parts. Dark parts turn black.|75|${vf}SILHOUETTE
- TYPE (EMBOSS)|r:1:128:128:1:|Kind of relief.|75|${vf}EMBOSS
- CONTRAST|r:0:15:15:1:|Contrast of the relief.|75|${vf}EMBOSS
- FG COLOR|r:0:15:15:1:|Colour of the outlines.|75|${vf}FIND EDGES
- BG COLOR|r:0:3:15:1:|Colour behind the outlines.|75|${vf}FIND EDGES
- Pb COLOR|r:0:63:63:1:|First colour value of the tint.|75|${vf}MONOCOLOR
- Pr COLOR|r:0:63:63:1:|Second colour value of the tint.|75|${vf}MONOCOLOR
- VALUE (HUE OFFSET)|r:0:180:359:1:|How far all hues are turned.|75|${vf}HUE OFFSET
- VALUE (OFFSET)|r:-256:0:255:1:|How far saturation or brightness is shifted.|75|${vf}SATURATION OFFSET,VALUE OFFSET
- MIX LEVEL|r:0:255:255:1:|How strongly the effect shows.|74|${vf}${MIXL}
= 6|PinP|76|The two inset pictures.
> PinP 1;PinP 2|76
- PinP SOURCE|${d(IN+','+ST,'HDMI 1')}|What the inset shows. You can also use the 1 to 8 buttons with MODE on PinP 1 or PinP 2 SOURCE.|76
- PinP TYPE|PinP*,LUMINANCE-WHITE KEY,LUMINANCE-BLACK KEY,CHROMA KEY|A plain inset, or an inset with its white, its black or its green or blue parts removed.|76
- COPY SETTINGS|EXEC|Copies all settings from the other inset.|76
- SWAP SETTINGS|EXEC|Swaps the settings of the two insets, for example to bring the back one to the front.|76
- WINDOW: POSITION H|r:-50:-40:50:.5:%|Moves the inset left or right.|76
- WINDOW: POSITION V|r:-50:-40:50:.5:%|Moves the inset up or down.|76
- WINDOW: SIZE|r:10:35:100:1:%|Size of the inset.|76
- WINDOW: CROPPING H|r:0:100:100:1:%|Trims the width.|76
- WINDOW: CROPPING V|r:0:100:100:1:%|Trims the height.|76
- WINDOW: SHAPE|RECTANGLE*,CIRCLE,DIAMOND|Shape of the inset.|76|PinP TYPE=PinP
- WINDOW: BORDER COLOR|${d(C8,'WHITE')},CUSTOM,SOFT EDGE|Colour of the border. SOFT EDGE blurs the edge instead.|76|PinP TYPE=PinP
- WINDOW: BORDER WIDTH|r:0:3:14:1:|Width of the border.|76|PinP TYPE=PinP
- VIEW: POSITION H|r:-50:0:50:.5:%|Moves the picture inside the inset sideways.|76
- VIEW: POSITION V|r:-50:0:50:.5:%|Moves the picture inside the inset up or down.|76
- VIEW: ZOOM|r:100:100:400:5:%|Zooms the picture inside the inset.|76
- KEY LEVEL|r:0:64:255:1:|How much is made transparent.|76|${LUMK}
- KEY GAIN|r:0:255:255:1:|How soft the edge of the key is.|76|${LUMK}
- MIX LEVEL|r:0:255:255:1:|How solid the keyed picture is.|76|${LUMK}${CHR('PinP TYPE=CHROMA KEY')}${FILL(LUMK,77)}
= 7|DSK|79|The downstream key: a title, logo or person laid over everything else.
- DSK MODE|SELF KEY*,ALPHA KEY,EXTERNAL KEY|SELF KEY cuts the layer out by brightness or colour. ALPHA KEY uses the transparency stored in a still image. EXTERNAL KEY uses one source for the shape and another for the picture.|79
- DSK SOURCE|${d(IN+','+ST,'STILL 1')}|The title, logo or video to lay on top. With ALPHA KEY you can choose still images only.|79|DSK MODE=SELF KEY,ALPHA KEY
- KEY SOURCE|${d(IN+','+ST,'HDMI 8')}|The source that gives the shape.|79|DSK MODE=EXTERNAL KEY
- FILL SOURCE|${d(IN+','+ST,'HDMI 8')}|The source that fills the shape.|79|DSK MODE=EXTERNAL KEY
- DSK TYPE|LUMINANCE-WHITE,LUMINANCE-BLACK*,CHROMA|Which part becomes transparent: white, black or a key colour.|79|DSK MODE=SELF KEY
- DSK LEVEL|r:0:64:255:1:|How much is made transparent. Same as the DSK LEVEL knob.|79|DSK MODE=SELF KEY
- DSK GAIN|r:0:255:255:1:|How soft the edge of the key is. Same as the DSK GAIN knob.|79|DSK MODE=SELF KEY
- MIX LEVEL|r:0:255:255:1:|How solid the layer is.|79${CHR('DSK TYPE=CHROMA').replace(/\|78\|/g,'|79|')}${FILL('DSK MODE=SELF KEY',79)}
= 8|AUDIO INPUT|80|Level and sound processing of each input.
> HDMI IN 1;HDMI IN 2;HDMI IN 3;HDMI IN 4;HDMI IN 5;HDMI IN 6;HDMI IN 7;HDMI IN 8;AUDIO IN|80
- INPUT LEVEL|r:-80:0:10:.5:dB|Volume of this input. The lowest value is silent (-INF).|80
- INPUT MUTE|OFF*,ON|Silences this input for now.|80
- MONO|OFF*,L ONLY,R ONLY,LR MIX|Sends the left channel, the right channel or a mix of both to both sides.|80
- SOLO|OFF*,ON|Lets you hear only this input on the headphones. The outputs do not change.|80
- EFFECT PRESET|DEFAULT*,MEETING,INTERVIEW,AMBIENT MIC,WINDY FIELD,DE-ESS & POPS SOFT,DE-ESS & POPS HARD|Ready-made filter, compressor and tone settings. Choosing one overwrites your own.|80
- DELAY|${DLY}|Delays the sound so that it matches the picture.|80
- HIGH PASS FILTER 75Hz|OFF*,ON|Removes low rumble below 75 Hz.|80
- NOISE GATE|OFF*,ON|Silences the input while the sound is below the threshold.|80
- NOISE GATE: THRESHOLD|r:-80:-50:0:1:dB|Sound below this level is removed.|80
- NOISE GATE: RELEASE|r:30:380:5000:10:ms|How long the sound takes to die away.|80
- COMPRESSOR|OFF*,ON|Evens out loud and soft sound.|80
- COMPRESSOR: THRESHOLD|r:-80:-50:0:1:dB|Sound above this level is reduced.|80
- COMPRESSOR: RATIO|${d(RAT,'5.60:1')}|How strongly it is reduced. 1.00:1 does nothing.|80
- COMPRESSOR: ATTACK|r:.2:1:100:.2:ms|How quickly the compressor starts.|80
- COMPRESSOR: RELEASE|r:30:380:5000:10:ms|How quickly it lets go again.|80
- COMPRESSOR: AUTO GAIN|OFF,ON*|Makes up the lost volume by itself.|80
- COMPRESSOR: MAKEUP GAIN|r:-40:0:40:1:dB|Final volume after the compressor.|80${EQ(80,81)}
= 9|AUDIO OUTPUT|81|What each output sounds like. There are two mixes: MASTER OUTPUT and AUX.
> OUTPUT ASSIGN|81
- AUDIO OUT|MASTER OUTPUT*,AUX|Which mix goes to the AUDIO OUT jacks.|81
- PHONES OUT|MASTER OUTPUT*,AUX|Which mix goes to the headphones.|81
- HDMI OUTPUT 1|AUTO*,MASTER OUTPUT,AUX|AUTO sends the AUX mix when the output shows the AUX picture, and the master mix otherwise.|81
- HDMI OUTPUT 2|AUTO*,MASTER OUTPUT,AUX|The same for output 2.|81
- HDMI OUTPUT 3|AUTO*,MASTER OUTPUT,AUX|The same for output 3.|81
> MASTER OUTPUT|81
- OUTPUT LEVEL|r:-80:0:10:.5:dB|Volume of the master mix. The lowest value is silent (-INF).|81
- OUTPUT MUTE|OFF*,ON|Silences the master mix for now.|81
- LIMITER|OFF*,ON|Keeps the sound from going above a set level.|81
- LIMITER: THRESHOLD|r:-40:-6:0:.5:dB|That level.|81${EQ(81,81)}
- MULTI BAND COMPRESSOR|OFF*,ON|Compresses treble, middle and bass separately.|81
- Hi THRESHOLD|r:-40:-20:0:.5:dB|Level above which the treble is reduced.|81
- Hi RATIO|${d(RAT,'3.20:1')}|How strongly the treble is reduced.|81
- Mid THRESHOLD|r:-40:-16:0:.5:dB|Level above which the middle band is reduced.|81
- Mid RATIO|${d(RAT,'2.50:1')}|How strongly the middle band is reduced.|82
- Lo THRESHOLD|r:-40:-20:0:.5:dB|Level above which the bass is reduced.|82
- Lo RATIO|${d(RAT,'3.20:1')}|How strongly the bass is reduced.|82
> AUX|82
- AUX LEVEL|r:-80:0:10:.5:dB|Volume of the AUX mix. The lowest value is silent (-INF).|82
- AUX MUTE|OFF*,ON|Silences the AUX mix for now.|82
- DELAY|${DLY}|Delays the AUX sound.|82
- LIMITER|OFF*,ON|Keeps the AUX sound from going above a set level.|82
- LIMITER: THRESHOLD|r:-40:-6:0:.5:dB|That level.|82
- AUX SEND|ENTER|What goes into the AUX mix.|82
+ AUX SEND VIDEO|AUTO*,MANUAL|AUTO sends the sound that belongs to the AUX picture. MANUAL lets you set each input.|82
${[1,2,3,4,5,6,7,8].map(i=>`+ HDMI IN ${i}|r:-80:-80:0:1:dB|Amount of this input in the AUX mix. The lowest value is silent (-INF).|82|AUX SEND VIDEO=MANUAL`).join('\n')}
+ AUDIO IN|r:-80:-80:0:1:dB|Amount of the AUDIO IN jacks in the AUX mix. The lowest value is silent (-INF).|82
- AUX EFFECT|ENTER|Which version of each input goes into the AUX mix.|82
${[1,2,3,4,5,6,7,8].map(i=>`+ HDMI IN ${i}|DRY,PRE FADER*,POST FADER|DRY is the untouched sound. PRE FADER has effects but ignores INPUT LEVEL. POST FADER has effects and follows INPUT LEVEL.|82`).join('\n')}
+ AUDIO IN|DRY,PRE FADER*,POST FADER|The same for the AUDIO IN jacks.|82
= 10|AUDIO FOLLOW|82|Lets the sound switch together with the picture.
- ALL AUDIO FOLLOW|OFF*,ON|Turns the function on or off for all eight inputs.|82
${[1,2,3,4,5,6,7,8].map(i=>`- INPUT ${i}|OFF*,ON|ON: you hear this input only while its picture is on air. OFF: you always hear it.|82`).join('\n')}
- AUDIO IN|OFF*,${CH}|Ties the sound of the AUDIO IN jacks to one picture.|82
= 11|PRESET MEMORY|83|Stores and recalls complete setups. There are 24.
- LOAD|${MEM()}|Recalls the chosen memory.|83|!
- SAVE|${MEM()}|Stores the present settings. The OUTPUT FADE and PHONES knobs are not stored, and neither are the macro, sequencer, still image, freeze, auto switching, CTL/EXP, USB and system menus.|83|!
- INITIALIZE|${MEM()}|Empties the chosen memory.|83|!
- NAME EDIT|${MEM()}|Gives the memory another name.|83|!
- START UP|LAST MEMORY*,${MEMN}|What the unit loads when it is switched on. LAST MEMORY brings back the state from just before power-off.|83
- MEMORY PROTECT|OFF*,ON|Blocks saving and emptying memories.|83
- LOAD FROM USB MEMORY|ENTER|Loads all 24 memories from a file on a USB flash drive.|83
- SAVE TO USB MEMORY|ENTER|Saves all 24 memories in a file on a USB flash drive.|83
- NUMBER OF MEMORY SW|8*,24|With 24, the A and B buttons recall memories 9 to 24 while MODE is on MEMORY.|83
- FADE TIME|r:0:0:4:.1:sec|Length of the change when a memory is loaded.|83
${['FADE TIME: MIX/WIPE','FADE TIME: PinP 1','FADE TIME: PinP 2','FADE TIME: DSK'].map(n=>`- ${n}|OFF,ON*|Uses the fade time for this part when a memory is loaded.|83`).join('\n')}
- LOAD PARAMETER|ENTER|Chooses which settings change when you recall a memory. OFF leaves that setting alone.|83
${['VIDEO INPUT','VIDEO OUTPUT','TRANSITION TIME','MIX/WIPE','SPLIT/VFX','PinP','DSK','A/PGM, B/PST'].map(n=>`+ ${n.replace(',',' and')}|OFF,ON*|Include or skip these settings.|83`).join('\n')}
+ VIDEO FADER|INITIALIZE*,ON|INITIALIZE resets the fader position. ON brings back the stored one.|83
${['AUX SOURCE','AUDIO INPUT','AUDIO OUTPUT','AUDIO FOLLOW'].map(n=>`+ ${n}|OFF,ON*|Include or skip these settings.|83`).join('\n')}
= 12|MACRO|84|Runs a recorded series of operations. There are 100 macros with up to 10 steps each.
- EXECUTE|${MAC}|Runs the chosen macro.|84|!
- INITIALIZE|ALL,${MAC}|Empties one macro or all of them.|84|!
- LIST EDIT|ENTER|Records, tries, copies and swaps the steps of a macro.|84
+ 1: ----------|ENTER|A step. Dashes mean it is empty. Open it to choose what the step does.|84
+ ADD NEW FUNCTION|ENTER|Adds a step. You choose the function, its values and its timing: after the previous step or at the same time.|85
+ PREVIEW|EXEC|Tries the macro.|84
+ COPY MACRO TO|${MAC}|Copies this macro to another number.|84|!
+ SWAP MACRO WITH|${MAC}|Swaps this macro with another.|84|!
- NAME EDIT|${MAC}|Gives the macro another name.|84|!
- LOAD FROM USB MEMORY|ENTER|Loads all macros from a file on a USB flash drive.|84
- SAVE TO USB MEMORY|ENTER|Saves all macros in a file on a USB flash drive.|84
- NUMBER OF MACRO SW|8*,24|With 24, the A and B buttons also start macros while MODE is on macro.|84
- SW ASSIGN|ENTER|Which macro each button starts.|84
${[1,2,3,4,5,6,7,8].map(i=>`+ MACRO ${i}|${MAC.replace('*','').replace(i==1?'DEMO 1,':`MACRO${i},`,i==1?'DEMO 1*,':`MACRO${i}*,`)}|Macro for button ${i} of the AUX / PinP SOURCE / MEMORY row.|84`).join('\n')}
= 13|SEQUENCER|85|Plays a list of memories, macros and switches one step at a time.
- SEQUENCER|OFF*,ON|Turns the sequencer on. AUTO then goes to the next step and CUT to the previous one.|85
- REPEAT EXECUTE|OFF*,ON|Starts again at the top after the last step.|85
- AUTO SEQUENCE|OFF*,ON|Goes through the list by itself. Needs SEQUENCER on.|85
- LIST EDIT|ENTER|Makes and changes the list. It holds up to 1,000 steps.|85
+ FUNCTION|PGM TAKE*,PRESET MEMORY,MACRO|What the step does: switch the final picture, recall a memory or run a macro.|85
+ NAME|INFO:PGM TAKE|Name of the step.|85
+ NAME EDIT|AUTO*,CUSTOM|Names the step for you, or lets you type a name.|85
+ AUTO SEQUENCE|PAUSE,AUTO,${SEC}|What happens after this step when AUTO SEQUENCE is on: wait for you, go on at once, or go on after a time.|85
+ MOVE THIS FUNCTION|ENTER|Moves the step to another place in the list.|85
+ COPY THIS FUNCTION|ENTER|Copies the step.|85
+ DELETE THIS FUNCTION|EXEC|Removes the step.|85
- INITIALIZE|EXEC|Empties the list.|85
- LOAD FROM USB MEMORY|ENTER|Loads a list from a USB flash drive. The present list is replaced.|85
- SAVE TO USB MEMORY|ENTER|Saves the list on a USB flash drive.|85
= 14|STILL IMAGE|86|Eight stored pictures you can use like a camera.
- LOAD FROM USB MEMORY|${d(ST,'STILL 1')}|Choose where to store the picture, then pick a file from the USB flash drive.|86|!
- SAVE TO USB MEMORY|${d(ST,'STILL 1')}|Saves a captured picture to a USB flash drive. Not possible for pictures captured while HDCP is on.|86|!
- SAVE TO INTERNAL STORAGE|DISABLE,ENABLE*|ENABLE keeps captured pictures after power-off, but all sound stops during a capture. DISABLE keeps the sound running and forgets the picture at power-off.|86
- DELETE STILL IMAGE|ALL,${d(ST,'STILL 1')}|Deletes one picture or all of them.|86|!
= 15|FREEZE|86|Holds the incoming picture still.
- FREEZE|OFF*,ON|Freezes the picture. The USER 1 button does this from the factory.|86
- TYPE|ALL*,SELECT|Freeze every input, or only the ones you choose below.|86
${[1,2,3,4,5,6,7,8].map(i=>`- HDMI IN ${i}|ENABLE*,DISABLE|Whether this input freezes.|86|TYPE=SELECT`).join('\n')}
= 16|AUTO SWITCHING|87|Switches between sources by itself.
- AUTO SWITCHING|OFF*,ON|Starts or stops it. The USER 2 button does this from the factory.|87
- TYPE|INPUT SCAN*,PRESET MEMORY SCAN,BPM SYNC|Go through the inputs, go through the memories, or switch on the beat of the music.|87
- SCAN SEQUENCE|NORMAL*,REVERSE,RANDOM|The order. Inputs without a picture and empty memories are skipped.|87|TYPE=INPUT SCAN,PRESET MEMORY SCAN
- SCAN TRANSITION TIME|r:0:1:4:.1:sec|Length of each change.|87|TYPE=INPUT SCAN
- SCAN TARGET|A/B*,PinP 1,PinP 2|Switch the main picture or the picture in one of the insets.|87|TYPE=INPUT SCAN
${[1,2,3,4,5,6,7,8].map(i=>`- INPUT ${i} TIME|OFF,${SEC}|How long this input stays. OFF skips it.|87|TYPE=INPUT SCAN`).join('\n')}
${Array.from({length:24},(_,i)=>i+1).map(i=>`- MEMORY ${i} TIME|OFF,${SEC}|How long this memory stays. OFF skips it.|87|TYPE=PRESET MEMORY SCAN`).join('\n')}
- BPM|r:20:120:250:1:|The tempo.|87|TYPE=BPM SYNC
- MODE|TRANSITION*,CUT|Use the selected mix or wipe, or a straight cut.|87|TYPE=BPM SYNC
- SPEED|x1/4,x1/2,x1*,x2|Switch slower or faster than the tempo.|87|TYPE=BPM SYNC
= 17|CTL/EXP|88|What a foot switch or expression pedal does.
> CTL/EXP 1;CTL/EXP 2|88
- CTL/EXP TYPE|OFF,CTL A & CTL B,EXP|OFF, a foot switch (CTL A & CTL B) or an expression pedal (EXP).|88
- CTL A: CATEGORY|${FN}|What the first pedal of a foot switch does.|88|CTL/EXP TYPE=CTL A & CTL B
- CTL B: CATEGORY|${FN}|What the second pedal does.|88|CTL/EXP TYPE=CTL A & CTL B
- EXP: CATEGORY|N/A,VIDEO FADER*,VFX MIX LEVEL,OUTPUT FADE,STILL OUTPUT,AUDIO INPUT LEVEL,AUDIO OUTPUT LEVEL|What the expression pedal does, such as moving the video fader or a volume.|89|CTL/EXP TYPE=EXP
- EXP CALIBRATE|ENTER|Teaches the unit the full travel of the pedal. Do this the first time you use one.|89|CTL/EXP TYPE=EXP
= 18|NUMERIC KEYPAD|89|What each key of a USB number pad does.
${['0','1','2','3','4','5','6','7','8','9','+','-','*','/','.','ENTER'].map(i=>`- KEYPAD ${i}|${FN}|The function of this key, chosen from the same list as for a foot switch.|89`).join('\n')}
= 19|USB MEMORY|90|Backs up the whole unit.
- RESTORE ALL SETTINGS|ENTER|Loads a settings file from the USB flash drive. It replaces everything in the unit.|90
- BACKUP ALL SETTINGS|ENTER|Saves all settings in a file on the USB flash drive.|90
- FORMAT|EXEC|Formats the USB flash drive. Everything on it is erased.|90
= 20|SYSTEM|91|Settings for the whole unit.
- HDCP|OFF*,ON|ON accepts copy-protected sources, and then protects the outputs too.|91
- FRAME RATE|60Hz,59.94Hz,50Hz,30Hz,29.97Hz,25Hz,24Hz,23.976Hz|Frame rate of the whole unit. Restart the unit after a change.|91
- SYSTEM FORMAT|1080p*,1080i,720p|Picture format of the whole unit. Inputs 1 to 6 must match it.|91
- CUT SW ASSIGN|▲AUTO TAKE,▲AUTO TAKE▼,▲CUT,▲CUT▼*,▲TRANSFORM|What the CUT button does. ▲ goes to the A row only, ▲▼ changes between A and B, TRANSFORM lasts only while you hold it. Fixed in PGM/PST mode.|91
- AUTO SW ASSIGN|AUTO TAKE▼,▲AUTO TAKE▼*,CUT▼,▲CUT▼,TRANSFORM▼|What the AUTO button does. ▼ goes to the B row only.|91
- PANEL OPERATION|A/B*,PGM/PST|A/B: the row the fader points at is on air. PGM/PST: the top row is always on air and the bottom row is always next.|91
- EFFECTS TRANSITION SYNC|OFF*,ON|ON puts insets and titles you have previewed on air together with the next change.|91
- PANEL LOCK|ENTER|Locks buttons and knobs against accidents. MENU blinks when you touch a locked one.|91
${LOCK.map(l=>`+ ${l[0]}|OFF*,ON|${l[1]}|91`).join('\n')}
- AUX LINKED PGM|OFF*,AUTO LINK,MANUAL LINK|Lets the AUX output follow the program picture. Pressing an AUX button breaks the link. With AUTO LINK the next change restores it, with MANUAL LINK you press the lit AUX button.|92
- FADE ASSIGN: TURN LEFT|BLACK,WHITE,AUDIO,BLACK&AUDIO*,WHITE&AUDIO,${ST.replace(/STILL (\d)/g,'STILL $1 OUTPUT')}|What the OUTPUT FADE knob does when you turn it left.|92
- FADE ASSIGN: TURN RIGHT|BLACK,WHITE,AUDIO,BLACK&AUDIO,WHITE&AUDIO*,${ST.replace(/STILL (\d)/g,'STILL $1 OUTPUT')}|What it does when you turn it right.|92
${[1,2].map(i=>`- USER ${i} SW: CATEGORY|N/A,FREEZE${i==1?'*':''},AUTO SWITCHING${i==2?'*':''},INPUT ASSIGN,STILL OUTPUT,AUDIO INPUT MUTE,AUDIO OUTPUT MUTE,INPUT SCAN,MEMORY SCAN,REC CONTROL,GRAPHICS PRESENTER,SEQUENCER|What the USER ${i} button does.|92`).join('\n')}
- LED DIMMER|r:1:8:8:1:|Brightness of the buttons and lights.|92
- LCD DIMMER|r:1:8:8:1:|Brightness of the built-in screen.|92
- ON SCREEN MENU|UPPER LEFT*,UPPER RIGHT,LOWER LEFT,LOWER RIGHT|Corner in which the menu appears.|93
- TALLY FRAME|OFF,ON*|Red and green frames around the pictures that are on air and next.|93
- AUX/PinP INDICATOR|OFF,ON*|A small square on the input that feeds AUX (green), PinP 1 (yellow) or PinP 2 (magenta).|93
- REC INDICATOR|OFF,ON*|Shows when a connected camera that supports HDMI REC TRIGGER is recording.|93
- AUDIO LEVEL METER|OFF,ON*|Sound level in each picture.|93
- LEVEL METER: AUDIO IN|OFF*,LOWER,UPPER|Shows the level of the AUDIO IN jacks at the bottom or the top.|93
- MULTI-VIEW LABEL|OFF,ON*|Names in the pictures.|93
- MULTI-VIEW LABEL EDIT|ENTER|Changes those names.|93
- MULTI-VIEW LABEL SIZE|SMALL,NORMAL*|Size of those names.|93
- MULTI-VIEW LAYOUT|PVW.PGM*,PGM.PVW,BLACK.PGM,PGM.BLACK|Which large picture is left and which is right. The two BLACK layouts hide the preview.|93
- OUTPUT 3 OSD|ENTER|What is laid over the picture on output 3.|93
+ ON SCREEN MENU|OFF,ON*|Show the menu there.|93
+ TALLY FRAME|OFF,ON*|Show the red and green frames there. Works when output 3 is set to MULTI-VIEW.|93
+ LABEL/LEVEL METER/MARK|OFF,ON*|Show names, meters and marks there. Works when output 3 is set to MULTI-VIEW.|93
- AUTO INPUT DETECT|OFF*,ON|Switches to another source by itself when the picture on air is lost.|93
- AUTO OFF|OFF,ON*|Switches the unit off after 20 minutes without any operation, signal or connected output.|93
- TEST PATTERN|OFF*,75% COLOR BAR,100% COLOR BAR,RAMP,STEP,HATCH|Sends a test pattern.|93
- TEST PATTERN: SCROLL|DISABLE*,SLOW,FAST|Lets the pattern move.|93
- TEST TONE: LEVEL|OFF*,-20dB,-10dB,0dB|Sends a test tone at this level.|93
- TEST TONE: FREQUENCY L|400Hz,1kHz*,2kHz|Pitch of the left channel.|93
- TEST TONE: FREQUENCY R|400Hz,1kHz*,2kHz|Pitch of the right channel.|93
- VIDEO FADER CALIBRATE|ENTER|Adjusts the fader if a change no longer reaches 100%.|93
- FACTORY RESET|EXEC|Returns everything to the factory settings. Memories and still images are lost.|93
- VERSION|INFO:|Version of the system program.|93
= 21|Roland FILL+KEY|30|Takes titles from Roland's Graphics Presenter software for Windows over one HDMI cable on input 8.
- MODE|OFF*,ON|Turns the mode on. Switch the DSK PVW button off before you turn it off again.|30`;
const cats=[];let c,s,last;
for(const l of src.split('\n')){if(!l)continue;const k=l[0],f=l.slice(2).split('|');
 if(k=='='){c={no:+f[0],n:f[1],p:+f[2],what:f[3],subs:[]};cats.push(c);s=null}
 else if(k=='>'){s={names:f[0].split(';'),p:+f[1],items:[]};c.subs.push(s)}
 else{if(!s){s={names:[''],p:c.p,items:[]};c.subs.push(s)}
  const o={n:f[0],raw:f[1],what:f[2],p:+f[3]},w=f[4]||'';if(w=='!')o.ask=1;else if(w){const [a,b]=w.split('=');o.when=[a,b.split(',')]}
  if(o.raw=='ENTER'){o.t='enter';o.sub=[]}else if(o.raw=='EXEC')o.t='exec';else if(o.raw.startsWith('INFO:')){o.t='info';o.v=o.raw.slice(5)}
  else if(o.raw.startsWith('r:')){const r=o.raw.split(':');Object.assign(o,{t:'range',min:+r[1],def:+r[2],max:+r[3],step:+r[4],u:r[5]||''})}
  else{o.t='opt';let a=o.raw.split(',');const i=a.findIndex(x=>x.endsWith('*')&&x!='*');o.nodef=i<0;a=a.map(x=>x.replace(/\*$/,''));o.o=a;o.def=a[Math.max(0,i)]}
  delete o.raw;if(k=='+')last.sub.push(o);else{s.items.push(o);if(o.t=='enter')last=o}}}
const fmt=(o,v)=>{if(o.t!='range')return v;if(/^r?-?80$/.test(v)&&o.u=='dB'&&/LEVEL|HDMI IN|AUDIO IN/.test(o.n))return '-INFdB';const dec=o.u=='%'||(o.step<1)?1:0;return (Math.round(v*10)/10).toFixed(dec)+(o.u||'')};
window.V8MENU={cats,fmt,
 opts:o=>o.t=='opt'?(o.o.length>16?o.o.slice(0,3).join(', ')+' … '+o.o.at(-1):o.o.join(', '))+(o.ask?'':o.nodef?'. The manual gives no default.':'. Default: '+o.def):o.t=='range'?`${fmt(o,o.min)} to ${fmt(o,o.max)}. Default: ${fmt(o,o.def)}`:o.t=='exec'?'Press VALUE to run it':''};
}

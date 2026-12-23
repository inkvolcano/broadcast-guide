/* Panasonic AK-PLV100 camera menu, part 1 (manual p. 38-60). Names, options and factory settings follow the operating instructions DVQP3027WA; explanations are in our own words.
   One line per setting:  NAME | what it does | options | factory setting | note.   # = menu, ## = screen inside it, - = heading, ">" = indented under the line above, @ = manual page.
   "oo" = OFF, ON.  "no" = NO, YES.  "save" = the SET EXECUTE line. A screen named "." holds lines that stand in the menu itself. */
(()=>{
const lp=(a,f)=>a.map(f).join('\n'),n8=[1,2,3,4,5,6,7,8];
const vf='OFF, ON',S60='1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000',DEG='HALF SHUTTER, 11.5d, 22.5d, 45.0d, 90.0d, 120.0d, 144.0d, 172.8d, 180.0d, 270.0d, 357.0d';
const LR='A, B, C, PTT, DISP, MARK OFF, LENS EXT, D.EXT, C.TEMP, CENTER, ASSIST, FA_INRED, FA_SQ, FA_BAR, FA_MAG',US='RETURN A, RETURN B, RETURN C, PTT, DISP, MARK OFF, D.EXT, C.TEMP, ASSIST, CALL, FA_INRED, FA_SQ, FA_BAR, FA_MAG';
const s60=['1/100','1/120','1/125','1/250','1/500','1/1000','1/1500','1/2000'],s50=['1/60','1/100','1/125','1/250','1/500','1/1000','1/1500','1/2000'],s30=['1/60','1/120','1/125','1/250','1/500','1/1000','1/1500','1/2000'],s25=['1/50','1/100','1/125','1/250','1/500','1/1000','1/1500','1/2000'],s24=['1/48','1/120','1/125','1/250','1/500','1/1000','1/1500','1/2000'],deg=['HALF SHUTTER','22.5d','45.0d','90.0d','120.0d','144.0d','172.8d','270.0d'];
const wrng=i=>`These are the choices at 59.94 Hz. Other formats have their own list and start at ${s50[i]} (50 Hz), ${s30[i]} (29.97p), ${s25[i]} (25p) or ${s24[i]} (23.98p).`;
const wave=(pre='')=>lp(['H SAW','H PARA','V SAW','V PARA'].flatMap(w=>['R','G','B'].map(c=>[w,c])),([w,c])=>`${pre}${w} ${c}|Evens out ${({R:'red',G:'green',B:'blue'})[c]} in white areas, ${w[0]=='H'?'from left to right':'from top to bottom'}, with a ${w.endsWith('SAW')?'sawtooth':'parabola'} shape.|−100…+100|0`);
const rgb=(s,r,ind='')=>`${ind}R GAIN${s}|Red correction.|−${r}…+${r}|0\n${ind}B GAIN${s}|Blue correction.|−${r}…+${r}|0\n${ind}G AXIS${s}|Green correction.|−${r}…+${r}|0`;
const HDRX='Cannot be set in HDR mode.',U600='Works only with an AK-UCU600.',CC='Works only when a CCU is connected.';
const det=(down)=>`DETAIL|Switches all edge sharpening on or off.|oo|ON
MASTER DETAIL|Overall amount of sharpening.|−31…+31|0
H DETAIL LEVEL|Amount of horizontal sharpening.|0…63|15
V DETAIL LEVEL|Amount of vertical sharpening.|0…63|21
PEAK FREQUENCY|How fine the horizontal detail is that gets sharpened.|0…29|10${down?'':'|In UHD mode the range is 0 to 7 and the factory setting is 3.'}
V DETAIL FREQUENCY|How fine the vertical detail is that gets sharpened.|0…31|10
CRISP|Keeps noise out of the sharpening.|0…31|10
DETAIL GAIN(+)|Strength of the bright edges.|−31…+31|0
DETAIL GAIN(−)|Strength of the dark edges.|−31…+31|0
DETAIL CLIP(+)|Limits how far bright edges overshoot.|0…63|0|${U600}
DETAIL CLIP(−)|Limits how far dark edges undershoot.|0…63|0|${U600}
DETAIL SOURCE|The mix of red, green and blue that the sharpening is made from.|(G+R)/2, (G+B)/2, (2G+B+R)/4, (3G+R)/4, R, G|(G+R)/2|Works only with an AK-UCU600 and in HD mode.
@${down?55:54}
KNEE APERTURE LEVEL|Sharpening in the bright areas above the knee.|0…5|0|${HDRX}
DETAIL KNEE|Adjusts the sharpening in the knee area.|0…15|0|${HDRX}
LEVEL DEPENDENT SWITCH|Takes sharpening away in dark areas.|oo|OFF|${HDRX}
LEVEL DEPENDENT|How much is taken away in dark areas.|0…15|8`;
const TB='A, B, C, A+B, A+C, B+C, A+B+C';
const skin=(ccu)=>{const c=ccu?'|'+CC:'';return `SKIN GET|Reads saturation and hue from the cursor position.|no|${c}${ccu?'\n@56':''}
${ccu?'> ':''}MEMORY SELECT|${ccu?'The table that stores what SKIN GET reads.':'Picks the skin tone table.'}|A, B, C|A${c}
${ccu?'> ':''}CURSOR|Shows a box cursor in the middle of the picture.|oo|OFF${c}
${ccu?'> ':''}H POSITION|Moves the cursor sideways.|0%…100%(0.25 step)|50%${c}
${ccu?'> ':''}V POSITION|Moves the cursor up and down.|0%…100%(0.25 step)|50%${c}
ZEBRA|Marks the chosen skin tones with stripes.|oo|OFF${c}
${ccu?'> ':''}ZEBRA EFFECT MEMORY|Tables that the stripes show.|${TB}|A+B+C${c}
SKIN TONE EFFECT MEMORY|Tables that the skin tone detail uses.|${TB}|A+B+C
SKIN TONE CRISP|Adjusts the skin tone detail.|${ccu?'0…31|16|This is the range without a CCU. With a CCU it is 0 to 63 (factory 10) in HD and 0 to 16 (factory 16) in UHD.':'−63…+63|+63'}
I CENTER|Centre of the skin tone area on the I axis.|0…255|140${c}
I WIDTH|Width of that area on the I axis.|0…255|20${c}
Q WIDTH|Width of that area on the Q axis.|0…255|43${c}`};
const cols=['red','red and magenta','magenta','magenta and blue','blue','blue and cyan','cyan','cyan and green','green','green and yellow','yellow','yellow and red'],cn=['R','R_MG','MG','MG_B','B','B_CY','CY','CY_G','G','G_YL','YL','YL_R'];
const cor=(k,w,r)=>i=>`${cn[i]}${cn[i]=='MG'?'_':' '}${k}|${w} ${cols[i].includes(' and ')?'between':'of'} ${cols[i]}.|−${r}…+${r}|0|Needs COLOR CORRECT on.`;
const PM=`PRESET MATRIX|A ready-made colour look: CINE is this camera’s own start setting, the other two copy looks of the AK-UC4000.|CINE, UC4000, UC400E|CINE`;
const MX=(at='')=>`MATRIX|Switches the matrix function on or off.|oo|OFF
LINEAR MATRIX|Switches the linear matrix on or off.|oo|OFF
> LINEAR TABLE|The table for the linear matrix.|A, B|A
${at}COLOR CORRECT|Switches the 12-axis colour correction on or off.|oo|OFF
> COLOR CORRECT TABLE|The table for the colour correction.|A, B|A`;
const show=(a)=>lp(a,([n,w,d='OFF',x=''])=>`${n}|Shows ${w}.|${vf}|${d}${x?'|'+x:''}`);
const posn='Needs a lens that sends its position.';
window.PLV_TXT=[`
# DISPLAY SETUP|What you see in the viewfinder.
@38
## MARKER|Focus assist, zebra, frame lines and markers.
FOCUS ASSIST SW|Switches focus assist on or off.|oo|OFF
FOCUS ASSIST MODE|How focus assist ends: with the switch, or by itself after a while.|SW, INSTANT|SW
> CANCEL TIME|How long focus assist stays on in INSTANT.|1sec, 3sec, 5sec, 10sec, 20sec|5sec
FOCUS ASSIST|Shows which kind of focus assist is in use.
> IN RED SW|Colours the sharp edges.|oo|OFF
> IN RED COLOR|The colour of those edges.|RED, GREEN, BLUE, WHITE|RED
> SQUARE SW|Focus assist with a square.|oo|OFF
> SQUARE COLOR|The colour of the square.|RED, GREEN|GREEN
> BAR SW|Focus assist with a bar.|oo|OFF
> BAR MODE|A normal or a thick bar.|NORMAL, THICK|NORMAL
> BAR COLOR|The colour of the thick bar.|WHITE, RED, BLUE, GREEN|WHITE
> BAR POSITION|Where the thick bar stands.|UPPER, UNDER, RIGHT, LEFT|UNDER
> MAG SW|Magnifies the picture.|oo|OFF
ZEBRA|Stripes on areas of a chosen brightness.|oo|OFF
> ZEBRA1 LEVEL|Brightness for zebra 1.|0%…109%|80%
> ZEBRA2 LEVEL|Brightness for zebra 2.|0%…109%|100%
> ZEBRA PATTERN|Which stripes you see.|1, 1+2, SPOT|1
FRAME LEVEL SWITCH|Changes the brightness outside the frame marker.|oo|OFF
> FRAME LEVEL|The level outside the frame marker.|0…31|31
FRAME MARK SWITCH|Shows the frame marker.|oo|OFF
FRAME SIG|Shape of the frame marker.|4:3, 13:9, 14:9, 15:9, 16:9, CINEMA, VISTA|4:3
@39
SAFETY MARK1 SWITCH|Shows safety marker 1.|oo|OFF
SAFETY MARK1|Shape of safety marker 1.|16:9, 15:9, 14:9, 13:9, 4:3|16:9
SAFETY AREA1|Size of safety area 1.|80%…100%|80%
SAFETY MARK2 SWITCH|Shows safety marker 2.|oo|OFF
SAFETY MARK2|Shape of safety marker 2.|16:9, 15:9, 14:9, 13:9, 4:3|4:3
SAFETY AREA2|Size of safety marker 2.|80%…100%|93%
EFFECTIVE AREA MARK|Shows the edge of the effective area.|oo|OFF
CENTER MARK|Shows a mark in the centre.|oo|OFF
> CENTER MARK SELECT|Size of the centre mark.|1…8|1
> LINE WIDTH|Thickness of the centre mark.|1…3|2
MARKER LEVEL|Brightness of the markers and on-screen text.|50%…100%|100%
USER BOX|Shows a box of your own.|oo|OFF
> MEMORY SELECT|Which stored box you are setting up.|1, 2, 3|1
> H POSITION|Moves the box sideways.|−50…50|0
> H OFFSET|Fine sideways position.|−10…10|0
> V POSITION|Moves the box up and down.|−50…50|0
> V OFFSET|Fine up and down position.|−10…10|0
> WIDTH|Width of the box.|0…100|50
> HEIGHT|Height of the box.|0…100|50
> BOX/CROSS|A box or a cross.|BOX, CROSS|BOX
${lp([1,2,3],i=>`> EFFECT MEMORY${i}|Uses stored box ${i}.|oo|OFF`)}
@40
## VIEW FINDER DETAIL|Sharpness of the viewfinder picture.
VIEW FINDER DETAIL|Amount of sharpening in the viewfinder.|0…23|7
ZOOM LINK|Lets the viewfinder sharpening follow the zoom.|oo|OFF
ZOOM LINK LEVEL|How much it follows the zoom.|1…5|3
- RETURN SIGNAL
HD PEAK FREQUENCY|Peak frequency of the sharpening on the return picture.|LOW, MID, HIGH|LOW
HD OFFSET GAIN|Extra sharpening on the return picture.|0…5|0
HD CRISP|Crisp level of the return picture.|0…63|0
## VIEW FINDER DISPLAY|Which readings appear in the viewfinder.
${show([['F NUMBER','the iris (F number)','OFF',posn],['ZOOM','the zoom position','OFF',posn],['FOCUS','the focus position','OFF',posn],['EXTENDER','the extender'],['FILTER','the filter position'],['MASTER GAIN','the master gain'],['OFFSET GAIN','the offset gain'],['SHUTTER','the electronic shutter'],['AUDIO LEVEL','the audio meter'],['DIGITAL EXTENDER','the digital extender'],['WHITE CHANNEL','which white balance memory is in use'],['DRS','the dynamic range stretcher'],['OPT LEVEL','the strength of the optical signal the camera receives'],['RETURN SELECT','the name of the return picture'],['STATUS','a message when you choose a function']])}
@41
${show([['STATUS(AUTO)','a message when automatic white or black balance starts or ends'],['SENSOR RATE','the frame rate of the sensor'],['VOLTAGE','the supply voltage'],['SYSTEM MODE','the system frequency and resolution'],['FAN OFF','a message while the fan is off'],['COLOR TEMP','the colour temperature'],['FBC','flash band compensation'],['MAG','a message while focus magnification is on','ON'],['MENU DISP WARNING','the menu warning','ON'],['HDR','HDR'],['V-LOG','V-LOG']])}
FOCUS DISP|Unit for the focus distance.|FEET, METER|FEET|Needs a lens that sends feet or metres.
${show([['SHOOTING MODE','the sensitivity mode'],['TALLY CHAR','the tally as a letter']])}
CHARACTER SIZE|Size of the text in the viewfinder.|LARGE, SMALL|SMALL
## MODE CHECK IND|Which pages you see when you push DISP/MODE CHK to CHK.
${show([['AUDIO','the AUDIO page','ON'],['USER SW STATUS','the page with the functions of the user buttons','ON'],['!LED','the !LED page','ON'],['SDI OUT','the SDI OUT page','ON']])}
## !LED|What makes the warning LED in the viewfinder light up.
GAMMA OFF|The LED lights when gamma is off.|oo|OFF
SHUTTER|The LED lights when the electronic shutter is on.|oo|OFF
@42
EXTENDER|The LED lights when the lens extender is in.|oo|OFF
FAN OFF|The LED lights when the fan is off.|oo|OFF
MASTER GAIN|The LED lights when the gain is not 0 dB.|oo|OFF
BLACK GAMMA|The LED lights when black gamma is on.|oo|OFF
# SWITCH MODE|What the switches and buttons do.
## USER SWITCH|Gives functions to buttons on the camera and the lens.
GRIP RET|Function of the RET switch in the handle.|A, B, C, PTT|A
GRIP PTT|Function of the PTT switch in the handle.|PTT, A, B, C|PTT
LENS VTR|Function of the VTR switch on a hand-held lens.|${LR}, INH|B
LENS RET1|Function of the RET1 switch on the lens.|${LR}|A
LENS RET2|Function of the RET2 switch on the lens.|${LR}|B
LENS RET3|Function of the RET3 switch on the lens.|${LR}|C
USER SWITCH1|Function of the USER 1 button.|${US}|RETURN A
USER SWITCH2|Function of the USER 2 button.|${US}|PTT
USER SWITCH3|Function of the USER 3 button.|${US}|PTT
## GAIN SETTING|How the camera handles gain and sensitivity.
MODE|Sets gain in dB or as an ISO number.|dB, ISO|dB|The GAIN switch does not work with ISO.
ISO SELECT|Which ISO values you can use.|NATIVE ONLY, 800BASE ISO, 2500BASE ISO|NATIVE ONLY|For MODE at ISO.
NATIVE ISO|The native ISO of the sensor.|800, 2500|800|For ISO SELECT at NATIVE ONLY.
800BASE ISO|The ISO value, based on 800.|200 ISO, 250 ISO, 320 ISO, 400 ISO, 500 ISO, 640 ISO, 800 ISO, 1000 ISO, 1250 ISO, 1600 ISO, 2000 ISO|800 ISO|For ISO SELECT at 800BASE ISO.
@43
2500BASE ISO|The ISO value, based on 2500.|1000 ISO, 1250 ISO, 1600 ISO, 2000 ISO, 2500 ISO, 3200 ISO, 4000 ISO, 5000 ISO, 6400 ISO, 8000 ISO, 10000 ISO, 12800 ISO, 16000 ISO, 20000 ISO, 25600 ISO|2500 ISO|For ISO SELECT at 2500BASE ISO.
SHOOTING MODE|Normal shooting, or a mode for low light.|NORMAL, LOW LIGHT|LOW LIGHT|For MODE at dB.
${lp([['LOW','L','0dB'],['MID','M','9dB'],['HIGH','H','18dB']],([n,k,d])=>`${n} GAIN|Gain when the GAIN switch is at ${k}.|0dB…36dB(3 step)|${d}\nOFFSET ${n} GAIN|A small addition to ${n} GAIN.|−2.9dB…+2.9dB(0.1 step)|0.0dB`)}
## FBC SETTING|Help against camera flashes.
FBC|Flash band compensation: repairs the bright bands that a photo flash leaves.|oo|OFF
## D.EXT SETTING|Digital extender.
D.EXT|Switches the digital extender on or off.|oo|OFF
## W/B BAL SETTING|White and black balance.
W/B BAL SW|When the AUTO W/B BAL switch works: only when the camera is used by itself, or always.|NORMAL, ALWAYS|NORMAL
ABB SW MODE|What the black balance side of the switch does.|NORMAL, PTT|NORMAL
SHOCKLESS WB SW|Makes the picture change gradually when the colour temperature changes.|oo|OFF
> SHOCKLESS WB SPEED|How fast it changes.|1…5|4
## SHUTTER SPEED|The electronic shutter.
SHUTTER SW|Switches the shutter on or off.|oo|OFF
SHUTTER DISP|Sets the shutter in seconds or as an angle.|sec, deg|sec
@44
SHUTTER MODE|A fixed speed, or SYNCHRO for free fine-tuning, for example against flicker from a screen.|SHUTTER, SYNCHRO|SHUTTER
SHUTTER SPEED(deg)|Which stored angle is in use.|POS1, POS2, POS3, POS4, POS5, POS6, POS7, POS8|POS1
SYNCHRO SCAN(deg)|The free shutter angle.|3.0…375.0(0.5 step)|180.0|The specifications on page 117 give 357.0 as the highest value, so one of the two pages has a printing error.
SHUTTER SPEED(sec)|Which stored speed is in use.|POS1, POS2, POS3, POS4, POS5, POS6, POS7, POS8|POS1
SYNCHRO SCAN(sec)|The free shutter speed.|61.7Hz, 6130Hz|61.7Hz|The manual gives only the lowest and highest value. These are for 59.94 Hz. Others: 51.5 to 6250 Hz (50 Hz), 30.9 to 2600 Hz (29.97p), 25.7 to 3130 Hz (25p), 24.7 to 2880 Hz (23.98p).
## SHUTTER SELECT(sec)|The eight stored shutter speeds.
SHUTTER OFF BY ROP|Whether the remote panel may use the shutter mode.|ENABLE, DISABLE|DISABLE
${lp([0,1],i=>`POSITION${i+1}|Stored shutter speed ${i+1}.|${S60}|${s60[i]}|${wrng(i)}`)}
@45
${lp([2,3,4,5],i=>`POSITION${i+1}|Stored shutter speed ${i+1}.|${S60}|${s60[i]}|${wrng(i)}`)}
@46
${lp([6,7],i=>`POSITION${i+1}|Stored shutter speed ${i+1}.|${S60}|${s60[i]}|${wrng(i)}`)}
## SHUTTER SELECT(deg)|The eight stored shutter angles.
SHUTTER OFF BY ROP|Whether the remote panel may operate the shutter.|ENABLE, DISABLE|DISABLE
${lp(n8,i=>`POSITION${i}|Stored shutter angle ${i}.|${DEG}|${deg[i-1]}`)}
@47
## SHUTTER POSITION|Which of the eight stored positions you can choose.
${lp(n8,i=>`POSITION${i}|Makes position ${i} available.|oo|ON`)}
SHUTTER SELECT BY ROP|Whether the remote panel keeps to these positions (SELECT) or can use every speed (FULL).|FULL, SELECT|SELECT
# RETURN SETTING|Return pictures and their names.
RETURN MODE|How the RET switch works.|NORM, TOGGLE, BOX|NORM|The manual does not explain the three choices.
- RETURN SELECT
${lp([['A',1],['B',2],['C',1]],([k,d])=>`RETURN ${k}|The return picture behind return ${k}.|RETURN1, RETURN2, RETURN3, RETURN4|RETURN${d}|Fixed to RETURN1 when the camera is used by itself. Only RETURN1 and RETURN2 with an AK-HCU250.`)}
${lp([1,2,3,4],i=>`RETURN${i} ID|Name of return picture ${i}, up to 5 characters.||RET${i}.`)}
@48
# INTERCOM SETTING|The headset connection.
## INTERCOM|Microphone and listening levels.
- INCOM TALK SETTING
MIC TYPE|Type of headset microphone: dynamic, condenser or carbon.|DYN, ECM, CBN|DYN
MIC POWER|Power for the headset microphone.|oo|OFF
MIC GAIN|Level of the headset microphone.|−12dB…12dB|0dB
SIDE TONE|How loud you hear your own voice.|OFF, −36dB…0dB(3 step)|−6dB
LEVEL VR|Which dial sets the intercom volume.|REAR, FRONT|REAR
- OPT COMMUNICATION
INCOM SELECT|Which intercom line is ENG and which is PROD.|ENG(1),PROD(2), ENG(2),PROD(1)|ENG(1),PROD(2)|Only while OPT MODE is ST2110 UNCOMP.
- PGM MIX
PGM1 MIX|Mixes programme sound 1 into the headset.|oo|ON
PGM2 MIX|Mixes programme sound 2 into the headset.|oo|ON
.
TALK SW SEL|Who hears you while the talk switch is at BOTH.|PROD, BOTH, ENG|BOTH
# MIC SETTING|The two microphone inputs.
MIC1 (FRONT MIC) GAIN|Gain for a microphone on the front MIC connector.|60dB, 40dB, 20dB|60dB
MIC1 (FRONT MIC) AMP|Level of that input.|−20dB…+20dB|0dB
MIC2 GAIN|Gain for a microphone on MIC 2.|60dB, 40dB, 20dB|60dB
MIC2 AMP|Level of that input.|−20dB…+20dB|0dB
# PAINT|Colour, contrast and sharpness of the picture.
## PAINT SWITCH|Main switches for the picture functions.
WHITE SHADING|Evens out colour differences in white.|oo|ON
FLARE|Corrects stray light in dark areas.|oo|ON
GAMMA|The gamma curve.|oo|ON
BLACK GAMMA|A separate curve for dark areas.|oo|OFF
KNEE|Compresses bright areas.|oo|ON
@49
WHITE CLIP|Limits the brightest level.|oo|ON
DRS SW|The dynamic range stretcher.|oo|OFF
DETAIL|Edge sharpening.|oo|ON
SKIN TONE DETAIL|Separate sharpening for skin.|oo|OFF
MATRIX|Linear matrix and 12-axis colour correction together.|oo|OFF
LINEAR MATRIX|The linear matrix.|oo|OFF
COLOR CORRECT|The 12-axis colour correction.|oo|OFF
${PM}
## PEDESTAL|The black level.
MASTER PEDESTAL|Black level of the whole picture.|−99…+99|0
R PEDESTAL|Red in black.|−800…+800|0
G PEDESTAL|Green in black.|−800…+800|0
B PEDESTAL|Blue in black.|−800…+800|0
PEDESTAL OFFSET|Keeps your red, green and blue values after automatic black balance. OFF sets them to 0.|ON, OFF|OFF
MASTER PEDESTAL RANGE|How far the master pedestal can go. WIDE is double.|NORMAL, WIDE|NORMAL
## CHROMA|Colour strength.
CHROMA LEVEL SWITCH|Switches the adjustment on or off.|oo|OFF
CHROMA LEVEL|More or less colour.|−100%…+40%|0%
## COLOR TEMP SETTING|Colour temperature for each white balance position.
- COLOR TEMP PRESET
COLOR TEMP PRE SWITCH|Switches the adjustment on or off.|oo|OFF
COLOR TEMP|The colour temperature while that switch is on.|2000K…15000K|3200K
@50
${rgb('',400)}
- COLOR TEMP ACH/BCH
COLOR TEMP ACH|Colour temperature for WHITE BAL at A.|2000K…15000K|3200K
${rgb(' ACH',400)}
COLOR TEMP BCH|Colour temperature for WHITE BAL at B.|2000K…15000K|3200K|Cannot be set while the camera is connected to the system.
${rgb(' BCH',400)}
- COLOR TEMP USER SW
COLOR TEMP SW|Switches this group on or off.|oo|OFF
COLOR TEMP|Colour temperature behind a user button that is set to C.TEMP.|2000K…15000K|3200K
${rgb('',400)}
## RGB GAIN CONTROL SETTING|Red, green and blue gain.
G GAIN REL CONTROL SWITCH|Relative control of the green gain.|oo|OFF
- RGB GAIN PRESET
${lp(['R','G','B'],c=>`${c} GAIN|Preset for the ${({R:'red',G:'green',B:'blue'})[c]} gain.|−1000…+1000|0`)}
- RGB GAIN ACH/BCH
R GAIN ACH|Red gain for position A.|−1000…+1000|0
@51
G GAIN ACH|Green gain for position A.|−1000…+1000|0
B GAIN ACH|Blue gain for position A.|−1000…+1000|0
GAIN OFFSET ACH|Keeps these three values after automatic white balance. OFF sets them to 0.|ON, OFF|OFF
R GAIN BCH|Red gain for position B.|−1000…+1000|0|Cannot be set while a CCU is connected.
G GAIN BCH|Green gain for position B.|−1000…+1000|0|Cannot be set while a CCU is connected.
B GAIN BCH|Blue gain for position B.|−1000…+1000|0|Cannot be set while a CCU is connected.
GAIN OFFSET BCH|Keeps these three values after automatic white balance. OFF sets them to 0.|ON, OFF|OFF|Cannot be set while a CCU is connected.
## WHITE SHADING|Evens out colour differences in white.
CORRECT|Switches this correction on or off.|oo|ON
${wave()}
## FLARE|Corrects stray light in dark areas.
FLARE|Switches this correction on or off.|oo|ON
@52
${lp([['MASTER','the whole picture'],['R','red'],['G','green'],['B','blue']],([c,w])=>`${c} FLARE|Flare correction for ${w}.|−200…+200|0`)}
## GAMMA/BLACK GAMMA|The contrast curve.
GAMMA|Switches gamma on or off.|oo|ON|${HDRX}
GAMMA MODE SELECT|The kind of gamma curve.|HD, FILMLIKE1, FILMLIKE2, FILMLIKE3, FILM REC, VIDEO REC|HD
MASTER GAMMA|The gamma value.|0.35…0.75|0.45
BLACK STRETCH LEVEL|Where the gamma stretch starts.|0%…30%|0%|Only with FILM REC.
DYNAMIC LEVEL|The dynamic range.|200%, 300%, 400%, 500%|500%|Only with FILM REC.
KNEE POINT|Where bright areas start to be compressed.|30…90|30|Only with VIDEO REC.
KNEE SLOPE|How strongly they are compressed.|150%, 200%, 250%, 300%, 350%, 400%, 450%, 500%, 550%, 600%|150%|Only with VIDEO REC.
BLACK GAMMA|Switches the curve for dark areas on or off.|oo|OFF|Cannot be set while DRS is on.
MASTER BLACK GAMMA|Shape of the curve near black.|−48…+48|0
INITIAL GAMMA|How steep the curve starts.|4.0, 4.5, 5.0|4.5|Fixed to 4.5 unless GAMMA MODE SELECT is HD.
## KNEE|Compresses bright areas.
KNEE|Switches the knee on or off.|oo|ON|${HDRX}
> KNEE MASTER POINT|The level where the knee starts.|80.00%…110.00%(0.25 step)|95.00%
> KNEE MASTER SLOPE|How strongly bright areas are compressed.|00…199|130
## WHITE CLIP|Limits the brightest level.
WHITE CLIP|Switches the limit on or off.|oo|ON|${HDRX}
@53
MASTER WHITE CLIP LEVEL|The highest level.|80%…109%|109%
HI-COLOR|Better colour in very bright areas.|oo|OFF
## DRS|The dynamic range stretcher.
DRS|Adjusts the contrast automatically.|oo|OFF|${HDRX}
EFFECT DEPTH|How strongly bright areas are compressed.|1…5|5
## DETAIL SETTING|Edge sharpening. It only affects the outputs of the CCU.
${det()}
@54
## DOWNCON SETTING|Settings for the down-converted picture, only in UHD mode. They only affect the outputs of the CCU.
- CHROMA
CHROMA LEVEL SWITCH|Switches the colour strength adjustment on or off.|oo|OFF
CHROMA LEVEL|More or less colour.|−100%…+40%|0%
- DETAIL SETTING
${det(1)}
@55
- SKIN TONE DETAIL SETTING
SKIN TONE DETAIL|Switches separate sharpening for skin on or off.|oo|OFF
${skin()}
Q PHASE|Direction of the skin tone area, measured from the Q axis.|0…359|99
## SKIN TONE DETAIL SETTING|Separate sharpening for skin.
SKIN TONE DETAIL|Switches it on or off.|oo|OFF|Cannot be set while DETAIL is off.
${skin(1)}
@57
Q PHASE|Direction of the skin tone area, measured from the Q axis.|0…359|99|${CC}
## LINEAR MATRIX|Mixes the red, green and blue channels.
${PM}
${MX()}
${lp(['R-G','R-B','G-R','G-B','B-R','B-G'],k=>`MATRIX ${k}|The matrix between ${k.split('-').map(c=>({R:'red',G:'green',B:'blue'})[c]).join(' and ')}.|−31…+31|0|Needs LINEAR MATRIX on.`)}
## COLOR CORRECTION|Changes twelve colours one by one.
${PM}
${MX('@58\n')}
${lp([...cn.keys()],cor('SAT','Colour strength',63))}
${lp([0,1,2,3,4],cor('PHASE','Hue',127))}
@59
${lp([5,6,7,8,9,10,11],cor('PHASE','Hue',127))}
## SKIN CORRECTION|Fine colour changes in skin tones only.
SKIN AREA SW|Switches it on or off.|oo|OFF
SKIN AREA TABLE|The table for skin.|A, B|A
SKIN AREA HUE|Hue of the skin.|−127…+127|0
SKIN AREA TONE|Tone of the skin.|−63…+63|0
=dnr59
## SCENE FILE|Stores and recalls a complete look.
=scene60
## ROP CONTROL|How the remote panel behaves.
CONTROL ROTATION MODE|How the dials of the remote panel turn.|MODE1, MODE2|MODE2|The manual does not explain the two modes.
`];
window.PLV_H={lp,cn,cols};
})();

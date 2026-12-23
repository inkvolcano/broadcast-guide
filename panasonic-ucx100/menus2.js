/* Panasonic AK-UCX100 camera menu, part 2 (manual p. 72-106). Same notation as menus1.js. */
(()=>{
const ISO='ISO 400, ISO 500, ISO 640, ISO 800, ISO 1000, ISO 1250, ISO 1600, ISO 2000, ISO 2500, ISO 3200, ISO 4000, ISO 5000, ISO 6400, ISO 8000, ISO 10000, ISO 12800';
const SH='1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000',MEM='A, B, C, A+B, A+C, B+C, A+B+C',CT='2000K…15000K';
const pos=['1/100','1/120','1/125','1/250','1/500','1/1000','1/1500','1/2000'],pp=[74,75,75,76,76,77,77,78];
/* colour temperature screen: used in PAINT and again in V-LOG PAINT */
const temp=v=>`- COLOR TEMP PRESET
COLOR TEMP PRE SWITCH|Uses the colour temperature set below.|oo|OFF
COLOR TEMP|The colour temperature while the switch above is on.|${CT}|3200K
R GAIN|Corrects red.|−400…+400|0
B GAIN|Corrects blue.|−400…+400|0
G AXIS|Corrects green.|−400…+400|0
- COLOR TEMP ACH/BCH
COLOR TEMP ACH|${v?'Colour temperature for channel A while COLOR TEMP PRE SWITCH is on.':'Colour temperature while the WHITE BAL switch is at A.'}|${CT}|3200K
R GAIN ACH|Corrects red for A.|−400…+400|0
B GAIN ACH|Corrects blue for A.|−400…+400|0
G AXIS ACH|Corrects green for A.|−400…+400|0
COLOR TEMP BCH|${v?'Colour temperature for channel B while COLOR TEMP PRE SWITCH is on.':'Colour temperature while the WHITE BAL switch is at B.'}|${CT}|3200K${v?'':'|Not available when the camera is connected to the system.'}
R GAIN BCH|Corrects red for B.|−400…+400|0
B GAIN BCH|Corrects blue for B.|−400…+400|0
G AXIS BCH|Corrects green for B.|−400…+400|0
- COLOR TEMP USER SW${v?'\n@89':''}
COLOR TEMP SW|Switches this group on or off.|oo|OFF
COLOR TEMP|Colour temperature for a USER button that is set to C.TEMP.|${CT}|3200K
R GAIN|Corrects red.|−400…+400|0
B GAIN|Corrects blue.|−400…+400|0
G AXIS|Corrects green.|−400…+400|0`;
const skin=c=>`SKIN TONE DETAIL|Softens or sharpens skin separately from the rest.|oo|OFF|${c?'':'Not available while DETAIL is off.'}
SKIN GET|Reads the skin colour at the cursor.|NO, YES|
MEMORY SELECT|The skin tone table to work on.|A, B, C|A
CURSOR|Shows the box cursor.|oo|OFF
H POSITION|Horizontal position of the cursor.|0%…100%(0.25 step)|50%
V POSITION|Vertical position of the cursor.|0%…100%(0.25 step)|50%${c?'\n@84':''}
ZEBRA|Shows stripes on the skin tones that are affected.|oo|OFF
ZEBRA EFFECT MEMORY|Which tables get the stripes.|${MEM}|A+B+C
SKIN TONE EFFECT MEMORY|Which tables get the skin tone detail.|${MEM}|A+B+C
SKIN TONE CRISP|Adjusts the skin tone detail.|${c?'0…8|8':'−63…+63|+63'}
I CENTER|Centre of the affected colours on the I axis.|0…255|65
I WIDTH|Width of the affected colours on the I axis.|0…255|63
Q WIDTH|Width of the affected colours on the Q axis.|0…255|32
Q PHASE|Turns the affected area relative to the Q axis.|0…359|90`;
const matrixTop=`PRESET MATRIX|A ready-made colour matrix. HD follows Panasonic broadcast gear, NORMAL suits outdoors, STD1, STD2 and EBU match the AK-UC4000, CINEMA1 has high contrast, CINEMA2 is calmer, USER matches the AW-UE150.|HD, NORMAL, STD1, STD2, CINEMA1, CINEMA2, EBU, USER|STD1|Set the gamma to the same kind: HD for HD, STD1, STD2, EBU and USER.
MATRIX|Main switch for the linear matrix and the 12-axis colour correction.|oo|OFF
LINEAR MATRIX|Switches the linear matrix on or off.|oo|OFF
LINEAR TABLE|The table for the linear matrix.|A, B|A
COLOR CORRECT|Switches the 12-axis colour correction on or off.|oo|OFF
COLOR CORRECT TABLE|The table for the colour correction.|A, B|A`;
const NM={R:'red',G:'green',B:'blue',CY:'cyan',MG:'magenta',YE:'yellow',YL:'yellow'};
const pairs=(f,w)=>['R-G','R-B','G-R','G-B','B-R','B-G'].flatMap(q=>['N','P'].map(s=>[q,`${f(q)}_${s}|${w} ${NM[q[0]]} and ${NM[q[2]]}, ${s=='N'?'negative':'positive'} side as the letter ${s} suggests.|−31…+31|0`]));
const sp=(l,at,min,max,sep)=>l.flatMap(c=>['SAT','PHASE'].map(s=>{const a=c.split('_').map(x=>NM[x]),nm=c.replace('YL','YL');
 const w=a.length==1?a[0]:a.length==2?`the colours between ${a[0]} and ${a[1]}`:a[0]==a[1]?`the colours between ${a[0]} and the ${a[0]}-${a[2]} middle`:`the colours between the ${a[0]}-${a[1]} middle and ${a[2]}`;
 return (at[c+s]?'@'+at[c+s]+'\n':'')+`${nm}${sep&&c=='MG'?'_':' '}${s}|${s=='SAT'?'How strong':'The hue of'} ${w}${s=='SAT'?(a.length==1?' is.':' are.'):'.'}|${min}…${max}|0`})).join('\n');
const mp=pairs(q=>`MATRIX (${q})`,'Adjusts the mix of').map(x=>x[1]+'|Only while MATRIX is on.');
const np=pairs(q=>`(${q})`,'Adjusts the mix of').map(x=>x[1]);
const shade=(k,brk)=>['H SAW','H PARA','V SAW','V PARA'].flatMap(a=>['R','G','B'].map(c=>`${brk==a+c?'@105\n':''}${k} ${a} ${c}|${k=='W'?'White':'Black'} shading for ${NM[c]}: ${a[0]=='H'?'left to right':'top to bottom'}, ${a.includes('SAW')?'sawtooth':'parabola'} shape.|−100…+100|0`)).join('\n');
const U='DISP, MARK OFF',FA='FA_INRED, FA_SQ, FA_BAR, FA_MAG, RETURN MIX, FOCUS GUIDE, VF DARK GAIN',AF='FOCUS MODE, AF PRESET, ONE PUSH AF';
const LN=(vtr)=>`A, B, C, PTT, ${U}, LENS EXT, D.EXT, C.TEMP, CENTER, ASSIST, ${FA}, ${vtr?'INH, ':''}${AF}, UB.BANK`,US=`RETURN A, RETURN B, RETURN C, PTT, ${U}, D.EXT, C.TEMP, ASSIST, CALL, ${FA}, ${AF}, UB.BANK`,BU=`RETURN A, RETURN B, RETURN C, PTT, ${U}, LENS EXT, D.EXT, C.TEMP, CENTER, ASSIST, ${FA}, ${AF}`;
const sh=l=>l.map(([p,n,w,d])=>(p?'@'+p+'\n':'')+`${n}|${w}|oo|${d||'OFF'}`).join('\n');
const ext=(n,d,c)=>`EXTENDER${n}|Magnification of lens extender ${n}: NONE, or 0.1 to 9.9.|NONE, 0.1…9.9|${d}${c?`
LENS EXT COMP LEVEL|Iris correction while lens extender ${n} is in.|−100…+100|0`:''}`;

window.UCX_TXT.push(`
@72
# PAINT|The look of the picture.
## AUTO|Automatic iris.
AUTO IRIS|Lets the camera set the iris.|oo|ON|The factory setting is ON when the camera works alone and OFF otherwise.
## GAIN SETTING|What the L, M and H positions of the GAIN switch do.
GAIN/ISO MODE|Shows gain in dB or as an ISO value.|dB, ISO|dB
LOW GAIN|Gain at position L. In ISO mode: ISO 400 to 12800, factory setting ISO 800.|−6dB…18dB|0dB
OFFSET LOW GAIN|Fine adjustment of LOW GAIN.|−2.9dB…+2.9dB|0.0dB
MID GAIN|Gain at position M. In ISO mode: ISO 400 to 12800, factory setting ISO 1600.|−6dB…18dB|9dB
OFFSET MID GAIN|Fine adjustment of MID GAIN.|−2.9dB…+2.9dB|0.0dB
HIGH GAIN|Gain at position H. In ISO mode: ISO 400 to 12800, factory setting ISO 2500.|−6dB…18dB|18dB
OFFSET HIGH GAIN|Fine adjustment of HIGH GAIN.|−2.9dB…+2.9dB|0.0dB
## IRIS|How the automatic iris works.
AUTO IRIS|Lets the camera set the iris.|oo|ON|The factory setting is ON when the camera works alone and OFF otherwise.
WINDOW SELECT|The part of the picture that is measured. You can draw your own area for 5 in a web browser.|1…5|1
@73
IRIS LEVEL|How bright the automatic iris makes the picture. Higher is brighter.|0…100|50
PEAK RATIO|The balance between the brightest point and the average when measuring.|0…100|30
IRIS RANGE|The fine adjustment range of the iris joystick.|NORMAL, (3/4), (2/4), (1/4)|NORMAL
IRIS SPEED|How fast the automatic iris reacts.|1…25|15
IRIS GAIN|Sets the iris reaction on the lens or in the camera. Normally LENS.|LENS, CAM|LENS
## W/B BAL SETTING|Smooth changes of white balance.
SHOCKLESS WB SW|Changes the white balance gradually.|oo|OFF
SHOCKLESS WB SPEED|The speed of that change.|1…5|4
## SHUTTER SPEED|The electronic shutter.
SHUTTER SW|Switches the shutter on or off.|oo|OFF
SHUTTER DISP|Shows the shutter as a time or as an angle.|sec, deg|sec
SHUTTER MODE|STEP uses SHUTTER SPEED. SYNCHRO uses SYNCHRO SCAN, for example against flicker from screens.|STEP, SYNCHRO|STEP
SHUTTER SPEED|The shutter time in STEP mode. These are the choices at 59.94p. Other formats have their own list, and with deg you choose an angle.|${SH}|1/100
@74
SYNCHRO SCAN|The shutter frequency in SYNCHRO mode, at 59.94p from 60.0 Hz to 7200 Hz. The manual does not give the steps.||60.0Hz
SYNCHRO SCAN FINE|Fine adjustment in SYNCHRO mode.|−5…+5|0|Only with SHUTTER DISP at sec.
## SHUTTER SELECT|Eight shutter times that you step through with the SEL position of the SHUTTER switch.
SHUTTER OFF BY ROP|Lets the operation panel use the shutter mode.|ENABLE, DISABLE|DISABLE
${pos.map((d,i)=>`@${pp[i]}\nPOSITION${i+1}|Shutter time ${i+1}. These are the choices at 59.94p with SHUTTER DISP at sec.|${SH}|${d}`).join('\n')}
## SHUTTER POSITION|Which of the eight shutter times take part.
${pos.map((d,i)=>`POSITION${i+1}|Uses or skips shutter time ${i+1}.|oo|ON`).join('\n')}
SHUTTER SELECT BY ROP|The operation panel gets all shutter times, or only the chosen ones.|FULL, SELECT|SELECT
## PEDESTAL|Black level.
MASTER PEDESTAL|The black level of the whole picture.|−200…+200|0
R PEDESTAL|Corrects red in the blacks.|−800…+800|0
G PEDESTAL|Corrects green in the blacks.|−800…+800|0
B PEDESTAL|Corrects blue in the blacks.|−800…+800|0
PEDESTAL OFFSET|ON keeps the three corrections after an automatic black balance. OFF sets them to 0.|oo|OFF
@79
## CHROMA|Colour strength.
CHROMA LEVEL SWITCH|Uses the level below.|oo|OFF
CHROMA LEVEL|How strong the colours are.|−100%…+80%|0%
## COLOR TEMP SETTING|Colour temperature.
${temp(0)}
## COLOR TEMP BLEND|Mixes two colour temperatures, for shooting with an LED wall.
AWB SET(LED WALL)|Runs the automatic white balance for the mix.|NO, YES|
- COLOR TEMP LED WALL
COLOR TEMP|Colour temperature of the LED wall.|${CT}|6500K
@80
G AXIS|Corrects green for the LED wall.|−400…+400|0
COLOR TEMP BLEND|Switches the mix on or off.|oo|OFF
LED WALL RATIO|The share of the LED wall.|0%…100%|50%
ACH(LIGHT) RATIO|The share of the lighting.|0%…100%|50%
- COLOR TEMP ACH(LIGHT)
COLOR TEMP|Colour temperature while the WHITE BAL switch is at A.|${CT}|3200K
G AXIS|Corrects green for the lighting.|−400…+400|0
## RGB GAIN CONTROL SETTING|Gain of red, green and blue.
G GAIN REL CONTROL SW|Controls green relative to the others.|oo|OFF
- RGB GAIN PRESET
R GAIN|Preset gain of red.|−1000…+1000|0
G GAIN|Preset gain of green.|−1000…+1000|0
B GAIN|Preset gain of blue.|−1000…+1000|0
- RGB GAIN ACH/BCH
R GAIN ACH|Gain of red for A.|−1000…+1000|0
G GAIN ACH|Gain of green for A.|−1000…+1000|0
B GAIN ACH|Gain of blue for A.|−1000…+1000|0
GAIN OFFSET ACH|ON keeps these gains after an automatic white balance. OFF sets them to 0.|oo|OFF
R GAIN BCH|Gain of red for B.|−1000…+1000|0|Not available with a CCU.
G GAIN BCH|Gain of green for B.|−1000…+1000|0|Not available with a CCU.
B GAIN BCH|Gain of blue for B.|−1000…+1000|0|Not available with a CCU.
GAIN OFFSET BCH|ON keeps these gains after an automatic white balance. OFF sets them to 0.|oo|OFF|Not available with a CCU.
## FLARE|Corrects stray light in the lens.
FLARE|Switches the correction on or off.|oo|ON
MASTER FLARE|Correction for all colours.|−200…+200|0
R FLARE|Correction for red.|−200…+200|0
G FLARE|Correction for green.|−200…+200|0
@81
B FLARE|Correction for blue.|−200…+200|0
## GAMMA/BLACK GAMMA|The tone curve.
GAMMA|Switches gamma on or off.|oo|ON|Not available in HDR.
GAMMA MODE SELECT|The kind of curve: standard broadcast, emphasis on faces, high contrast or calm.|HD, NORMAL, CINEMA1, CINEMA2|HD
MASTER GAMMA|The strength of the curve.|0.15…0.75|0.45
OFFSET GAMMA|Fine adjustment of the curve.|−10…+10|0
R GAMMA|Corrects red against the master gamma.|−75…+75|0
B GAMMA|Corrects blue against the master gamma.|−75…+75|0
BLACK GAMMA|Uses a separate curve near black.|oo|OFF|Not available with V-LOG or HDR on.
MASTER BLACK GAMMA|The curve near black.|−48…+48|0
R BLACK GAMMA|Corrects red near black.|−20…+20|0
B BLACK GAMMA|Corrects blue near black.|−20…+20|0
BLACK GAMMA RANGE|How far up black gamma reaches: 1 is about 20%, 2 about 30% and 3 about 40%.|1, 2, 3|3
INITIAL GAMMA|The slope at the start of the curve.|4.0, 4.5, 5.0|4.5|Only with GAMMA MODE SELECT at HD.
## KNEE|Compresses the bright parts.
KNEE|Switches the knee on or off.|oo|ON|Not available in HDR. DRS switches it off.
KNEE MASTER POINT|The level where the compression starts.|80.00%…110.00%(0.25 step)|95.00%
KNEE R POINT|Moves that point for red.|−25.00%…25.00%(0.25 step)|0.00%
KNEE B POINT|Moves that point for blue.|−25.00%…25.00%(0.25 step)|0.00%
KNEE MASTER SLOPE|The slope of the compression.|0…199|130
KNEE R SLOPE|Changes the slope for red.|−99…+99|0
KNEE B SLOPE|Changes the slope for blue.|−99…+99|0
## WHITE CLIP|The highest white level.
WHITE CLIP|Switches the limit on or off.|oo|ON|Not available in HDR.
@82
MASTER WHITE CLIP LEVEL|The highest level.|80%…109%|109%
R WHITE CLIP LEVEL|Changes the limit for red.|−15%…+15%|0%
B WHITE CLIP LEVEL|Changes the limit for blue.|−15%…+15%|0%
HI-COLOR|Better colour in very bright parts.|oo|OFF|DRS switches it off.
HI-COLOR LEVEL|How strong HI-COLOR is.|1…32|32
## DRS|Dynamic range stretcher.
DRS|Adjusts the contrast by itself.|oo|OFF|Not with V-LOG, and not in high-speed formats other than 100 and 120 fps.
EFFECT DEPTH|How strongly the bright parts are compressed.|1…5|5
## DETAIL SETTING|Sharpness.
DETAIL|Switches all sharpness functions on or off.|oo|ON
MASTER DETAIL|The overall sharpness.|−31…+31|0
PEAK FREQUENCY|How fine the sharpened horizontal detail is.|1…8|6
CRISP|Removes noise from the sharpness signal.|0…63|0
DETAIL GAIN(+)|The strength of the bright edges.|−31…+31|0
DETAIL GAIN(−)|The strength of the dark edges.|−31…+31|0
DETAIL CLIP(+)|Limits glare from too much sharpness.|0…63|0
DETAIL CLIP(−)|Limits the dark side of the edges.|0…63|0
KNEE APERTURE LEVEL|Sharpness in the area of the knee.|0…39|0
DETAIL KNEE|Adjusts the detail components of the knee.|0…15|0
LEVEL DEPENDENT SW|Takes sharpness out of dark parts.|oo|OFF
LEVEL DEPENDENT|How much is taken out.|0…15|8
DARK DETAIL SW|Adds sharpness in dark parts.|oo|OFF
DARK DETAIL|How much is added.|0…7|3
@83
## DOWNCON SETTING|The look of the HD picture made from the UHD picture. Not available in HD mode.
- CHROMA
CHROMA LEVEL SW|Uses the level below.|oo|OFF
CHROMA LEVEL|How strong the colours are.|−100%…+80%|0%
- DETAIL SETTING
DETAIL|Switches all sharpness functions on or off.|oo|ON
MASTER DETAIL|The overall sharpness.|−31…+31|0
H DETAIL LEVEL|Horizontal sharpness.|0…63|15
V DETAIL LEVEL|Vertical sharpness.|0…63|15
PEAK FREQUENCY|The frequency of the horizontal sharpness.|12.4MHz, 12.5MHz, 12.7MHz, 12.9MHz, 13.0MHz, 13.3MHz, 13.6MHz, 13.9MHz, 14.2MHz, 14.6MHz, 15.0MHz, 15.5MHz, 16.1MHz, 16.7MHz, 17.3MHz, 18.3MHz, 18.6MHz, 18.8MHz, 19.0MHz, 19.2MHz, 19.5MHz, 19.9MHz, 20.3MHz, 20.9MHz, 21.5MHz, 22.4MHz, 23.6MHz, 25.4MHz, 28.6MHz, 37.1MHz|15.0MHz
V DETAIL FREQUENCY|The frequency of the vertical sharpness.|0…31|10
CRISP|Removes noise from the sharpness signal.|0…63|10
DETAIL CLIP(+)|Limits glare from too much sharpness.|0…63|0
DETAIL CLIP(−)|Limits the dark side of the edges.|0…63|0
KNEE APERTURE LEVEL|Sharpness in the area of the knee.|0…39|0
DETAIL KNEE|Adjusts the detail components of the knee.|0…15|0
LEVEL DEPENDENT SW|Takes sharpness out of dark parts.|oo|OFF
LEVEL DEPENDENT|How much is taken out.|0…15|8
DARK DETAIL SWITCH|Adds sharpness in dark parts.|oo|OFF
DARK DETAIL|How much is added.|0…7|2
- SKIN TONE DETAIL SETTING
${skin(1)}
## SKIN TONE DETAIL SETTING|Sharpness of skin.
${skin(0)}
@85
## LINEAR MATRIX|Mixing of the colours.
${matrixTop}
${mp.slice(0,10).join('\n')}
@86
${mp.slice(10).join('\n')}
## COLOR CORRECTION|Correction of twelve separate colours.
${matrixTop}
${sp(['G','G_CY','CY','CY_B','B','B_MG','MG','MG_R','R','R_YE','YE','YE_G'],{B_MGPHASE:87},'−127','+126',1)}
## TARGET COLOR CORRECTION|Correction of a colour that you point at.
TARGET COLOR CORRECTION|Switches this correction on or off.|oo|OFF
COLOR GET|Reads the colour at the cursor.|NO, YES|NO
MEMORY SELECT|The table to work on.|A, B, C|A
CURSOR|Shows the box cursor.|oo|OFF
H POSITION|Horizontal position of the cursor.|0%…100%(0.25 step)|50%
V POSITION|Vertical position of the cursor.|0%…100%(0.25 step)|50%
CORRECTION EFFECT MEM|Which tables are used.|${MEM}|A+B+C
SAT|How strong the colour is.|−127…+127|0
PHASE|The hue of the colour.|−127…+127|0
LUMINANCE|The brightness of the colour.|−127…+127|0
ZEBRA|Shows the zebra pattern for this correction.|oo|OFF
@88
ZEBRA EFFECT MEMORY|Which tables get the zebra pattern.|${MEM}|A+B+C
## CHROMA SUPPRESSION|Holds back very strong colours.
CHROMA SUPPRESSION SW|Switches it on or off.|oo|OFF
LEVEL|How strongly colours are held back.|LOW, MID, HIGH|MID
SAT THRESHOLD|From which colour strength it works. VAR uses the line below.|30, 50, 100, VAR|50
SAT THRESH VAR|The same limit in finer steps.|0…100(2 step)|50|Only with SAT THRESHOLD at VAR.
## DNR|Noise reduction.
DNR|Switches noise reduction on or off.|oo|ON
DNR LEVEL|How strong it is.|1…5|3
## ROP CONTROL|The dials of the operation panel.
CONTROL ROTATION MODE|How the dials of the operation panel react to turning. The manual does not explain the two modes.|MODE1, MODE2|MODE2
## V-LOG PAINT|The few picture settings for V-LOG. Only with V-LOG on and V-LOG PAINT SW off.
${temp(1)}
- DNR
DNR|Switches noise reduction on or off.|oo|ON
DNR LEVEL|How strong it is.|1…5|3
## HDR PAINT|Picture settings for HDR. Only with HDR on.
HLG MODE|A fixed HLG curve, or one that you can adjust.|FIX, VAR|FIX
SDR CONVERT MODE|How the SDR picture is made. FIX uses a gain of −10 dB.|FIX, VAR|FIX
- GAMMA/BLACK GAMMA
BLACK GAMMA|Uses a separate curve near black.|oo|OFF|Only with HLG MODE at VAR.
MASTER BLACK GAMMA|The curve near black.|−32…+32|0|Only with HLG MODE at VAR.
R BLACK GAMMA|Corrects red near black.|−32…+32|0|Only with HLG MODE at VAR.
B BLACK GAMMA|Corrects blue near black.|−32…+32|0|Only with HLG MODE at VAR.
- KNEE
KNEE|Compresses the bright parts.|oo|ON|Only with HLG MODE at VAR.
KNEE POINT|The level where the compression starts.|60.00…100.00(0.25 step)|100.00|Only with HLG MODE at VAR.
KNEE SLOPE|The slope of the compression.|0…199|0|Only with HLG MODE at VAR.
- SDR CONVERT
GAIN|The gain of the SDR picture.|−12dB, −11dB, −10dB, −9dB, −8dB, −7dB, −6dB, −5dB, 0dB|−6dB|Only with SDR CONVERT MODE at VAR.
POINT|The level where the SDR compression starts.|0…100|100|Only with SDR CONVERT MODE at VAR.
SLOPE|The slope of the SDR compression.|0…127|0|Only with SDR CONVERT MODE at VAR.
BLACK OFFSET|The black level of the SDR picture.|−100…+100|0|Only with SDR CONVERT MODE at VAR.
## HD SDR PAINT(CCU)|Colours of the HD SDR picture.
- COLOR ADJUSTMENT
COLOR ADJUSTMENT SW|Switches this group on or off.|oo|OFF
${sp(['R','R_R_MG','R_MG','R_MG_MG','MG','MG_MG_B','MG_B','MG_B_B','B','B_B_CY','B_CY','B_CY_CY','CY','CY_CY_G','CY_G','CY_G_G','G','G_G_YL','G_YL','G_YL_YL','YL','YL_YL_R','YL_R','YL_R_R'],{RPHASE:90,CYPHASE:91},'−127','+127')}
- NON-LINEAR MATRIX
NON-LINEAR MATRIX SW|Switches this matrix on or off.|oo|OFF
@92
${np.join('\n')}
## PAINT SWITCH|All on/off switches of PAINT in one place.
${sh([[0,'FLARE','Flare correction.','ON'],[0,'GAMMA','Gamma.','ON'],[0,'BLACK GAMMA','Black gamma.'],[0,'KNEE','Knee.','ON'],[0,'WHITE CLIP','White clip.','ON'],[0,'DRS','Dynamic range stretcher.'],[0,'DETAIL','Sharpness.','ON'],[0,'SKIN TONE DETAIL','Skin tone detail.'],[0,'MATRIX','Linear matrix and 12-axis colour correction together.'],[0,'LINEAR MATRIX','Linear matrix.'],[0,'COLOR CORRECT','12-axis colour correction.']])}
@93
# FOCUS SETTING|Focus, by hand or automatic.
FOCUS MODE|Focuses by hand or automatically.|MANUAL, AUTO|MANUAL|AUTO needs a lens that supports it. Fixed to MANUAL with a PF lens, the digital extender or a high-speed format.
FOCUS DEMAND MODE|How a focus demand works. DIRECT follows its position, SEAMLESS follows its movement, INTERLOCK waits until the positions match.|DIRECT, SEAMLESS, INTERLOCK|DIRECT|Some focus demands only work with DIRECT.
AF AREA MARKER|Shows the autofocus area.|OFF, VF ONLY, VF+CCU/ST2110|OFF|Fixed to OFF with autofocus on a PF lens, the digital extender or a high-speed format.
FRAME COLOR|Colour of that marker.|WHITE, RED, GREEN, BLUE|WHITE
FRAME WIDTH|Thickness of that marker.|NORMAL, BOLD|NORMAL
AF PRESET SELECT|The memory with autofocus settings to use.|PRESET1, PRESET2, PRESET3, PRESET4, PRESET5|PRESET1|Only presets that are enabled below can be chosen.
AF SPEED|How fast the autofocus moves.|1…10|8
AF AREA SIZE|Size of the autofocus area.|SMALL, MID, LARGE|SMALL
AF AREA POSITION|Place of the autofocus area: U is up, B is bottom.|U.LEFT, U.CENTER, U.RIGHT, LEFT, CENTER, RIGHT, B.LEFT, B.CENTER, B.RIGHT|CENTER|Fixed to CENTER unless the size is SMALL.
AF PRESET1|Makes preset 1 available.|DISABLE, ENABLE|ENABLE
AF PRESET2|Makes preset 2 available.|DISABLE, ENABLE|ENABLE
@94
AF PRESET3|Makes preset 3 available.|DISABLE, ENABLE|DISABLE
AF PRESET4|Makes preset 4 available.|DISABLE, ENABLE|DISABLE
AF PRESET5|Makes preset 5 available.|DISABLE, ENABLE|DISABLE
# LENS|Extender and iris correction.
DIGITAL EXTENDER|Enlarges the picture in the camera.|OFF, x1.4, x2.0|OFF
- IRIS
LENS EXT COMP SW|Corrects the automatic iris while a lens extender is in.|oo|OFF
${ext(1,'2.0',1)}
${ext(2,'NONE',1)}
${ext(3,'NONE',1)}
${ext(4,'NONE',1)}
@95
# SUB DISPLAY|What the viewfinder shows.
## FOCUS ASSIST|Help with focusing.
FOCUS ASSIST SW|Switches focus assist on or off.|oo|OFF
FOCUS ASSIST MODE|Ends focus assist with the switch, or by itself after a time.|SW, INSTANT|SW
CANCEL TIME|How long focus assist stays on with INSTANT.|1sec, 3sec, 5sec, 10sec, 20sec|5sec
IN RED SW|Colours the sharp edges.|oo|OFF
IN RED COLOR|The colour for it.|RED, GREEN, BLUE, WHITE|RED
SQUARE SW|Shows SQUARE, one of the kinds of focus assist.|oo|OFF
SQUARE COLOR|The colour for it.|RED, GREEN|GREEN
BAR SW|Shows a focus bar.|oo|OFF
BAR MODE|A normal or a thick bar.|NORMAL, THICK|NORMAL
BAR COLOR|Colour of the thick bar.|WHITE, RED, BLUE, GREEN|WHITE
BAR POSITION|Place of the thick bar.|UPPER, UNDER, RIGHT, LEFT|UNDER
MAG SW|Magnifies the picture.|oo|OFF
## EXPOSURE ASSIST|Zebra stripes on bright parts.
ZEBRA|Switches the zebra on or off.|oo|OFF
ZEBRA1 LEVEL|Level of zebra 1.|0%…109%|80%
ZEBRA2 LEVEL|Level of zebra 2.|0%…109%|100%
ZEBRA PATTERN|Which zebra is shown.|1, 1+2, SPOT|1
## MARKER|Lines in the viewfinder.
MARKER LEVEL|How bright the lines and texts are.|50%…100%|100%
CENTER MARK|Shows the centre marker.|oo|OFF
CENTER MARK SELECT|The size of the centre marker.|1…8|1
LINE WIDTH|The thickness of the centre marker.|1…3|2
SAFETY MARK1 SWITCH|Shows safety marker 1.|oo|OFF
SAFETY MARK1|Its aspect ratio.|16:9, 15:9, 14:9, 13:9, 4:3|16:9
SAFETY AREA1|Its size.|80%…100%|80%
SAFETY MARK2 SWITCH|Shows safety marker 2.|oo|OFF
@96
SAFETY MARK2|Its aspect ratio.|16:9, 15:9, 14:9, 13:9, 4:3|16:9
SAFETY AREA2|Its size.|80%…100%|80%
FRAME LEVEL SWITCH|Changes the picture level outside the frame marker.|oo|OFF
FRAME LEVEL|That level.|0…31|31
FRAME MARK SWITCH|Shows the frame marker.|oo|OFF
FRAME SIG|Its aspect ratio.|4:3, 13:9, 14:9, 15:9, 16:9, CINEMA, VISTA|4:3
EFFECTIVE AREA MARK|Shows the edge of the effective picture area.|oo|OFF
PF LENS AREA MARK|Shows the autofocus area of a PF lens.|OFF, AUTO|OFF
USER BOX|Shows your own boxes.|oo|OFF
BANK|A set of four boxes that are shown together.|1, 2, 3, 4, 5|1
MEMORY SELECT|The box to edit.|1, 2, 3, 4|1
H POSITION|Horizontal position of the box.|−50…50|0
H OFFSET|Fine horizontal position.|−10…10|0
V POSITION|Vertical position of the box.|−50…50|0
V OFFSET|Fine vertical position.|−10…10|0
WIDTH|Width of the box.|0…100|50
HEIGHT|Height of the box.|0…100|50
BOX/CROSS|A box or a cross.|BOX, CROSS|BOX|Box 4 is always a BOX.
EFFECT MEMORY1|Shows box 1.|oo|OFF
EFFECT MEMORY2|Shows box 2.|oo|OFF
EFFECT MEMORY3|Shows box 3.|oo|OFF
EFFECT MEMORY4|Shows box 4.|oo|OFF
## VIEW FINDER DETAIL|Sharpness in the viewfinder.
VIEW FINDER DETAIL|How sharp the viewfinder picture is.|0…23|7
ZOOM LINK|Lets the sharpness follow the zoom.|oo|OFF
@97
ZOOM LINK LEVEL|How strongly it follows.|1…5|3
- RETURN SIGNAL
DTL PEAK FREQUENCY|Fineness of the sharpness of the return picture.|LOW, MID, HIGH|LOW
DTL OFFSET GAIN|Strength of the sharpness of the return picture.|0…5|0
CRISP|Noise removal in the sharpness of the return picture.|0…63|0
## VIEW FINDER DARK GAIN|Makes dark parts easier to see in the viewfinder.
DARK GAIN LEVEL|How strongly dark parts are lifted.|1…3|2
## STATUS INDICATOR|Which information the viewfinder shows.
${sh([[0,'F NUMBER','The iris value. Needs a lens that sends its position.'],[0,'ZOOM','The zoom position. Needs a lens that sends its position.'],[0,'FOCUS','The focus position. Needs a lens that sends its position.'],[0,'FOCUS CONDITION','The focus information.'],[0,'FOCUS OFFSET','The focus offset.'],[0,'EXTENDER','The lens extender.'],[0,'FILTER','The filter positions.'],[0,'MASTER GAIN','The gain.'],[0,'OFFSET GAIN','The gain offset.'],[0,'VF DARK GAIN','The dark gain of the viewfinder.'],[0,'SHUTTER','The electronic shutter.'],[0,'AUDIO LEVEL','The sound level meter.'],[0,'DIGITAL EXTENDER','The digital extender.'],[0,'WHITE CHANNEL','The white balance memory.'],[0,'DRS','The dynamic range stretcher.'],[0,'CAC','The correction of colour fringes.'],[0,'FVC','The correction of F drop and dark corners.'],[98,'OPT LEVEL','The strength of the optical signal.'],[0,'RETURN SELECT','The name of the return picture.'],[0,'STATUS','Gain, shutter, synchro scan, dark gain and the user box bank.'],[0,'STATUS(AUTO)','Messages when an automatic white or black balance starts or stops.'],[0,'VOLTAGE','The power supply.'],[0,'FORMAT','The system frequency and resolution.'],[0,'SENSOR RATE','The frame rate of the sensor.'],[0,'FAN OFF','A message while the fan is off.'],[0,'COLOR TEMP','The colour temperature.'],[0,'SHOOTING MODE','The sensitivity mode.'],[0,'MAG','A message while the picture is magnified.','ON'],[0,'MENU DISP WARNING','The menu warning.','ON'],[0,'F DROP ADJUST','The F drop.'],[0,'HDR','That HDR is on.'],[0,'V-LOG','That V-LOG is on.'],[0,'TALLY CHAR','The tally as text.'],[0,'TALK SW','That your intercom microphone is on.']])}
FOCUS DISP|The unit of the focus value.|FEET, METER, NUMBER|NUMBER
## MODE CHECK IND|Which screens the CHK position of DISP/MODE CHK shows.
${sh([[0,'AUDIO','The audio screen.','ON'],[0,'USER SW STATUS','The functions of the USER buttons.','ON'],[0,'!LED','The settings of the warning lamp.','ON'],[0,'SDI OUT','The SDI outputs.','ON'],[0,'CAC','The correction of colour fringes.','ON'],[0,'FVC','The correction of F drop and dark corners.','ON']])}
@99
## !LED|When the ! lamp in the viewfinder lights.
!LED MODE|Uses the lamp normally, or as a yellow tally.|NORMAL, YELLOW TALLY|NORMAL
${sh([[0,'GAMMA OFF','Lights while gamma is off.'],[0,'SHUTTER','Lights while the electronic shutter is on.'],[0,'EXTENDER','Lights while the lens extender is in.'],[0,'FAN OFF','Lights while the fan is off.'],[0,'MASTER GAIN','Lights while the gain is not 0 dB.'],[0,'BLACK GAMMA','Lights while black gamma is on.']])}
## RETURN MIX|Lays the return picture over the camera picture.
RETURN MIX SW|Switches the mix on or off.|oo|OFF
MIX RATIO|The balance between the two pictures.|1…99|50
# TRACKING DATA OUTPUT|Data for virtual studios.
IP|Sends tracking data such as zoom over the network, in step with genlock.|oo|OFF
CAMERA ID|The camera number in that data, from 0x00 to 0xFF.||0xFF
# SWITCH ASSIGN|What the free buttons do.
## USER SWITCH|One function for each button.
GRIP RET|The RET button on the handle.|A, B, C, PTT, ${AF}|A
GRIP PTT|The PTT button on the handle.|PTT, A, B, C, ${AF}|PTT
LENS VTR|The VTR button of a portable lens.|${LN(1)}|B
LENS RET1|The RET1 button of a standard lens.|${LN()}|A
LENS RET2|The RET2 button of a standard lens.|${LN()}|B
@100
LENS RET3|The RET3 button of a standard lens.|${LN()}|C
${['A','B','B'].map((d,i)=>`EXTERNAL RET${i+1}|External return switch ${i+1}, on RET CTRL.|A, B, C, D.EXT, ${AF}|${d}`).join('\n')}
${['RETURN A','PTT','PTT','PTT','PTT','PTT'].map((d,i)=>`USER SWITCH${i+1}|The USER ${i+1} button.|${US}|${d}|ONE PUSH AF focuses once.`).join('\n')}
${['LENS EXT','CENTER','PTT'].map((d,i)=>`USER B/U SWITCH${i+1}|User switch ${i+1} on the Build-up Unit.|${BU}|${d}`).join('\n')}
## W/B BAL SETTING|The AUTO W/B BAL switch.
W/B BAL SW|When the switch works: only without a system, or always.|NORMAL, ALWAYS|NORMAL
ABB SW MODE|What the ABB position does. The manual lists the choices without further detail.|NORMAL, PTT|NORMAL
@101
# FILES|Saves and loads settings.
## SCENE FILE|Scene files in the camera.
MODE|Loads or stores a file.|LOAD, STORE|LOAD
FILE NO.|The file number. OFF is only there when loading.|OFF, 1, 2, 3, 4, 5, 6, 7, 8|OFF
FILE NAME|The name, up to 15 characters.||SCENE1
LIST|Shows the names, three at a time.
EXECUTE|Carries it out.|NO, YES|
## USER FILE|User files in the camera.
MODE|Loads or stores a file.|LOAD, STORE|LOAD
FILE NO.|The file number.|1, 2, 3|1
FILE NAME|The name, up to 15 characters.||USER1
LIST|Shows the names, three at a time.
EXECUTE|Carries it out.|NO, YES|
## REFFERENCE FILE|Reference files in the camera. The menu name is spelled like this in the manual.
MODE|Loads or stores a file.|LOAD, STORE|LOAD
FILE NO.|The file number.|1, 2, 3|1
FILE NAME|The name, up to 15 characters.||REFERENCE
LIST|Shows the names, three at a time.
EXECUTE|Carries it out.|NO, YES|
## USB MEDIA|Files on a USB memory device.
- MEDIA SELECT
MEDIA NO|The number of the connected device. The manual lists 1 to 5 and more.||1
VOL LABEL|Shows the name of the device.
PRODUCT|Shows the product information of the device.
RELOAD|Reads the list of devices again.|NO, YES|
-
MODE|Formats the device, or loads or stores a file.|FORMAT, LOAD, STORE|LOAD
FILE SEL|The kind of file.|ALL, ALL SCENE, ALL USER, ALL LENS, SCENE, USER, LENS, OPERATION, NETWORK, EVENT/ERROR|SCENE
INTERNAL FILE NO|The file number in the camera. The choices depend on the kind of file: scene files 1 to 8, user files 1 to 3, lens files 1 to 32.||1
@102
FILE NAME|When loading: the names in the camera. When storing: the name for the new file, up to 15 characters.
USB MEM FILE NO|The file number on the device.|1…32|
LIST|Shows the names on the device, newest first, three at a time.
EXECUTE|Carries it out.|NO, YES|
## ACCOUNT SETTING|User accounts.
- ROP: LOAD
EXECUTE|Loads the accounts from the external memory.|NO, YES|
NO.(1)|Shows an account name on the external memory.
NO.(2)|Shows an account name on the external memory.
NO.(3)|Shows an account name on the external memory.
- ROP: DELETE
EXECUTE|Deletes the chosen accounts from the camera.|YES, NO||Choose YES and then press the USER 4 button.
DELETE NO.(1)|The first account to delete.|NONE, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12|NONE
USER NAME|Shows the name of that account.
DELETE NO.(2)|The second account to delete.|NONE, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12|NONE
USER NAME|Shows the name of that account.
DELETE NO.(3)|The third account to delete.|NONE, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12|NONE
USER NAME|Shows the name of that account.
LIST|Shows the accounts in the camera when you press SELECT.
- HTTP: USER AUTH. DELETE
EXECUTE|Deletes the web accounts from the camera.|YES, NO||Choose YES and then press the USER 4 button.
- HTTP: HOST AUTH. DELETE
EXECUTE|Deletes the host information from the camera.|YES, NO||Choose YES and then press the USER 4 button.
# MAINTENANCE|Lens files, clock, updates and care.
## CAC ADJUST|Colour fringes.
CAC CONTROL|Corrects colour fringes from the lens.|oo|ON
## LENS FILE ADJUST|Correction values for each lens.
LENS FILE SW|Uses the lens file.|oo|OFF
LENS FILE MODE|Loads, stores or cancels.|LOAD, STORE, CANCEL|LOAD
FILE NO.|The file number.|1…32|1
FILE NAME|The name, up to 15 characters.||LENS FILE 1
EXECUTE|Carries it out.|NO, YES|
@103
FLARE R|Red flare in this file.|−100…+100|0
FLARE G|Green flare in this file.|−100…+100|0
FLARE B|Blue flare in this file.|−100…+100|0
GAIN R|Red gain in this file.|−100…+100|0
GAIN B|Blue gain in this file.|−100…+100|0
${shade('W')}
${ext(1,'2.0')}
${ext(2,'NONE')}
${ext(3,'NONE')}
${ext(4,'NONE')}
## F DROP ADJUST|Darkening when zooming in.
F DROP RANGE|The value from which the camera sees the lens as darkening.|1…40|10
## FVC ADJUST|Dark corners.
FVC CONTROL|Corrects F drop and dark corners.|oo|OFF
## FAN SETTING|The fan.
FAN|Normal or stronger cooling.|NORMAL, POWERFUL|NORMAL
@104
## B/U LIGHT ADJUST|Lamps of the Build-up Unit.
BOX SW(PUSH SW)|Brightness of the box switches.|1…10|5
LED(POWER)|Brightness of the POWER lamp.|1…10|5
LED(ND/CC)|Brightness of the ND/CC lamp.|1…10|5
CAM NO.(REAR)|Brightness of the camera number at the back.|1…10|5
CAM NO.(FRONT)|Brightness of the camera number at the front.|1…10|5
## DATE/TIME|The clock. It is not set when the camera is new.
PRESENT|Shows the date and time.
DATE YY|The year.|00…99|24
DATE MM|The month.|01…12|01
DATE DD|The day.|01…31|01
TIME HH|The hour.|00…23|00
TIME MM|The minute.|00…59|00
TIME SS|The second.|00…59|00
SET EXECUTE|Saves the date and time.|NO, YES|
RESET|Resets these settings.|NO, YES|
## INITIALIZE|Back to the factory settings.
MENU INITIALIZE|Resets the whole menu.|NO, YES|
ALL DATA INITIALIZE|Resets the menu, scene files and user files.|NO, YES|
READ FACTORY ALL DATA|Resets the menu, scene files, user files and the factory adjustments.|NO, YES|
## .
UPDATE|Installs new software from a USB memory device. The back tally flashes while it runs.|NO, YES||Connect the device directly, not through a hub or card adaptor. It must be exFAT or FAT32.
## VERSION|Software version.
SYSTEM VERSION|Shows the version.
## HOUR METER|Running hours.
OPERATION|Shows how long the camera has run.
FAN|Shows how long the fan has run.
## ERROR STATUS|Errors.
FAN|Shows the state of the fan.
TEMPERATURE|Shows HIGH TEMPERATURE or SENSOR ERROR when something is wrong.
## WHITE SHADING|Evens out colour differences in white.
CORRECT|Switches this correction on or off.|oo|ON
${shade('W','H SAWB')}
## BLACK SHADING|Evens out colour differences in black.
CORRECT|Switches this correction on or off.|oo|ON
${shade('B')}
## .
T-BAR CONNECT|Set this to ON when a T-bar unit is connected.|oo|OFF
@106
B/U LENS|The kind of lens on the Build-up Unit.|PORTABLE, BOX|BOX
LENS I/F|The connection to the lens.|ANALOG, SERIAL|SERIAL
DC OUT MODE|Where power for other devices goes: both DC OUT connectors and USB (up to 7.5 W), or USB alone (up to 27 W).|DCOUT/USB, USB PD|DCOUT/USB|USB PD needs the POWER switch at CCU.
LOCAL/REMOTE MODE|When the switches on the camera are locked by remote control. AUTO: only while an operation panel is connected. REMOTE HOLD: from the first connection until the power goes off. FORCED REMOTE: always.|AUTO, REMOTE HOLD, FORCED REMOTE|REMOTE HOLD|With a CCU, or with Web Ctrl on, the camera is always in remote.
`);
/* ---- turn the text into menus: [{n,what,p,scr:[{n,what,p,items:[…]}]}]; a screen named "." holds lines that stand in the menu itself ---- */
const M=[];let p=49,m,s;
for(const raw of window.UCX_TXT.join('\n').split('\n')){const l=raw.trim();if(!l)continue;
 if(l[0]=='@'){p=+l.slice(1);continue}
 if(l.startsWith('# ')){const [n,w]=l.slice(2).split('|');M.push(m={n,what:w,p,scr:[]});s=null;continue}
 if(l.startsWith('## ')){const [n,w]=l.slice(3).split('|');m.scr.push(s={n:n=='.'?'':n,what:w||'',p,items:[]});continue}
 if(!s)m.scr.push(s={n:'',what:'',p,items:[]});
 if(l=='-'||l.startsWith('- ')){s.items.push({h:l.slice(2)});continue}
 if(l=='save'){s.items.push({n:'SET EXECUTE',what:'Saves the settings of this group. Nothing changes until you do this.',opts:'NO, YES',def:'',warn:'',p});continue}
 let [n,what,o,d,warn]=l.split('|');o=o=='oo'?'OFF, ON':o=='no'?'ON, OFF':o=='=side'?'OFF, −36dB…0dB(3 step)':o;s.items.push({n,what,opts:o||'',def:d||'',warn:warn||'',p})}
window.UCX_MENUS=M;
})();

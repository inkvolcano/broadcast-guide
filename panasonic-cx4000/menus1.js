/* Panasonic AJ-CX4000 menu, part 1 (manual p. 62-97). Names, options and factory settings follow the operating instructions DVQP2127TA; explanations are in our own words.
   One line per setting:  NAME | what it does | options | factory setting | note.   # = menu, ## = group inside it ("## ." = back to lines in the menu itself), - = a level deeper, "- ." = back up, @ = manual page.
   "oo" = ON, OFF.  "yn" = YES, NO.  Factory settings of the SCENE FILE menu: p. 113-115. */
(()=>{
const lp=(a,f)=>a.map(f).join('\n'),n4=[1,2,3,4];
const NOV='Cannot be set while COLOR SETTING in the SYSTEM menu is V-Log.',FIXV='Stays OFF while COLOR SETTING in the SYSTEM menu is V-Log.',ISO='Cannot be set while GAIN/ISO MODE in the SCENE FILE menu is ISO.',NON='Cannot be set while COLOR SETTING in the SYSTEM menu is NORMAL.',NOINT='Cannot be set while REC MODE is INTERVAL.';
const show=(n,w,x='')=>`${n}|Shows or hides ${w}.|oo|ON${x&&'|'+x}`;
const UF='INHIBIT, DRS, FBC, S.GAIN, ATW, ATW LOCK, Y GET, D.ZOOM, DS.GAIN, S.IRIS, I.OVR, S.BLK, B.GAMMA, FOCUS ASSIST, C.TEMP, ADAPTIVE MATRIX, PRE REC, REC CHECK, DEL LAST CLIP, SLOT SEL, REC SW, WFM, LCD/VF HDR, LCD/VF DETAIL, VF COLOR, INDICATOR SW, LOAD SETUP FILE, LCD BACKLIGHT, CARD READER MODE, STREAMING START, LCD/VF V-Log, SHOT MARK';
const ISOS='ISO 400, 500, 640, 800, 1000, 1250, 1600, 2000, 2500, 3200, 4000, 5000, 6400, 8000, 10000 and 12800';
const CC=[['R','red'],['R‑R‑Mg','the step between red and red-magenta'],['R‑Mg','the range between red and magenta'],['Mg','magenta'],['Mg‑B','the range between magenta and blue'],['B','blue'],['B‑Cy','the range between blue and cyan'],['Cy','cyan'],['Cy‑G','the range between cyan and green'],['G','green'],['G‑Yl','the range between green and yellow'],['G‑Yl‑Yl','the step between green-yellow and yellow'],['Yl','yellow'],['Yl‑Yl‑R','the step between yellow and yellow-red'],['Yl‑R','the range between yellow and red'],['Yl‑R‑R','the step between yellow-red and red']];
const SH='OFF, 1/60, 1/120, 1/250, 1/500, 1/1000, 1/2000, HALF';
const pos=(i,d,x='')=>`POSITION${i}|Shutter speed number ${i} that the SHUTTER switch can choose.|${SH}|${d}|At 59.94Hz the list has 1/100 in place of 1/60.${x}`;
const WS=lp(['R','G','B'],c=>lp(['H SAW','H PARA','V SAW','V PARA'],s=>`${c} ${s}|White shading of ${{R:'red',G:'green',B:'blue'}[c]}: the ${s.slice(2)=='SAW'?'sawtooth':'parabola'} shape ${s[0]=='H'?'across':'up and down'} the picture.|−255…255|0`));
const temp=(c,q)=>`COLOR TEMP|The colour temperature for position ${c} of the WHITE BAL switch. Changing it shifts red against blue.|2000K…15000K|3200K|This is the range with the CC FILTER dial at A. At B it starts at 2380K, at C at 2730K and at D at 2890K, and ends above 15000K.
R GAIN|The red level for position ${c}. Changing it moves the colour along the red axis.|−400…400|0
B GAIN|The blue level for position ${c}. Changing it moves the colour along the blue axis.|−400…400|0
G AXIS|The green axis for position ${c}. Changing it moves red and blue together.|−400…400|0`;
const low=(n,p,g,gm,q)=>`## ${n} SETTING|What belongs to position ${p} of the GAIN switch. ${NOV.replace('Cannot','Except for MASTER GAIN, it cannot')}
MASTER GAIN|Gain for position ${p} of the GAIN switch.|−6dB…30dB|${g}|With GAIN/ISO MODE at ISO you choose from ${ISOS}.
H.DTL LEVEL|Strength of the edge sharpening from left to right.|−7…7|0
V.DTL LEVEL|Strength of the edge sharpening from top to bottom.|−7…7|0
DTL CORING|Signals below this level, such as noise, are not sharpened.|0…60|15
DTL FREQ.|Thickness of the sharpened edges.|−7…7|0
${q[0]}LEVEL DEPEND.|Less sharpening in the darker parts of the picture. A higher value also reduces it in bright parts.|−7…7|0
${q[1]||''}MASTER GAMMA|The overall gamma.|0.30…0.75 (0.01 step)|${gm}
BLACK GAMMA|Gamma of the dark parts. Minus makes them darker, plus opens them up.|−8, −7, −6, −5, −4, −3, −2, −1, OFF, 1, 2, 3, 4, 5, 6, 7, 8|OFF|The table of factory settings prints 0 where the menu list has OFF.
B.GAMMA RANGE|How far up BLACK GAMMA works: 1 is about 20%, 2 about 30%, 3 about 40%.|1, 2, 3|1
MATRIX TABLE|The colour table for this gain position.|A, B, OFF|A
COLOR CORRECT|Switches the 16-axis colour correction for this gain position.|oo|ON`;
const AREA='4dB in AREA 1, 2 and 4, 0dB in AREA 3.';
(window.CX4_TXT=window.CX4_TXT||[])[0]=String.raw`
@62
# THUMBNAIL|Check, protect, copy or delete clips. This menu can be set while the thumbnail screen is open.
## PLAYBACK|How clips are played.
CLIP SEL|Which clips the thumbnail screen shows.|ALL SLOT, SLOT1, SLOT2, SLOT3, SAME FORMAT, MARKED|ALL SLOT|SAME FORMAT shows clips that match the current frequency, file format, recording format and audio bits. MARKED shows clips with a shot mark. It goes back to ALL SLOT each time you open the thumbnail screen.
RESUME PLAY|ON continues where playback stopped. OFF always starts at the beginning of the clip.|oo|OFF
## CLIP|Work on recorded clips. P2 clips cannot be protected and MOV clips cannot be copied.
PROTECT|Pick clips that must not be deleted by mistake.|SELECT|
DELETE|Deletes all clips on the thumbnail screen, or only the ones you pick.|ALL, SELECT||Clips that the thumbnail screen does not show stay on the card.
COPY|Copies all clips, or the ones you pick, to another memory card.|ALL, SELECT||Copying between slots 2 and 3 gives an error for a clip that runs over both cards. Copy it to the expressP2 card in slot 1.
REPAIR|Repairs a P2 clip that was damaged, for example by a power cut while recording.
RE-CONNECT|Joins the parts of a P2 clip that was recorded over several microP2 cards.|SELECT|
INFORMATION|Shows the details of a clip.
## DISPLAY|What the thumbnail screen shows.
DATA|Shows the start time code or the clip name with a thumbnail.|START TC, CLIP NAME|START TC
@63
# CAMERA|Basic camera functions. Cannot be set while the thumbnail screen is open.
## SHUTTER SPEED|The speeds that you step through with the SHUTTER switch.
SYNCHRO SCAN|Adds synchro scan, the finely adjustable speed, to the speeds of the SHUTTER switch.|oo|ON
${pos(1,'1/60',' The factory setting is then 1/100.')}
${pos(2,'1/120')}
${pos(3,'1/250')}
${pos(4,'1/500')}
${pos(5,'1/1000')}
${pos(6,'1/2000')}
## SW MODE|What some switches and buttons do.
RET SW|The function of the RET button on the lens.|INHIBIT, D.ZOOM, FOCUS ASSIST, REC CHECK, LCD/VF DETAIL, VF COLOR, STREAMING START|REC CHECK
S.BLK LEVEL|How far super black lowers the black level.|−30, −20, −10|−10|${NOV}
AUTO KNEE SW|What the ON position of the OUTPUT/AUTO KNEE switch does: the dynamic range stretcher, the automatic knee, or nothing.|DRS, ON, OFF|ON|${NOV}
SHD,ABB SW CTL|ON also adjusts the black shading when you hold the AUTO W/B BAL switch at ABB for two seconds or more.|oo|OFF
@64
S.GAIN OFF|What ends super gain: moving the GAIN switch or pressing the USER button, or only the USER button.|L/M/H, S.GAIN|L/M/H|${ISO}
DS.GAIN OFF|What ends digital super gain: moving the GAIN switch or pressing the USER button, or only the USER button.|L/M/H, DS.GAIN|DS.GAIN|${ISO}
D.ZOOM|How much a USER button with D.ZOOM enlarges the picture.|×2, ×3, ×4, ALL|ALL
## USER SW|The function of each USER button. Page 136 explains the functions.
USER1|Function of the USER 1 button.|${UF}|FOCUS ASSIST
USER2|Function of the USER 2 button.|${UF}|S.GAIN
USER3|Function of the USER 3 button.|${UF}|DS.GAIN
USER4|Function of the USER 4 button.|${UF}|Y GET
USER5|Function of the USER 5 button.|${UF}|WFM
## WHITE BALANCE MODE|How the white balance works.
FILTER INH|ON keeps one white balance in memory A and one in memory B. OFF keeps them for each colour filter, so eight in total.|oo|ON
SHOCKLESS AWB|How gently the colour changes when you move the WHITE BAL switch: about 1, 2, 3, 10 or 20 seconds, or at once with OFF.|FAST, NORMAL, SLOW1, SLOW2, SLOW3, OFF|NORMAL
@65
AWB AREA|How much of the middle of the picture the automatic white balance looks at.|25%, 50%, 90%|25%
ATW|Puts auto tracking white balance on a position of the WHITE BAL switch.|Ach, Bch, PRE, OFF|OFF
ATW SPEED|How fast auto tracking white balance reacts.|FAST, NORMAL, SLOW|NORMAL
ATW TARGET R|Small correction of red in auto tracking white balance.|−10…10|0
ATW TARGET B|Small correction of blue in auto tracking white balance.|−10…10|0
W.BAL PRESET|The colour temperature for position PRST of the WHITE BAL switch.|3200K, 5600K, VAR|3200K
W.BAL VAR|Your own value for VAR.|2000K…15000K|3200K|Works only with W.BAL PRESET at VAR and the WHITE BAL switch at PRST. This is the range with the CC FILTER dial at A. At B it starts at 2380K, at C at 2730K and at D at 2890K, and ends above 15000K.
## USER SW GAIN|Extra gain that a USER button switches on.
S.GAIN|Super gain. ALL steps through 30, 36 and 42 dB and back to normal.|30dB, 36dB, 42dB, ALL|ALL
DS.GAIN|Digital super gain. ALL steps through all values and back to normal.|6dB, 10dB, 12dB, 15dB, 20dB, 24dB, 28dB, 34dB, ALL|ALL|For a moving subject, page 137 advises 12dB or less.
@66
## LENS/IRIS|The automatic iris.
A.IRIS LEVEL|How bright the automatic iris makes the picture.|0…100|50
A.IRIS PEAK/AVE|A higher value looks more at the brightest spot, a lower value more at the average.|0…100|30
A.IRIS WINDOW|Where the automatic iris measures: around the middle, around the bottom, or a spot in the middle.|NORMAL1, NORMAL2, CENTER|NORMAL1
S.IRIS LEVEL|How bright super iris makes the picture, for a subject against the light.|0…100|70
IRIS GAIN|Sets the iris gain on the camera or on the lens.|CAM, LENS|LENS
IRIS GAIN VALUE|The iris gain.|0…20|10|Works only with IRIS GAIN at CAM.
## LENS ADJ.|Matching the lens to the camera.
F2.8 ADJ.|Holds the iris at F2.8 while you match the lens.|oo|OFF|Goes back to OFF when you leave the line.
F16 ADJ.|Holds the iris at F16 while you match the lens.|oo|OFF|Goes back to OFF when you leave the line.
## LENS FILE ADJ.|Colour correction for the lens in use. You can save it as a lens file on the SD card.
@67
LENS FILE ADJ. MODE|ON leaves out the red and blue gain and the flare settings of the SCENE FILE menu while you adjust the lens.|oo|OFF|Goes back to OFF when you leave the line.
LENS R GAIN OFFSET|Corrects the red sensitivity of the lens.|−200…200|0
LENS B GAIN OFFSET|Corrects the blue sensitivity of the lens.|−200…200|0
LENS R FLARE|Flare correction for red.|0…100|0
LENS G FLARE|Flare correction for green.|0…100|0
LENS B FLARE|Flare correction for blue.|0…100|0
## AGC|Automatic gain.
AGC|Lets the camera set the gain.|oo|OFF|Stays OFF while GAIN/ISO MODE in the SCENE FILE menu is ISO.
AGC LIMIT|The most gain that the camera may add.|3dB, 6dB, 12dB, 18dB|6dB|${ISO}
AGC POINT|The iris value at which the camera changes from iris to gain.|F2.8, F4.0, F5.6|F4.0|${ISO}
@68
## BLACK SHADING|Evens out the black in the picture.
CORRECT|Switches the black shading correction.|oo|ON
DETECTION|Measures and corrects the black shading.
## WHITE SHADING|Evens out the brightness and colour over the picture.
CORRECT|Switches the white shading correction.|oo|ON
${WS}
## CAC ADJ.|Correction of colour edges from the lens.
CAC CONTROL|Switches the correction of colour edges.|oo|ON
LIST/DELETE|Shows the lens correction files in the camera, No1 to No32, and lets you delete one.
# SCENE FILE|The look of the picture, in detail. Cannot be set while the thumbnail screen is open. The factory settings are on pages 113 to 115.
## .
FILE SELECT|Chooses one of the six scene files.|F1:, F2:, F3:, F4:, F5:, F6:|F1:
NAME EDIT|Changes the name of the scene file. At most eight characters.
LOAD/SAVE/INITIALIZE|Loads the scene file from the camera memory, saves your changes in it, or puts it back to the factory settings.|LOAD, SAVE, INITIALIZE|
SYNC SCAN TYPE|Shows synchro scan as a time or as a shutter angle.|sec, deg|sec
@69
SYNC SCAN|Fine shutter speed, for example to film a television screen.||1/50.0|From 1/50.0 to 1/7200 at 50 frames, from 1/25.0 at 25p. At 59.94 Hz it starts at 1/60.0, at 29.97p at 1/30.0 and at 23.98p at 1/24.0. There the factory setting is 1/60.0. As an angle it runs from 3.0d to 360.0d and the factory setting is 180.0d. The manual does not list the steps.
MASTER DTL|Strength of the edge sharpening as a whole.|−31…31|0|${NOV}
DTL CORING|Signals below this level, such as noise, are not sharpened.|0…60|15|${NOV}
## DETAIL SETTING|Edge sharpening. ${NOV}
DETAIL|Switches the edge sharpening.|oo|ON
H.DTL LEVEL|Strength from left to right.|−7…7|0
V.DTL LEVEL|Strength from top to bottom.|−7…7|0
DTL FREQ.|Thickness of the sharpened edges.|−7…7|0
LEVEL DEPEND.|Less sharpening in the darker parts of the picture. A higher value also reduces it in bright parts.|−7…7|0
KNEE APE LEVEL|Sharpening of very bright parts.|0…5|2
@70
DTL GAIN(+)|Strength of the bright side of an edge.|−31…31|0
DTL GAIN(−)|Strength of the dark side of an edge.|−31…31|0
## .
${lp([['A','B or C'],['B','A or C'],['C','A or B']],([a,b])=>`SKIN TONE DTL ${a}|Softer skin, using skin colour table ${a}. You can use it alone or together with ${b}.|oo|OFF|You make the table with DETECT TABLE. ${FIXV}`)}
SKIN TONE ZEBRA|Shows stripes on the skin colours that are being softened.|oo|ON|Works only while one of the three skin tone details is ON. ${FIXV}
## SKIN TONE DTL SETTING|Which colours count as skin, and how soft they get. ${NOV}
DETECT TABLE|The skin colour table to set.|A, B, C|A
SKIN DTL EFFECT|How strong the softening is.|0…31|16
@71
I CENTER|The middle of the skin colour range on the I axis.|0…255|35
I WIDTH|Width of the range on the I axis.|1…3|2
Q WIDTH|Width of the range on the Q axis.|1…3|2
Q PHASE|Position of the range on the Q axis.|−128…127|0
## RB GAIN CONTROL SETTING|Red and blue level for each position of the WHITE BAL switch.
${lp([['PRE','PRST'],['A','A'],['B','B']],([a,b])=>`R GAIN AWB ${a}|Red level with the WHITE BAL switch at ${b}.|−200…200|0
B GAIN AWB ${a}|Blue level with the WHITE BAL switch at ${b}.|−200…200|0`)}
AWB A GAIN OFFSET|ON keeps the red and blue levels for A after an automatic white balance, OFF puts them back to 0.|oo|OFF
AWB B GAIN OFFSET|ON keeps the red and blue levels for B after an automatic white balance, OFF puts them back to 0.|oo|OFF
## COLOR TEMP Ach SETTING|The result of white balance A, which you can change here.
${temp('A')}
@72
## COLOR TEMP Bch SETTING|The result of white balance B, which you can change here.
${temp('B')}
## .
CHROMA LEVEL|Strength of the colours. At the lowest step, OFF, there is no colour.|−99%…99%|0%|The list also has OFF, which this copy leaves out. ${NOV}
@73
CHROMA PHASE|Small shift of all colours.|−31…31|0|${NOV}
## MATRIX|Colour tables and mixing of the colours. ${NOV}
${lp(['L','M','H'],g=>`${g} MATRIX TABLE|The colour table for position ${g} of the GAIN switch.|A, B, OFF|A`)}
MATRIX TABLE|The colour table that you change below.|A, B|A
ADAPTIVE MATRIX|Lets the camera adapt the colour mixing to the shot.|oo|OFF
${lp([['R-G','red and green'],['R-B','red and blue'],['G-R','green and red'],['G-B','green and blue']],([n,w])=>`${n}|Colour mixing between ${w}.|−63…63|0`)}
B-R|Colour mixing between blue and red.|−63…63|0
B-G|Colour mixing between blue and green.|−63…63|0
@74
## COLOR CORRECTION|Separate correction of 16 colours. ${NOV}
${lp(['L','M','H'],g=>`${g} COLOR CORRECT|Switches the colour correction for position ${g} of the GAIN switch.|oo|ON`)}
- PARAMETER|Saturation and hue of each of the 16 colours.
${lp(CC,([n,w])=>`${n} (SAT)|Saturation of ${w}.|−63…63|0
${n} (PHASE)|Hue of ${w}.|−63…63|0`)}
## .
MASTER PED|The black level of the whole picture.|−200…200|16|${NOV}
@75
## RGB BLACK CONTROL SETTING|Black level and flare for each colour. ${NOV}
${lp([['R','red'],['G','green'],['B','blue']],([a,b])=>`${a} PED|Black level of ${b}.|−100…100|0`)}
PEDESTAL OFFSET|ON keeps the three black levels after an automatic black balance, OFF puts them back to 0.|oo|OFF
${lp([['R','red'],['G','green'],['B','blue']],([a,b])=>`${a} FLARE|Flare correction for ${b}. It is added to the value of LENS FILE ADJ.|−100…100|0`)}
## .
GAMMA MODE SEL|The gamma curve. SD lifts the dark parts more than HD. FILMLIKE1 to 3 keep more and more of the bright parts. FILM-REC and VIDEO-REC are cinema curves for film and video, HLG is for HDR.|HD, SD, FILMLIKE1, FILMLIKE2, FILMLIKE3, FILM-REC, VIDEO-REC, HLG|HD|${NOV}
## GAMMA SETTING|Fine setting of the gamma. ${NOV}
MASTER GAMMA|The overall gamma. It is linked to the same line in LOW, MID and HIGH SETTING, depending on the GAIN switch.|0.30…0.75 (0.01 step)|0.45
@76
F-REC DYNAMIC LEVEL|Dynamic range of the FILM-REC curve.|200%…600% (100% step)|600%|Works only with GAMMA MODE SEL at FILM-REC.
F-REC BLACK STR LEVEL|Black stretch of the FILM-REC curve.|0%…30%|0%|Works only with GAMMA MODE SEL at FILM-REC.
V-REC KNEE SLOPE|Knee slope of the VIDEO-REC curve.|150%…500% (50% step)|500%|Works only with GAMMA MODE SEL at VIDEO-REC.
V-REC KNEE POINT|Knee point of the VIDEO-REC curve.|30%…107%|30%|Works only with GAMMA MODE SEL at VIDEO-REC.
BLACK GAMMA|Gamma of the dark parts. Minus makes them darker, plus opens them up.|−8…8|0
B.GAMMA RANGE|How far up BLACK GAMMA works: 1 is about 20%, 2 about 30%, 3 about 40%.|1, 2, 3|1
## KNEE SETTING|How the camera squeezes very bright parts. ${NOV}
MANUAL KNEE|Switches the fixed knee.|oo|ON
KNEE MASTER POINT|The level where the fixed knee starts.|70.0%…107.0% (0.5% step)|93.0%
KNEE MASTER SLOPE|The slope above that level.|0…99|99
A.KNEE POINT|The level where the automatic knee starts.|80%…107% (1% step)|90%|Works with the OUTPUT/AUTO KNEE switch at CAM and ON.
A.KNEE LEVEL|The level of the automatic knee.|100…109|107
@77
A.KNEE RESPONSE|How fast the automatic knee reacts. A lower value is faster.|1…8|4
HLG KNEE SW|Switches the knee for HLG.|oo|OFF
HLG KNEE POINT|The level where the HLG knee starts.|55…100|55
HLG KNEE SLOPE|The slope of the HLG knee.|0…100|10
## .
HI-COLOR SW|Gives strong colours more room.|oo|ON
## WHITE CLIP SETTING|The upper limit of white. ${NOV}
WHITE CLIP|Switches the white limit.|oo|ON
WHITE CLIP LEVEL|The white limit.|90%…109%|109%
${low('LOW','L','0dB','0.45',['@78\n'])}
${low('MID','M','6dB','0.45',['@79\n'])}
${low('HIGH','H','12dB','0.55',['','@80\n'])}
## .
GAIN/ISO MODE|Shows gain in decibels or as an ISO value.|dB, ISO|dB|Stays at dB while COLOR SETTING in the SYSTEM menu is NORMAL. The table of factory settings does not list this line.
DRS|The dynamic range stretcher, which keeps detail in bright and dark parts.|oo|OFF|${FIXV}
DRS EFFECT DEPTH|How strongly the stretcher squeezes the bright parts.|1…3|1|${NOV}
DNR|Noise reduction.|OFF, 1, 2|1
## CAMERA SETTINGS|Switches parts of the picture processing on or off.
DETAIL|Edge sharpening.|oo|ON|${FIXV}
@81
GAMMA|Gamma correction.|oo|ON|${FIXV}
TEST SAW|A test signal.|oo|OFF
FLARE|Flare correction.|oo|ON
H-F COMPE.|Aperture correction.|oo|ON
# AUDIO|Audio inputs, recording levels and outputs.
## INPUT SETTINGS|Power and level of the inputs.
FRONT MIC POWER|48 V power for the microphone at the front.|oo|ON|Page 23 warns of a low hum if it is ON without a microphone.
REAR MIC POWER|48 V power for microphones at the rear. The +48V switch at the rear works only while this is ON.|oo|ON
FRONT MIC LEVEL|Input level of the microphone at MIC IN on the front.|−40dB, −50dB, −60dB|−40dB
REAR MIC CH1/3 LEVEL|Input level of a microphone at AUDIO IN CH1/3.|−40dB, −50dB, −60dB|−60dB|Works only with the LINE/MIC switch at MIC.
REAR MIC CH2/4 LEVEL|Input level of a microphone at AUDIO IN CH2/4.|−40dB, −50dB, −60dB|−60dB|Works only with the LINE/MIC switch at MIC.
@82
REAR LINE IN LEVEL|Input level of equipment at the two rear inputs.|−3dB, 0dB, 4dB|0dB|Works only with the LINE/MIC switch at LINE. The factory setting is ${AREA}
WIRELESS WARN|Warns you when the wireless microphone has poor reception.|oo|OFF
WIRELESS TYPE|A wireless receiver with one channel or with two.|SINGLE, DUAL|SINGLE
## REC CH SETTINGS|The four audio channels of the recording.
VOL. SELECT|Which two channels the level dials control. The other two are set by the lines below.|CH1/2, CH3/4|CH1/2
${lp(n4,i=>`FRONT VOL. CH${i}|When the F.AUDIO LEVEL dial on the front works for channel ${i}: only with the AUDIO IN CH${i} switch at that position, always, or never.|FRONT, W.L., REAR, ALL, OFF|OFF`)}
@83
${lp(n4,i=>`CH${i} LEVEL|Recording level of channel ${i}: by the camera or by you.|AUTO, MANUAL|AUTO`)}
${lp(n4,i=>`CH${i} LEVEL CONTROL|Recording level of channel ${i} by hand.|0…100|70|Works only with CH${i} LEVEL at MANUAL.`)}
${lp(n4,i=>`CH${i} MIC LOWCUT|Reduces low rumble on channel ${i} for the chosen input.|FRONT, W.L., REAR, OFF|OFF`)}
@84
${lp(n4,i=>`CH${i} LIMITER|Limits loud peaks on channel ${i} while its level is set by hand.|oo|OFF`)}
HEAD ROOM|Room above the standard level.|18dB, 20dB|18dB|The factory setting is 20dB in AREA 1 and 2, 18dB in AREA 3 and 4.
## OUTPUT SETTINGS|Sound that leaves the camera.
MONITOR SELECT|What you hear with the MONITOR SELECT switch at ST: stereo, or both channels mixed.|STEREO, MIX|STEREO
AUDIO OUT LEVEL|Level of the AUDIO OUT connector.|−3dB, 0dB, 4dB|0dB|The factory setting is ${AREA}
HDMI OUT CH|The two audio channels at the HDMI connector.|CH1/2, CH3/4|CH1/2
## ALARM|When the alarm sounds.
BATTERY NEAR END|Alarm when the battery is almost empty.|oo|OFF
BATTERY NEAR END CANCEL|Lets you stop that alarm with the MARKER SEL/MODE CHECK switch at MCK.|oo|ON
BATTERY END|Alarm when the battery is empty.|oo|OFF
@85
MEDIA NEAR END|Alarm when the memory card is almost full.|oo|OFF
MEDIA END|Alarm when the memory card is full.|oo|OFF
WARNING|Alarm for a system error or a warning.|oo|OFF
# VIDEO OUT/LCD/VF|Video outputs, the information on the screens, and shooting aids.
${lp([1,2],i=>`## SDI OUT${i}|The SDI OUT${i} connector.
OUTPUT SW|Switches this output.|oo|ON
OUT FORMAT|Picture format of the output. What you can choose depends on the recording format, see page 192.|${i==1?'3840×2160p, 1920×1080p, 1920×1080i, 1920×1080PsF, 1280×720p':'1920×1080p, 1920×1080i, 1920×1080PsF, 1280×720p, 720×480i, 720×576i'}|1920×1080i
${i==2?'@87\n':''}3G-SDI OUT|Type of 3G-SDI signal.|LEVEL-A, LEVEL-B|LEVEL-B|Can be set only while the output is 3G-SDI.
${i==2?'SD-SDI EDH|Adds error check data to an SD signal.|oo|ON\n':''}SDI REC REMOTE|Starts and stops a recorder on this output together with the camera.|oo|OFF|${NOINT}
${i==1?'SDI OUT CHAR|Shows text in the output.|oo|OFF\n@86\n':''}SDI OUT ZEBRA|Shows the zebra stripes in the output.|oo|OFF|${FIXV}
SDI OUT HDR|Standard or high dynamic range.|SDR, HDR|HDR|HDR works only with GAMMA MODE SEL at HLG.${i==2?' Stays SDR at 720×480i and 720×576i. The manual says that it stays OFF in V-Log.':' '+NOV}
MARKER SW|Shows the marker in the output.|oo|OFF
SDI OUT V-Log|In V-Log: the picture as recorded, or changed for normal viewing.|V-Log, V-709|V-Log|${NON}`)}
## .
SDI OUTPUT ITEM|The text in the SDI and HDMI outputs: only the menu, the time code, or everything that the viewfinder shows.|MENU ONLY, TC, STATUS|MENU ONLY
@88
## HDMI OUT|The HDMI connector.
SIGNAL SEL|Which picture HDMI shows.|SDI OUT1(2160p), SDI OUT2|SDI OUT2|SDI OUT1 can be chosen only while OUT FORMAT of SDI OUT1 is 3840×2160p.
HDMI TC OUT|Adds the time code to the signal.|oo|OFF
HDMI REC REMOTE|Starts and stops a recorder on HDMI together with the camera.|oo|OFF|Needs HDMI TC OUT ON. ${NOINT}
## .
SD DOWNCON MODE|How the wide picture fits an SD output: cut at the sides, with black bars, or squeezed.|SIDE CROP, LETTER BOX, SQUEEZE|LETTER BOX
VF COLOR|Shows the viewfinder in colour or in black and white. Playback, thumbnails and the menu stay in colour.|oo|ON
## LCD|The LCD monitor.
BRIGHTNESS|Brightness.|−15…15|0
COLOR LEVEL|Strength of the colours.|−15…15|0
CONTRAST|Contrast.|−30…30|0
@89
BACK LIGHT|Brightness of the light behind the screen. 0 is standard.|−1, 0, 1, 2|0
SELF SHOOT|Mirrors the picture when you film yourself.|NORMAL, MIRROR|MIRROR
## .
LCD/VF HDR|Standard or high dynamic range on the LCD monitor and viewfinder.|SDR, HDR|HDR|HDR works only with GAMMA MODE SEL at HLG. ${NOV}
LCD/VF V-Log|In V-Log: the picture as recorded, or changed for normal viewing.|V-Log, V-709|V-Log|${NON}
## INDICATOR|The information over the picture.
INDICATOR SW|ON shows the information all the time, OFF only when you push the MARKER SEL/MODE CHECK switch to MCK.|oo|ON
TC|Shows or hides the time code, user bits and counter.|oo|OFF
TC ON COLOR BAR|Shows or hides them during colour bars.|oo|OFF
REC STATUS|Shows REC while recording.|oo|OFF|REC is always shown with REC TALLY in the OTHERS menu at CHAR.
@90
${show('REC MEDIA','the type of memory card for recording')}
${show('SLOT STATUS','the card slots and the room left on the cards')}
${show('2 SLOTS FUNC.','the 2 SLOTS FUNC. setting')}
${show('STREAMING','the streaming status')}
${show('NETWORK','the network connection')}
${show('BATTERY REMAIN','the battery level')}
${show('REC FORMAT','the recording format')}
${show('CLIP NAME','the first eight characters of the clip name')}
${show('BONDING DEVICE','the status of a bonding device','Shown only when the device sends its status.')}
${show('REC REMOTE','whether the camera controls an external recorder')}
${show('REC MODE','interval recording')}
${show('FBC','flash band compensation')}
@91
${show('HDR/DRS/V-Log','HDR, dynamic range stretcher and V-Log')}
${show('CAC','the correction of colour edges')}
${show('GAMMA MODE','the gamma mode')}
${show('SCENE FILE','the name of the scene file',FIXV)}
${show('AUDIO LEVEL METER','the audio meter')}
${show('GAIN','the gain')}
${show('SHUTTER','the shutter speed')}
IRIS|Shows the iris value, super iris and super black, or a part of them.|IRIS, S+IRIS, S, OFF|S+IRIS|The iris value always appears while you use iris override.
ZOOM/FOCUS|Shows zoom and focus as a number, in millimetres and feet, or in millimetres and metres.|NUMBER, mm/feet, mm/m, OFF|NUMBER
@92
${show('FILTER','the positions of the ND and CC filters')}
${show('WHITE BALANCE','the colour temperature')}
DATE/TIME|Shows the date, the time, or both.|OFF, DATE, TIME, DATE&TIME|OFF
${show('SHOOTING MODE','the high sensitivity mode')}
${show('EXTENDER','whether the lens extender is in use')}
${show('D.ZOOM','the digital zoom')}
${show('PLAYBACK STATUS','the playback status')}
SD CARD WARNING|Warns you when there is an SD card in the camera while FILE FORMAT is P2.|oo|ON
## MODE CHECK INDICATOR|The screens that you step through with the switch at MCK.
${lp([['STATUS','STATUS'],['!LED','!LED'],['FUNCTION','FUNCTION']],([a,b])=>show(a,'the '+b+' screen'))}
@93
${lp([['AUDIO','AUDIO'],['CAC','CAC'],['USER SW STATUS','SWITCH'],['NETWORK','NETWORK']],([a,b])=>show(a,'the '+b+' screen'))}
${lp([1,2],i=>`## SDI OUT${i} MARKER|The marker in the SDI OUT${i} output.
${i==2?'@94\n':''}CENTER MARKER|1 is a large cross, 2 a large open cross, 3 a small cross, 4 a small open cross.|1, 2, 3, 4, OFF|1
SAFETY MARKER|Shows the safe area as a box (1) or as corners (2).|1, 2, OFF|2
SAFETY AREA|Size of the safe area.|80%…100% (1% step)|90%
FRAME MARKER|Shows the edges of another picture shape.|4:3, 13:9, 14:9, 1.85:1, 2.35:1, OFF|OFF
FRAME COLOR|Colour of the frame marker.|WHITE, BLACK, RED, GREEN, BLUE, YELLOW|WHITE`)}
## LCD/VF MARKER|The marker on the LCD monitor and viewfinder. The MARKER SEL switch steps between A, B and none.
TABLE|The marker to set below.|A, B|A
CENTER MARKER|1 is a large cross, 2 a large open cross, 3 a small cross, 4 a small open cross.|1, 2, 3, 4, OFF|1
SAFETY MARKER|Shows the safe area as a box (1) or as corners (2).|1, 2, OFF|2
SAFETY AREA|Size of the safe area.|80%…100% (1% step)|90%
@95
FRAME MARKER|Shows the edges of another picture shape.|4:3, 13:9, 14:9, 1.85:1, 2.35:1, OFF|OFF
FRAME LEVEL|Brightness outside the frame marker. 0 is black, 15 as bright as the middle.|0…15|15
FRAME COLOR|Colour of the frame marker.|WHITE, BLACK, RED, GREEN, BLUE, YELLOW|WHITE
## FOCUS ASSIST|Help for focusing.
FOCUS ASSIST SELECT|What a USER button with FOCUS ASSIST shows: an enlarged picture, coloured edges, squares, or two of them.|EXPAND, PEAKING, SQUARES, EXPAND+PEAKING, EXPAND+SQUARES|EXPAND
EXPAND MODE|How long the enlarged picture stays: ten seconds, until you press the button, or until you record.|10SEC, HOLD, UNTIL REC|10SEC
EXPAND VALUE|How much it enlarges.|×2, ×3, ×4|×2
PEAKING LEVEL|Strength of the coloured edges.|LOW, MID, HIGH|MID
PEAKING COLOR|Colour of the edges.|RED, GREEN, WHITE|RED
BLACK & WHITE|Shows the picture in black and white: always, or only with coloured edges.|ON, OFF, DURING PEAKING|OFF
DETAIL|Sharper edges on the screens, to focus more easily.|oo|ON
@96
DETAIL LEVEL|Strength of those edges.|−3…3|0
DETAIL FREQ.|Fine or coarse edges.|HIGH, LOW|LOW
## EI ASSIST|Help for the exposure.
ZEBRA1 DETECT|The brightness that zebra pattern 1 marks.|0%…109%|80%|${NOV}
ZEBRA2 DETECT|The brightness that zebra pattern 2 marks.|0%…109%|100%|${NOV}
ZEBRA2|Switches zebra pattern 2, or chooses SPOT.|ON, SPOT, OFF|OFF|${NOV}
LOW LIGHT LEVEL|The light level at which the camera shows LOW LIGHT.|OFF, 10%, 15%, 20%, 25%, 30%, 35%|35%
WFM MODE|What a USER button with WFM shows: a waveform, a vector display, or each in turn.|WAVE, VECTOR, WAVE/VECTOR|WAVE
WFM TRANSPARENCE|How much you see through the waveform.|0%, 25%, 50%|25%
Y GET UNIT|Shows the brightness reading in percent or in stops.|%, STOP|%|Cannot be set while GAIN/ISO MODE is dB.
@97
## !LED|When the ! lamp in the viewfinder lights up.
${lp([['GAIN(0dB)','the gain is not 0 dB','ON'],['DS.GAIN','digital super gain works','OFF'],['SHUTTER','the electronic shutter works','ON'],['WHITE PRESET','the WHITE BAL switch is at PRST','OFF'],['EXTENDER','the lens extender works','ON'],['B.GAMMA','black gamma works','OFF'],['MATRIX','a colour table is chosen','OFF'],['COLOR CORRECTION','the 16-axis colour correction is in use for the current gain position','OFF'],['FILTER','the filters are not at A (3200 K) and 1 (CLEAR)','OFF'],['ATW','auto tracking white balance works','OFF']],([n,w,d])=>`${n}|Lights the ! lamp while ${w}.|oo|${d}`)}
`;
})();

/* Panasonic AG-CX350 menu, part 1. Names, options and factory settings follow the operating instructions DVQP1830PA (manual p. 67-95); explanations are in our own words.
   One line per setting:  NAME | what it does | options | factory setting | note.   # = menu, ## = group inside it ("## ." = back to lines in the menu itself), - = a level deeper, "- ." = back up. The manual pages are the list CX_PG in menus2.js.
   "oo" = ON, OFF.  "yn" = YES, NO. */
(()=>{
const lp=(a,f)=>a.map(f).join('\n'),n4=[1,2,3,4],LVL='HIGH, MED, LOW, OFF';
const NOV='Cannot be set while COLOR SETTING in the SYSTEM menu is V-Log.',FIXV='Stays OFF while COLOR SETTING in the SYSTEM menu is V-Log.',ISO='Cannot be set while GAIN/ISO MODE is ISO.',NON='Cannot be set while COLOR SETTING in the SYSTEM menu is NORMAL. Stays at V-709 with an SD recording format';
const show=(n,w,x='')=>`${n}|Shows or hides ${w}.|oo|ON${x&&'|'+x}`;
const GI='ISO 400, ISO 500, ISO 640, ISO 800, ISO 1000, ISO 1250, ISO 1600, ISO 2000, ISO 2500, ISO 3200, ISO 4000, ISO 5000, ISO 6400, ISO 8000, ISO 10000 and ISO 12800';
const gain=(n,p,d,i,x='')=>`${n} GAIN|Gain for position ${p} of the GAIN switch.|−3dB…18dB|${d}|With GAIN/ISO MODE at ISO you choose from ${GI}. The factory setting is then ${i}.${x}`;
const UF='INHIBIT, AWB, DRS, FBC, ONE PUSH AF, S.GAIN, AREA, AF AREA, FACE DETECT, ATW, ATW LOCK, SPOTLIGHT, BACKLIGHT, A.IRIS LEVEL, IRIS, Y GET, FOCUS MACRO, O.I.S., O.I.S. MODE, i.ZOOM, D.ZOOM, IR REC, FAST ZOOM, ADAPTIVE MATRIX, BARS, PRE REC, VFR, SUPER SLOW, REC CHECK, BACKGR PAUSE, DEL LAST CLIP, SLOT SEL, AUDIO CH1 LEVEL, AUDIO CH2 LEVEL, EXPAND, PEAKING, WFM, ZEBRA, LEVEL GAUGE, LEVEL GAUGE SET, LCD/VF HDR, LCD/VF V-Log, VF ON/OFF, LCD/VF DETAIL, AUDIO MON SEL, AUDIO OUT, MENU, LOAD SETUP FILE, LCD BACKLIGHT, CARD READER MODE, STREAMING START, SHOT MARK';
const CC=[['R','red'],['R‑R‑Mg','the step between red and red-magenta'],['R‑Mg','the range between red and magenta'],['Mg','magenta'],['Mg‑B','the range between magenta and blue'],['B','blue'],['B‑Cy','the range between blue and cyan'],['Cy','cyan'],['Cy‑G','the range between cyan and green'],['G','green'],['G‑Yl','the range between green and yellow'],['G‑Yl‑Yl','the step between green-yellow and yellow'],['Yl','yellow'],['Yl‑Yl‑R','the step between yellow and yellow-red'],['Yl‑R','the range between yellow and red'],['Yl‑R‑R','the step between yellow-red and red']];
const cc=(a,b)=>lp(CC.flatMap(c=>['SAT','PHASE'].map(k=>[...c,k])).slice(a,b),([n,w,k])=>`${n} (${k})|${k=='SAT'?'Saturation':'Hue'} of ${w}.|−63…63|0`);
const temp=c=>`COLOR TEMP|The colour temperature found by white balance ${c}. You can change it here, which shifts red against blue.|2000K…15000K|3200K
R GAIN|The red level found by white balance ${c}. Changing it moves the colour along the red axis.|−400…400|0
B GAIN|The blue level found by white balance ${c}. Changing it moves the colour along the blue axis.|−400…400|0
G AXIS|The green axis for white balance ${c}. Changing it moves red and blue together.|−400…400|0`;
const SDO=' or an SD output format.',HDRN='HDR output works only while GAMMA MODE SEL is HLG. Cannot be set in V-Log. Stays at SDR with an SD recording format',ZN='Stays OFF in V-Log.';
(window.CX_TXT=window.CX_TXT||[])[0]=String.raw`
# THUMBNAIL|Check, protect, copy or delete clips. This menu can be set while the thumbnail screen is open.
## PLAYBACK|How clips are played.
CLIP SEL|Which clips the thumbnail screen shows.|ALL SLOT, SLOT1, SLOT2, SAME FORMAT, MARKED|ALL SLOT|SAME FORMAT shows clips that match the current frequency, file format, recording format and audio bits. MARKED shows clips with a shot mark.
RESUME PLAY|ON continues where playback stopped. OFF always starts at the beginning of the clip.|oo|OFF
## CLIP|Work on recorded clips. P2 clips cannot be protected and MOV clips cannot be copied.
PROTECT|Pick clips that must not be deleted by mistake.|SELECT|
DELETE|Deletes all clips on the thumbnail screen, or only the ones you pick.|ALL, SELECT||Clips that the thumbnail screen does not show stay on the card.
COPY|Copies all clips, or the ones you pick, to another memory card.|ALL, SELECT|
REPAIR|Repairs a P2 clip that was damaged, for example by a power cut while recording.
RE-CONNECT|Joins the parts of a P2 clip that was recorded over several microP2 cards.|SELECT|
INFORMATION|Shows the details of a clip.
## DISPLAY|What the thumbnail screen shows.
DATA|Shows the start time code or the clip name below a thumbnail.|START TC, CLIP NAME|START TC
# CAMERA|Basic camera functions. Cannot be set while the thumbnail screen is open.
## SW MODE|What the switches and automatic functions do.
${gain('LOW','L','0dB','ISO 800',' Values below 0 dB need SHOOTING MODE at HIGH SENS.')}
${gain('MID','M','6dB','ISO 1600')}
${gain('HIGH','H','12dB','ISO 3200')}
SUPER GAIN|The extra gain of a USER button with S.GAIN. ALL steps through 24, 30 and 36 dB and back to normal.|24dB, 30dB, 36dB, ALL|36dB|${ISO}
GAIN/ISO MODE|Shows gain in decibels or as an ISO value.|dB, ISO|dB|Stays at dB while COLOR SETTING in the SYSTEM menu is NORMAL.
O.I.S.|The optical image stabiliser. The O.I.S. button does the same.|oo|ON
HYBRID O.I.S.|Switches the hybrid stabiliser on or off.|oo|ON
O.I.S. MODE|NORMAL suits most shots, PAN/TILT suits a lot of camera movement, STABLE suits a fixed frame.|NORMAL, PAN/TILT, STABLE|NORMAL
ATW|Puts auto tracking white balance on a position of the WHITE BAL switch.|Ach, Bch, PRE, OFF|OFF
ATW SPEED|How fast auto tracking white balance reacts.|FAST, NORMAL, SLOW|NORMAL
ATW TARGET R|Small correction of red in auto tracking white balance.|−10…10|0
ATW TARGET B|Small correction of blue in auto tracking white balance.|−10…10|0
W.BAL PRESET|The colour temperature for position PRST of the WHITE BAL switch.|3200K, 5600K, VAR|3200K
W.BAL VAR|Your own value for VAR. The multidial can change it too.|2000K…15000K|3200K|Works only with W.BAL PRESET at VAR and the WHITE BAL switch at PRST.
H.ZOOM SPEED|Speed of the zoom lever on the handle.|1…99|50
i.ZOOM|Extra digital zoom that keeps the picture quality.|oo|OFF
MF ASSIST|Lets the camera finish the last bit of focus in manual focus.|oo|OFF|May not work well when the picture is far out of focus.
MACRO|Switches the focus macro function on or off.|oo|OFF
AF AREA WIDTH|Lets you fit the width of the autofocus area to the subject.|oo|OFF
A.IRIS SPEED|How fast the automatic iris reacts.|FAST, NORMAL, SLOW|NORMAL
A.IRIS WINDOW|Where the automatic iris measures: around the middle, around the bottom, or a spot in the middle.|NORMAL1, NORMAL2, CENTER|NORMAL1
AREA MODE|What happens when you touch a place on the LCD monitor while shooting: focus, iris, a brightness reading, or two of these.|INHIBIT, FOCUS, IRIS, Y GET, FOCUS/IRIS, FOCUS/Y GET|INHIBIT
FACE DETECT/TRACKING MODE|Follows a face with focus only, or with focus and exposure.|FACE DETECT/TRACKING AF, FACE DETECT/TRACKING AE&AF|FACE DETECT/TRACKING AE&AF
IR REC|Infrared recording.|oo|OFF|${FIXV}
## AUTO SW|What the camera controls by itself while the AUTO/MANUAL switch is at AUTO.
A.IRIS|Automatic iris. While it works, the IRIS button does nothing.|oo|ON
AGC|Automatic gain. Belongs with A.IRIS ON.|oo|ON|Stays OFF while GAIN/ISO MODE is ISO.
AGC LIMIT|The most gain that the camera may add.|3dB, 6dB, 12dB, 18dB|6dB|${ISO}
AGC POINT|The iris value at which the camera starts to add gain.|F4.0, F5.6|F4.0|${ISO}
A.SHUTTER|Automatic shutter. Belongs with A.IRIS ON.|oo|ON
A.SHUTTER LIMIT|The fastest shutter that the camera may choose.|1/100, 1/120, 1/250|1/250
A.SHUTTER POINT|The iris value at which the camera starts to use the shutter.|F8.0, F9.6|F8.0
ATW|Auto tracking white balance. While it works, the WHITE BAL switch does nothing.|oo|ON|A USER button with ATW LOCK can hold the white balance.
AF|Autofocus. While it works, the FOCUS switch does nothing.|oo|ON
## USER SW|The function of each USER button. USER8 to USER12 are icons on the LCD monitor.
${lp([['O.I.S.'],['ZEBRA'],['WFM'],['A.IRIS LEVEL'],['SLOT SEL'],['IRIS'],['AWB'],['IR REC'],['FOCUS MACRO'],['AREA'],['ATW LOCK'],['MENU']].map((d,i)=>[i+1,d[0]]),([i,d])=>`USER${i}|Function of the ${i<8?`USER ${i} button`:`USER${i} icon`}.|${UF}|${d}`)}
# SCENE FILE|Detailed picture settings, kept in six scene files. Cannot be set while the thumbnail screen is open.
## .
FILE SELECT|Chooses one of the six scene files.|F1:, F2:FLUO., F3:SPARK, F4:B.STR, F5:CINE, F6:HLG|F1:
NAME EDIT|Changes the name of the chosen scene file. At most eight characters.
LOAD/SAVE/INITIALIZE|Loads a scene file from the camera memory, saves the current one, or puts it back to the factory settings.|LOAD, SAVE, INITIALIZE|
VFR|Allows variable frame rate recording.|oo|OFF
FRAME RATE|How many pictures per second are taken while VFR is on.|60fps, 54fps, 48fps, 44fps, 40fps, 36fps, 34fps, 32fps, 30fps, 28fps, 27fps, 26fps, 25fps, 24fps, 22fps, 21fps, 20fps, 18fps, 15fps, 12fps, 9fps, 6fps, 4fps, 2fps, 1fps|24fps|This is the list for 59.94 Hz. At 50 Hz the choices are 50, 48, 45, 42, 37, 34, 32, 30, 28 to 20, 18, 15, 12, 9, 6, 4, 2 and 1 fps, and the factory setting is 25fps.
SYNC SCAN TYPE|Shows the synchro scan shutter as a time or as an angle.|sec, deg|sec
SYNC SCAN|Fine shutter speed, for example to film a television screen.||1/60.0|From 1/60.0 to 1/7200 at 59.94 frames, from 1/30.0 at 29.97p and from 1/24.0 at 23.98p. At 50 Hz it starts at 1/50.0, at 25p at 1/25.0. As an angle it runs from 3.0d to 360.0d and the factory setting is 180.0d. The manual does not list the steps.
MASTER DTL|Overall amount of edge sharpening.|−31…31|0|${NOV} In F3:SPARK the factory setting is 8.
DTL CORING|Keeps small signals such as noise out of the sharpening.|0…60|15|${NOV} In F3:SPARK the factory setting is 25.
## DETAIL SETTING|Edge sharpening. ${NOV}
DETAIL|Switches the sharpening on or off.|oo|ON
V.DTL LEVEL|Amount of vertical sharpening.|−7…7|0
DTL FREQ.|Thickness of the edges.|−7…7|0
LEVEL DEPEND.|Less sharpening in the dark areas. Higher values also hold back bright areas.|−7…7|0
KNEE APE LVL|Sharpening in very bright areas.|0…5|2
DTL GAIN(+)|Strength of the bright edges.|−31…31|0
DTL GAIN(−)|Strength of the dark edges.|−31…31|0
## .
SKIN TONE DTL A|Smooths skin with skin tone table A. Can be used alone or with B or C.|oo|OFF|${FIXV}
SKIN TONE DTL B|Smooths skin with skin tone table B. Can be used alone or with A or C.|oo|OFF|${FIXV}
SKIN TONE DTL C|Smooths skin with skin tone table C. Can be used alone or with A or B.|oo|OFF|${FIXV}
SKIN TONE ZEBRA|Shows zebra stripes on the skin tone area while skin tone detail A, B or C is on.|oo|ON|${FIXV}
## SKIN TONE DTL SETTING|Which colours count as skin. ${NOV}
DETECT TABLE|The skin tone table that you set here.|A, B, C|A
SKIN DTL EFFECT|How strong the smoothing is.|0…31|16
I CENTER|Middle of the skin area on the I axis.|0…255|35
I WIDTH|Width of the skin area on the I axis.|1…3|2
Q WIDTH|Width of the skin area on the Q axis.|1…3|2
Q PHASE|Phase of the skin area on the Q axis.|−128…127|0
## RB GAIN CONTROL SETTING|Red and blue correction for each position of the WHITE BAL switch.
R GAIN AWB PRE|Red gain in position PRST.|−200…200|0
B GAIN AWB PRE|Blue gain in position PRST.|−200…200|0
R GAIN AWB A|Red gain in position A.|−200…200|0
B GAIN AWB A|Blue gain in position A.|−200…200|0
R GAIN AWB B|Red gain in position B.|−200…200|0
B GAIN AWB B|Blue gain in position B.|−200…200|0
AWB A GAIN OFFSET|After automatic white balance in position A, ON keeps your red and blue gain and OFF sets both to 0.|oo|OFF
AWB B GAIN OFFSET|After automatic white balance in position B, ON keeps your red and blue gain and OFF sets both to 0.|oo|OFF
## COLOR TEMP Ach SETTING|Fine colour correction for white balance A.
${temp('A')}
## COLOR TEMP Bch SETTING|Fine colour correction for white balance B.
${temp('B')}
## .
CHROMA LEVEL|Amount of colour.|−99%…99%, OFF|0%|${NOV}
CHROMA PHASE|Small shift of all hues.|−31…31|0|${NOV}
## MATRIX|The basic colour rendering. ${NOV}
MATRIX TYPE|NORMAL1 suits outdoors and halogen light, NORMAL2 is more vivid, FLUO. suits fluorescent light and CINELIKE gives a cinema look.|NORMAL1, NORMAL2, FLUO., CINELIKE|NORMAL1|The factory setting is FLUO. in F2:FLUO., NORMAL2 in F3:SPARK and CINELIKE in F5:CINE.
ADAPTIVE MATRIX|Lets the camera adapt the colour matrix to the scene.|oo|OFF
## MATRIX SETTING|Fine control of the linear matrix. ${NOV}
${lp([['R‑G','red and green'],['R‑B','red and blue'],['G‑R','green and red'],['G‑B','green and blue'],['B‑R','blue and red'],['B‑G','blue and green']],([n,w])=>`${n}|Matrix between ${w}.|−63…63|0`)}
## COLOR CORRECTION|Saturation and hue of sixteen separate colours. ${NOV}
${cc(0,3)}
${cc(3,17)}
${cc(17,31)}
${cc(31,32)}
## .
MASTER PED|The black level of the whole picture.|−200…200|16|${NOV}
## RGB BLACK CONTROL SETTING|Black level per colour. ${NOV}
R PED|Black level of red.|−100…100|0
G PED|Black level of green.|−100…100|0
B PED|Black level of blue.|−100…100|0
PEDESTAL OFFSET|After automatic black balance, ON keeps these three values and OFF sets them to 0.|oo|OFF
## .
GAMMA MODE SEL|The gamma curve. SD lifts dark areas more than HD. FILMLIKE1 to 3 keep more and more highlights. FILM-REC and VIDEO-REC are cine curves and HLG is for HDR.|HD, SD, FILMLIKE1, FILMLIKE2, FILMLIKE3, FILM-REC, VIDEO-REC, HLG|HD|${NOV} The factory setting is FILMLIKE3 in F5:CINE and HLG in F6:HLG.
## GAMMA SETTING|Fine control of the gamma. ${NOV}
MASTER GAMMA|The overall gamma, in steps of 0.01.|0.30…0.75|0.45
F-REC DYNAMIC LVL|Dynamic range of FILM-REC.|200%…600%(100% step)|600%|Works only with FILM-REC.
F-REC BLACK STR LVL|Black stretch of FILM-REC.|0%…30%|0%|Works only with FILM-REC.
V-REC KNEE SLOPE|Knee slope of VIDEO-REC.|150%…500%(50% step)|500%|Works only with VIDEO-REC.
V-REC KNEE POINT|Knee point of VIDEO-REC.|30%…107%|30%|Works only with VIDEO-REC.
BLACK GAMMA|Curve of the dark areas. Below 0 they are compressed, above 0 they are lifted.|−8…8|0|The factory setting is −4 in F3:SPARK and 6 in F4:B.STR.
B.GAMMA RANGE|How far up BLACK GAMMA works: 1 is about 20%, 2 about 30% and 3 about 40%.|1, 2, 3|1|The factory setting is 2 in F3:SPARK and F4:B.STR.
## KNEE SETTING|Compression of the highlights. ${NOV}
KNEE MODE|Automatic, manual or no knee.|AUTO, MANUAL, OFF|AUTO
A.KNEE RESPONSE|Speed of the automatic knee. A lower value is faster.|1…8|4
KNEE POINT|The level where compression starts, in steps of 0.5%.|70.0%…107.0%(0.5% step)|93.0%
KNEE SLOPE|How strong the compression is.|0…99|99
HLG KNEE SW|Switches the knee for HLG on or off.|oo|OFF
HLG KNEE POINT|The level where the HLG knee starts.|55…100|55
HLG KNEE SLOPE|How strong the HLG knee is.|0…100|10
## WHITE CLIP SETTING|The upper limit of white. ${NOV}
WHITE CLIP|Switches the limit on or off.|oo|ON
WHITE CLIP LEVEL|The level of the limit.|90%…109%|109%
## .
DRS|Dynamic range stretcher: keeps more detail in very bright areas.|oo|OFF|${FIXV}
DRS EFFECT DEPTH|How strongly DRS compresses the bright areas.|1…3|1|${NOV}
DNR|Noise reduction.|OFF, 1, 2|1
A.IRIS LEVEL|Lets you shift the level of the automatic iris. The A.IRIS LEVEL button does the same.|oo|ON
A.IRIS LEVEL EFFECT|How much brighter or darker the automatic iris makes the picture.|−50…50|0
# AUDIO|Sound inputs, recording and outputs.
## INPUT SETTINGS|Input levels. The INPUT1 and INPUT2 switches on the camera choose between line, microphone and microphone with 48 V.
INPUT1 MIC LEVEL|Input level of the microphone on AUDIO INPUT 1.|−40dB, −50dB, −60dB|−50dB|Works only with the INPUT1 switch at MIC or +48V.
INPUT2 MIC LEVEL|Input level of the microphone on AUDIO INPUT 2.|−40dB, −50dB, −60dB|−50dB|Works only with the INPUT2 switch at MIC or +48V.
INPUT1 LINE LEVEL|Input level of the line device on AUDIO INPUT 1.|4dB, 0dB|0dB|Works only with the INPUT1 switch at LINE.
INPUT2 LINE LEVEL|Input level of the line device on AUDIO INPUT 2.|4dB, 0dB|0dB|Works only with the INPUT2 switch at LINE.
## REC CH SETTINGS|What is recorded on the four audio channels.
${lp(n4,i=>`CH${i} LEVEL|Who sets the recording level of audio channel ${i}: the camera or you.|AUTO, MANUAL|AUTO|${i<3?`With MANUAL, use the AUDIO LEVEL CH${i} dial on the camera. A USER button with AUDIO CH${i} LEVEL switches this too.`:`With MANUAL, use CH${i} LEVEL CONTROL.`}`)}
${lp([3,4],i=>`CH${i} LEVEL CONTROL|The recording level of audio channel ${i}.|0…100|70|Works only with CH${i} LEVEL at MANUAL.`)}
${lp(n4,i=>`CH${i} MIC LOWCUT|Low cut filter on audio channel ${i}, against rumble.|oo|OFF`)}
${lp(n4,i=>`CH${i} LIMITER|Limiter on audio channel ${i} while its level is set by hand.|oo|OFF`)}
HEAD ROOM|The reserve above the standard level.|12dB, 18dB, 20dB|20dB|In AREA 4 the factory setting is 18dB.
## OUTPUT SETTINGS|What you hear and send out.
AUDIO OUT|The channels on the AV OUT connector, the headphones and the built-in speaker. MIX adds two channels together.|CH1, CH2, CH1/2 STEREO, CH1/2 MIX, CH3, CH4, CH3/4 STEREO, CH3/4 MIX|CH1/2 STEREO|With AVCHD, the choices for channels 3 and 4 give channels 1 and 2. The speaker plays CH1/2 STEREO and CH3/4 STEREO in mono.
HDMI OUT CH|The audio channels on the HDMI output.|CH1/2, CH3/4, CH1/2/3/4|CH1/2|Stays at CH1/2 with AVCHD.
## ALARM|Warning sounds.
BATTERY END|Alarm when the battery is empty.|${LVL}|OFF
MEDIA END|Alarm when the memory card is full.|${LVL}|OFF
WARNING|Alarm for a system error or warning.|${LVL}|OFF
# VIDEO OUT/LCD/VF|Video outputs, LCD monitor, viewfinder and what they show.
## .
VIDEO OUT SEL|Which outputs send a picture: SDI OUT and HDMI, or AV OUT and HDMI.|SDI+HDMI, AV+HDMI|SDI+HDMI
## SDI OUT|The SDI output.
OUTPUT SW|Switches the SDI output on or off.|oo|ON
OUT FORMAT|The signal on the SDI output. The choice depends on the system settings.|1920×1080p, 1920×1080i, 1920×1080PsF, 1280×720p, 720×480i, 720×576i|1920×1080i|Page 175 lists which combinations are possible.
3G-SDI OUT|The type of 3G SDI signal. LEVEL-B is the dual link type.|LEVEL-A, LEVEL-B|LEVEL-B|Works only while the output is a 3G SDI signal.
SD-SDI EDH|Adds EDH, error detection data, to a standard definition signal on the SDI output.|oo|ON
SDI REC REMOTE|Starts and stops a recorder on the SDI output together with the camera.|oo|OFF|Cannot be set with REC MODE at INTERVAL.
SDI OUT CHAR|Puts the on-screen information on the SDI output.|oo|OFF|
SDI OUT ZEBRA|Puts the zebra on the SDI output. It follows the zebra settings in EI ASSIST.|oo|OFF|${ZN}
SDI OUT HDR|Standard or high dynamic range on the SDI output.|SDR, HDR|HDR|${HDRN}${SDO}
SDI OUT V-Log|In V-Log, V-Log sends the recorded colours and V-709 sends a normal looking picture for viewing.|V-Log, V-709|V-Log|${NON}${SDO}
## HDMI OUT|The HDMI output.
OUT FORMAT|The signal on the HDMI output. The choice depends on the system settings.|3840×2160p, 3840×2160p(420/8bit), 1920×1080p, 1920×1080i, 1280×720p, 720×480p, 720×576p|1920×1080p|3840×2160p has 4:2:2 colour in 10 bits. Page 175 lists which combinations are possible.
HDMI TC OUT|Sends the time code over HDMI.|oo|OFF
HDMI REC REMOTE|Starts and stops a recorder on the HDMI output together with the camera.|oo|OFF|Needs HDMI TC OUT. Cannot be set with REC MODE at INTERVAL.
HDMI OUT CHAR|Puts the on-screen information on the HDMI output.|oo|OFF|
HDMI OUT ZEBRA|Puts the zebra on the HDMI output. It follows the zebra settings in EI ASSIST.|oo|OFF|${ZN}
HDMI OUT HDR|Standard or high dynamic range on the HDMI output.|SDR, HDR|HDR|${HDRN}${SDO}
HDMI OUT V-Log|In V-Log, V-Log sends the recorded colours and V-709 sends a normal looking picture for viewing.|V-Log, V-709|V-Log|${NON}${SDO}
## AV OUT|The AV OUT connector: composite picture and sound.
OUTPUT SW|Switches the picture and sound on the AV OUT connector on or off.|oo|ON
AV OUT CHAR|Puts the on-screen information on the AV OUT picture.|oo|ON
AV OUT ZEBRA|Puts the zebra on the AV OUT picture. It follows the zebra settings in EI ASSIST.|oo|OFF|${ZN}
## .
SD DOWNCON MODE|How a wide picture is made to fit a standard definition output: SIDE CROP fills the height, LETTER BOX fills the width and SQUEEZE presses the picture together.|SIDE CROP, LETTER BOX, SQUEEZE|LETTER BOX
## LCD|The LCD monitor.
BRIGHTNESS|Brightness of the LCD monitor.|−15…15|0
COLOR LEVEL|Amount of colour on the LCD monitor.|−15…15|0
CONTRAST|Contrast of the LCD monitor.|−30…30|0
BACK LIGHT|Brightness of the backlight. 0 is normal.|−1, 0, 1, 2|0
SELF SHOOT|Shows the picture mirrored or not when you film yourself.|NORMAL, MIRROR|MIRROR
## VF|The viewfinder.
BRIGHTNESS|Brightness of the viewfinder.|−15…15|0
COLOR LEVEL|Amount of colour in the viewfinder.|−15…15|0
CONTRAST|Contrast of the viewfinder.|−30…30|0
VF COLOR|ON shows colour, OFF shows black and white.|oo|ON
EYE SENSOR|How sensitive the eye sensor is.|HIGH, LOW|HIGH
## .
LCD/VF HDR|Standard or high dynamic range on the LCD monitor and viewfinder.|SDR, HDR|HDR|${HDRN}.
LCD/VF V-Log|In V-Log, V-Log shows the recorded colours and V-709 shows a normal looking picture.|V-Log, V-709|V-Log|${NON}.
## INDICATOR|The information on the screen.
${show('FULL AUTO','the sign for the AUTO position of the AUTO/MANUAL switch')}
${show('SLOT1/2 STATUS','the state of the card slots and the space left')}
${show('2 SLOTS FUNC.','the setting of 2 SLOTS FUNC. in the RECORDING menu')}
${show('STREAMING','the streaming state')}
${show('NETWORK','the connection state of the wired LAN, wireless LAN and USB tethering')}
${show('BATTERY REMAIN','the power state')}
${show('REC FORMAT','the recording format')}
${show('FRAME RATE','the FRAME RATE setting of the SCENE FILE menu')}
${show('CLIP NAME','the first eight characters of the name of the next clip')}
${show('BONDING DEVICE','the state of a bonding device','Cannot be switched on unless NETWORK FUNC is OFF.')}
${show('REC REMOTE','the recording control of devices on the SDI and HDMI outputs')}
${show('REC MODE','the interval recording state')}
${show('FBC','the sign for flash band compensation')}
${show('HDR/DRS/V-Log','the sign for HDR, DRS or V-Log')}
${show('O.I.S.','the sign for the image stabiliser')}
${show('SCENE FILE','the name of the scene file',FIXV)}
${show('AREA/FACE','the sign for the area mode, autofocus width or face tracking')}
${show('AUDIO LEVEL METER','the audio level meter')}
${show('GAIN','the gain')}
${show('ND FILTER','the ND filter value')}
${show('SHUTTER','the shutter speed')}
${show('IRIS','the F value and the state of the automatic iris')}
ZOOM/FOCUS|How zoom and focus are shown: as numbers, or in millimetres with feet or metres.|NUMBER, mm/feet, mm/m, OFF|NUMBER
${show('WHITE BALANCE','the colour temperature')}
FACE DETECTION|Shows all face frames, only the main face, or none.|ALL, MAIN FACE, OFF|ALL
DATE/TIME|Shows the date, the time or both.|OFF, DATE, TIME, DATE&TIME|OFF|Not shown while TIME STAMP is in use.
${show('SHOOTING MODE','the sign for the high sensitivity mode')}
${show('MULTI MANUAL','the multi manual function')}
${show('D.ZOOM','the digital zoom')}
${show('IR REC','the IR REC setting of the CAMERA menu')}
${show('PLAYBACK STATUS','the playback state')}
${show('SD CARD WARNING','the warning for an SD card while FILE FORMAT is P2')}
## MARKER|Guide lines on the screen.
CENTER MARKER|Mark in the middle: 1 is a large cross, 2 a large open cross, 3 a small cross and 4 a small open cross.|1, 2, 3, 4, OFF|1
SAFETY MARKER|Safety zone: 1 is a box, 2 shows only the corners.|1, 2, OFF|2
SAFETY AREA|Size of the safety zone.|80%…100%|90%
FRAME MARKER|Shows the borders of another picture shape.|4:3, 13:9, 14:9, 1.85:1, 2.35:1, OFF|OFF
FRAME COLOR|Colour of the frame marker.|WHITE, BLACK, RED, GREEN, BLUE, YELLOW|WHITE
## FOCUS ASSIST|Help with focusing by hand.
FOCUS ASSIST SW|What the FOCUS ASSIST button does: enlarge the picture or colour the sharp edges.|EXPAND, PEAKING|EXPAND
EXPAND MODE|How long the enlarged picture stays: ten seconds, until you press again, or until you record.|10SEC, HOLD, UNTIL REC|10SEC
EXPAND VALUE|How much the picture is enlarged.|×2, ×3, ×4|×2
PEAKING LEVEL|Strength of the coloured edges.|LOW, MID, HIGH|MID
PEAKING COLOR|Colour of the edges.|RED, GREEN, WHITE|RED
BLACK & WHITE|Shows the picture in black and white, always or only during peaking.|ON, OFF, DURING PEAKING|OFF
DETAIL|Stronger contours on the screen, to focus more easily.|oo|ON
DETAIL LEVEL|Strength of those contours.|−3…3|0
DETAIL FREQ.|Frequency of those contours.|HIGH, LOW|LOW
## EI ASSIST|Help with exposure.
ZEBRA|Stripes on bright areas. MOMENT shows them for about five seconds after you press a USER button with ZEBRA.|MOMENT, ON, OFF|OFF|${FIXV}
ZEBRA1 DETECT|Level of zebra pattern 1.|0%…109%|80%|${NOV}
ZEBRA2 DETECT|Level of zebra pattern 2.|0%…109%|100%|${NOV}
ZEBRA2|Zebra pattern 2: on, off or SPOT.|ON, SPOT, OFF|OFF|${NOV}
WFM MODE|What the WFM button shows: the waveform, the vectorscope or both in turn.|WAVE, VECTOR, WAVE/VECTOR|WAVE
WFM TRANSPARENCE|How far you can see through the waveform monitor.|0%, 25%, 50%|25%
Y GET UNIT|Unit of the brightness reading.|%, STOP|%|Stays at % while GAIN/ISO MODE is dB.
## LEVEL GAUGE|The spirit level on the screen.
LEVEL GAUGE|Shows or hides the level.|oo|ON
LEVEL GAUGE RESET|Puts the reference that you stored with LEVEL GAUGE SET back to the factory setting.|yn|
`;
})();

/* Panasonic AJ-PX270 menu (manual p. 130-156). Names, options and factory settings follow the operating instructions VQT5J83A-11(E); explanations are in our own words.
   One line per setting:  NAME | what it does | options | factory setting | note.   # = menu, ## = group inside it ("## ." = back to lines in the menu itself), @ = manual page.
   "oo" = ON, OFF.  "ed" = ENABLE, DISABLE. */
(()=>{
const TXT=`
@133
# SCENE FILE|The look of the picture, kept in six scene files. Not available while the thumbnail screen is open.
FILE SELECT|Picks one of the six scene files.|F1:, F2:FLUO., F3:SPARK, F4:B-STR, F5:CINE V, F6:CINE D|F1:
NAME EDIT|The name of the scene file, up to six characters.
LOAD/SAVE/INITIALIZE|Loads a scene file, saves the current settings as scene file 1 to 6 with a title, or puts it back to the factory settings.|LOAD, SAVE, INITIALIZE
VFR|Allows a variable frame rate, for slow or fast motion.|oo|OFF
FRAME RATE|How many frames per second the camera shoots with VFR on.|60fps, 54fps, 48fps, 44fps, 40fps, 36fps, 34fps, 32fps, 30fps, 28fps, 27fps, 26fps, 25fps, 24fps, 22fps, 21fps, 20fps, 18fps, 15fps, 12fps, 9fps, 6fps, 4fps, 2fps, 1fps, 50fps, 45fps, 42fps, 37fps, 23fps|24fps
SYNC SCAN TYPE|Shows the synchro scan speed as a time or as the opening angle of the shutter.|sec, deg|sec
SYNCHRO SCAN|The speed of synchro scan, for filming a television and other screens.||1/60.0|The range depends on the format: at 59.94 Hz from 1/60.0 (60i, 60P), 1/30.0 (30P) or 1/24.0 (24P) to 1/249.8. At 50 Hz from 1/50.0 or 1/25.0 (25P) to 1/250.0. As an angle from 3.0 to 360.0 degrees in steps of 0.5.
MASTER DTL|The sharpening as a whole.|−31…31|0
DTL CORING|Keeps noise out of the sharpening.|0…60|1
## DETAIL SETTING|More settings for the sharpening.
DETAIL|All sharpening on or off.|oo|ON
V.DTL LEVEL|Strength of the sharpening from top to bottom.|−7…7|0
H.DTL FREQ.|How fine the detail is that gets sharpened from left to right.|−7…7|0
V. DTL FREQ.|How fine the detail is that gets sharpened from top to bottom.|0…2|1
LEVEL DEPEND.|Less sharpening in the dark parts. With a high value also in the bright parts.|−7…7|0
KNEE APE LVL|Sharpening in the bright parts.|OFF, 1, 2, 3, 4, 5|2
DTL GAIN(+)|Strength of the bright side of the outlines.|−31…31|0
DTL GAIN(−)|Strength of the dark side of the outlines.|−31…31|0
## .
@134
SKIN TONE DTL A|Uses the sharpening for skin with table A, alone or together with B and C.|oo|OFF
SKIN TONE DTL B|Uses the sharpening for skin with table B, alone or together with A and C.|oo|OFF
SKIN TONE DTL C|Uses the sharpening for skin with table C, alone or together with A and B.|oo|OFF
SKIN TONE ZEBRA|Marks the skin area with stripes in the viewfinder.|oo|ON|Only when table A, B or C is on.
## SKIN TONE DTL SETTING|Which skin colour belongs to each table.
DETECT TABLE|The table that you fill or change.|A, B, C|A
SKIN TONE GET|Reads the colour near the centre mark into the table chosen at DETECT TABLE.
SKIN DTL EFFECT|How strongly the skin tone sharpening works.|0…31|16
I CENTER|The middle of the skin area on the I axis.|0…255|35
I WIDTH|The width of the skin area along the I axis.|0…255|55
Q WIDTH|The width of the skin area along the Q axis.|0…90|10
Q PHASE|Turns the skin area, measured from the Q axis.|−180…179|0
## RB GAIN CONTROL SETTING|The red and blue gain at each position of the WHITE BAL switch.
R GAIN AWB PRE|Red gain at WHITE BAL PRST.|−200…200|0
B GAIN AWB PRE|Blue gain at WHITE BAL PRST.|−200…200|0
R GAIN AWB A|Red gain at WHITE BAL A.|−200…200|0
B GAIN AWB A|Blue gain at WHITE BAL A.|−200…200|0
R GAIN AWB B|Red gain at WHITE BAL B.|−200…200|0
B GAIN AWB B|Blue gain at WHITE BAL B.|−200…200|0
AWB A GAIN OFFSET|After an automatic white balance at A: ON keeps your red and blue gain, OFF puts them back to 0.|oo|OFF
AWB B GAIN OFFSET|After an automatic white balance at B: ON keeps your red and blue gain, OFF puts them back to 0.|oo|OFF
@135
## COLOR TEMP Ach SETTING|The colour temperature of white balance memory A.
COLOR TEMP|The colour temperature at WHITE BAL A. After an automatic white balance you can change it here.||3200K|From 2000K to 15000K. The manual does not list the steps.
R Gain|The red output at WHITE BAL A.|−400…400|0
B Gain|The blue output at WHITE BAL A.|−400…400|0
G AXIS|The green axis at WHITE BAL A. It changes red and blue together.|−400…400|0
## COLOR TEMP Bch SETTING|The colour temperature of white balance memory B.
COLOR TEMP|The colour temperature at WHITE BAL B. After an automatic white balance you can change it here.||3200K|From 2000K to 15000K. The manual does not list the steps.
R Gain|The red output at WHITE BAL B.|−400…400|0
B Gain|The blue output at WHITE BAL B.|−400…400|0
G AXIS|The green axis at WHITE BAL B. It changes red and blue together.|−400…400|0
## .
CHROMA LEVEL|How strong all colours are. OFF gives a picture without colour.|−99%…40%, OFF|0%
CHROMA PHASE|A fine change of the hue of all colours.|−31…31|0
MATRIX|The set of colours: for outdoors and halogen lamps (NORM1), more vivid (NORM2), for fluorescent lamps (FLUO.) or for a cinema look (CINELIKE).|NORM1, NORM2, FLUO., CINELIKE|NORM1
## MATRIX SETTING|Changes the linear matrix colour by colour.
MATRIX R-G|The matrix between red and green.|−63…63|0
MATRIX R-B|The matrix between red and blue.|−63…63|0
MATRIX G-R|The matrix between green and red.|−63…63|0
MATRIX G-B|The matrix between green and blue.|−63…63|0
MATRIX B-R|The matrix between blue and red.|−63…63|0
MATRIX B-G|The matrix between blue and green.|−63…63|0
## COLOR CORRECTION SETTING|Changes separate colours: how strong they are (SAT) and their hue (PHASE).
R (SAT)|How strong red is.|−63…63|0
R (PHASE)|The hue of red.|−63…63|0
@136
R-R-Mg (SAT)|How strong the step between red and red-magenta is.|−63…63|0
R-R-Mg (PHASE)|The hue of the step between red and red-magenta.|−63…63|0
R-Mg (SAT)|How strong the range between red and magenta is.|−63…63|0
R-Mg (PHASE)|The hue of the range between red and magenta.|−63…63|0
Mg (SAT)|How strong magenta is.|−63…63|0
Mg (PHASE)|The hue of magenta.|−63…63|0
Mg-B (SAT)|How strong the range between magenta and blue is.|−63…63|0
Mg-B (PHASE)|The hue of the range between magenta and blue.|−63…63|0
B (SAT)|How strong blue is.|−63…63|0
B (PHASE)|The hue of blue.|−63…63|0
B-Cy (SAT)|How strong the range between blue and cyan is.|−63…63|0
B-Cy (PHASE)|The hue of the range between blue and cyan.|−63…63|0
Cy (SAT)|How strong cyan is.|−63…63|0
Cy (PHASE)|The hue of cyan.|−63…63|0
Cy-G (SAT)|How strong the range between cyan and green is.|−63…63|0
Cy-G (PHASE)|The hue of the range between cyan and green.|−63…63|0
G (SAT)|How strong green is.|−63…63|0
G (PHASE)|The hue of green.|−63…63|0
G-Yl (SAT)|How strong the range between green and yellow is.|−63…63|0
G-Yl (PHASE)|The hue of the range between green and yellow.|−63…63|0
Yl (SAT)|How strong yellow is.|−63…63|0
Yl (PHASE)|The hue of yellow.|−63…63|0
Yl-Yl-R (SAT)|How strong the step between yellow and yellow-red is.|−63…63|0
Yl-Yl-R (PHASE)|The hue of the step between yellow and yellow-red.|−63…63|0
@137
Yl-R (SAT)|How strong the range between yellow and red is.|−63…63|0
Yl-R (PHASE)|The hue of the range between yellow and red.|−63…63|0
Yl-R-R (SAT)|How strong the step between yellow-red and red is.|−63…63|0
Yl-R-R (PHASE)|The hue of the step between yellow-red and red.|−63…63|0
## .
MASTER PED|The black level of the whole picture.|−200…200|16
## RGB BLACK CONTROL SETTING|The black level of each colour.
R PED|The black level of red.|−100…100|0
G PED|The black level of green.|−100…100|0
B PED|The black level of blue.|−100…100|0
PEDESTAL OFFSET|After an automatic black balance: ON keeps your red, green and blue black levels, OFF puts them back to 0.|oo|OFF
## .
GAMMA MODE SEL|The shape of the curve. SD lifts dark parts more than HD. FILMLIKE1 to 3 keep more and more of the highlights. FILM-REC and VIDEO-REC are cine curves.|HD, SD, FILMLIKE1, FILMLIKE2, FILMLIKE3, FILM-REC, VIDEO-REC|HD
## GAMMA SETTING|Details of the brightness curve.
MASTER GAMMA|The gamma, in steps of 0.01.|0.30…0.75|0.45
F-REC DYNAMIC LVL|The dynamic range with FILM-REC.|200%, 300%, 400%, 500%, 600%|600%|Only works with FILM-REC.
F-REC BLACK STR LVL|How far black is opened up with FILM-REC.|0%…30%|0%|Only works with FILM-REC.
V-REC KNEE SLOPE|The knee slope with VIDEO-REC.|150%, 200%, 250%, 300%, 350%, 400%, 450%, 500%|500%|Only works with VIDEO-REC.
V-REC KNEE POINT|The knee point with VIDEO-REC.|30%…107%|30%|Only works with VIDEO-REC.
BLACK GAMMA|The curve in the dark parts. Minus presses them together, plus opens them up.|−8, −7, −6, −5, −4, −3, −2, −1, OFF, 1, 2, 3, 4, 5, 6, 7, 8|OFF
B. GAMMA RANGE|Up to which level BLACK GAMMA works: about 20% (1), 30% (2) or 40% (3).|1, 2, 3|1
## KNEE SETTING|How the bright parts are pressed together.
KNEE MODE|Presses the bright parts together: by itself (AUTO), as you set it (MANUAL) or not.|AUTO, MANUAL, OFF|AUTO
A.KNEE RESPONSE|The speed of the automatic knee. A low number is faster.|1…8|4
@138
KNEE MASTER POINT|The level where the bright parts start to be pressed together, in steps of 0.5%.|70.0%…107.0% (0.5 step)|93.0%
KNEE MASTER SLOPE|How strongly they are pressed together.|0…99|85
KNEE MASTER SLOPE Rch|The knee slope of red.|−31…31|0
KNEE MASTER SLOPE Bch|The knee slope of blue.|−31…31|0
## .
HI-COLOR SW|Gives strong colours more room.|oo|ON
HI-COLOR LVL|How much room HI-COLOR gives.|1…32|32
## WHITE CLIP SETTING|The limit for white.
WHITE CLIP|Limits white to WHITE CLIP LVL.|oo|ON
WHITE CLIP LVL|The highest level of white.|90%…109%|109%
Rch CLIP LVL|The white limit for red.|−31…31|0
Bch CLIP LVL|The white limit for blue.|−31…31|0
## .
DRS|Dynamic range stretcher: keeps more detail in dark and bright parts together.|oo|OFF
DRS EFFECT DEPTH|How strongly DRS presses the bright parts together.|1, 2, 3|1
A.IRIS LEVEL|Lets you change the level that the automatic iris aims for.|oo|ON
A.IRIS LEVEL EFFECT|How bright the automatic aperture makes the picture. Higher is brighter.|−50…50|0
# SYSTEM MODE|What the camera records: lines, frequency and codec.
LINE&FREQ|The number of lines and the frequency.|1080-59.94P, 1080-50P, 1080-59.94i, 1080-50i, 1080-23.98PsF, 720-59.94P, 720-50P, 480-59.94i, 576-50i||The camera must restart after a change.
REC FORMAT|The codec and frame rate of the recording.|AVC-I200/60P, AVC-I200/60i, AVC-I200/50P, AVC-I200/50i, AVC-I200/30PN, AVC-I200/25PN, AVC-I200/24PN, AVC-I100/60P, AVC-I100/60i, AVC-I100/50P, AVC-I100/50i, AVC-I100/30PN, AVC-I100/24PN, AVC-I100/25PN, AVC-I50/60P, AVC-I50/60i, AVC-I50/50P, AVC-I50/50i, AVC-G50/60P, AVC-G50/60i, AVC-G50/50P, AVC-G50/50i, AVC-G25/60P, AVC-G25/60i, AVC-G25/50P, AVC-G25/50i, AVC-G12/60P, AVC-G12/60i, AVC-G12/50P, AVC-G12/50i, DVCPRO HD/60P, DVCPRO HD/60i, DVCPRO HD/50P, DVCPRO HD/50i, DVCPRO50/60i, DVCPRO50/50i, DVCPRO/60i, DVCPRO/50i, DV/60i, DV/50i
CAMERA MODE|How the camera films in SD.|60i, 50i, 30P, 25P
AUDIO SMPL RES|The depth of the sound.|16BIT, 24BIT||A choice with AVC-I100 and AVC-I50. With other formats it is fixed.
ASPECT CONV|How a wide picture is recorded in 480i and 576i: cut the sides, bars above and below, or squeeze.|SIDE CROP, LETTER BOX, SQUEEZE|SIDE CROP
@139
SCAN REVERSE|Turns the picture upside down and left to right.|oo|OFF
SETUP|The black step in the 480i picture.|0%, 7.5%A
SHOOTING MODE|NORMAL for normal light, HIGH SENS. for dark places. The viewfinder then shows H.SENS.|NORMAL, HIGH SENS.|NORMAL
# USER SW|What the eight USER buttons do.
USER1|What the FOCUS ASSIST button does (USER1).|INHIBIT, SCENE FILE SEL, LEVEL GAUGE, LEVEL GAUGE RESET, WFM, D.ZOOM, DRS, FBC, S.GAIN, 1S.EXP., ATW, ATW LOCK, SPOTLIGHT, BACKLIGHT, BLACKFADE, WHITEFADE, A.IRIS LEVEL, IRIS, Y GET, FOCUS ASSIST, FOCUS MACRO, OIS, FAST ZOOM, ZEBRA, EVF ON/OFF, PRE REC, TEXT MEMO, SHOT MARK, DEL LAST CLIP, SLOT SEL, REC MEDIA, AUDIO MON SEL, REC CHECK, BACKGR REC PAUSE, USB MODE, PLAYLIST, REC DURING UPLOAD, UPLOAD LIST, STREAMING START, LOAD USER FILE|FOCUS ASSIST
USER2|What the MACRO button does (USER2).|INHIBIT, SCENE FILE SEL, LEVEL GAUGE, LEVEL GAUGE RESET, WFM, D.ZOOM, DRS, FBC, S.GAIN, 1S.EXP., ATW, ATW LOCK, SPOTLIGHT, BACKLIGHT, BLACKFADE, WHITEFADE, A.IRIS LEVEL, IRIS, Y GET, FOCUS ASSIST, FOCUS MACRO, OIS, FAST ZOOM, ZEBRA, EVF ON/OFF, PRE REC, TEXT MEMO, SHOT MARK, DEL LAST CLIP, SLOT SEL, REC MEDIA, AUDIO MON SEL, REC CHECK, BACKGR REC PAUSE, USB MODE, PLAYLIST, REC DURING UPLOAD, UPLOAD LIST, STREAMING START, LOAD USER FILE|FOCUS MACRO
USER3|What the OIS button does (USER3).|INHIBIT, SCENE FILE SEL, LEVEL GAUGE, LEVEL GAUGE RESET, WFM, D.ZOOM, DRS, FBC, S.GAIN, 1S.EXP., ATW, ATW LOCK, SPOTLIGHT, BACKLIGHT, BLACKFADE, WHITEFADE, A.IRIS LEVEL, IRIS, Y GET, FOCUS ASSIST, FOCUS MACRO, OIS, FAST ZOOM, ZEBRA, EVF ON/OFF, PRE REC, TEXT MEMO, SHOT MARK, DEL LAST CLIP, SLOT SEL, REC MEDIA, AUDIO MON SEL, REC CHECK, BACKGR REC PAUSE, USB MODE, PLAYLIST, REC DURING UPLOAD, UPLOAD LIST, STREAMING START, LOAD USER FILE|OIS
USER4|What the ZEBRA button does (USER4).|INHIBIT, SCENE FILE SEL, LEVEL GAUGE, LEVEL GAUGE RESET, WFM, D.ZOOM, DRS, FBC, S.GAIN, 1S.EXP., ATW, ATW LOCK, SPOTLIGHT, BACKLIGHT, BLACKFADE, WHITEFADE, A.IRIS LEVEL, IRIS, Y GET, FOCUS ASSIST, FOCUS MACRO, OIS, FAST ZOOM, ZEBRA, EVF ON/OFF, PRE REC, TEXT MEMO, SHOT MARK, DEL LAST CLIP, SLOT SEL, REC MEDIA, AUDIO MON SEL, REC CHECK, BACKGR REC PAUSE, USB MODE, PLAYLIST, REC DURING UPLOAD, UPLOAD LIST, STREAMING START, LOAD USER FILE|ZEBRA
USER5|What the WFM button does (USER5).|INHIBIT, SCENE FILE SEL, LEVEL GAUGE, LEVEL GAUGE RESET, WFM, D.ZOOM, DRS, FBC, S.GAIN, 1S.EXP., ATW, ATW LOCK, SPOTLIGHT, BACKLIGHT, BLACKFADE, WHITEFADE, A.IRIS LEVEL, IRIS, Y GET, FOCUS ASSIST, FOCUS MACRO, OIS, FAST ZOOM, ZEBRA, EVF ON/OFF, PRE REC, TEXT MEMO, SHOT MARK, DEL LAST CLIP, SLOT SEL, REC MEDIA, AUDIO MON SEL, REC CHECK, BACKGR REC PAUSE, USB MODE, PLAYLIST, REC DURING UPLOAD, UPLOAD LIST, STREAMING START, LOAD USER FILE|WFM
USER6|What the A.IRIS.LEVEL button does (USER6).|INHIBIT, SCENE FILE SEL, LEVEL GAUGE, LEVEL GAUGE RESET, WFM, D.ZOOM, DRS, FBC, S.GAIN, 1S.EXP., ATW, ATW LOCK, SPOTLIGHT, BACKLIGHT, BLACKFADE, WHITEFADE, A.IRIS LEVEL, IRIS, Y GET, FOCUS ASSIST, FOCUS MACRO, OIS, FAST ZOOM, ZEBRA, EVF ON/OFF, PRE REC, TEXT MEMO, SHOT MARK, DEL LAST CLIP, SLOT SEL, REC MEDIA, AUDIO MON SEL, REC CHECK, BACKGR REC PAUSE, USB MODE, PLAYLIST, REC DURING UPLOAD, UPLOAD LIST, STREAMING START, LOAD USER FILE|A.IRIS LEVEL
@140
USER7|What the SLOT SEL button does (USER7).|INHIBIT, SCENE FILE SEL, LEVEL GAUGE, LEVEL GAUGE RESET, WFM, D.ZOOM, DRS, FBC, S.GAIN, 1S.EXP., ATW, ATW LOCK, SPOTLIGHT, BACKLIGHT, BLACKFADE, WHITEFADE, A.IRIS LEVEL, IRIS, Y GET, FOCUS ASSIST, FOCUS MACRO, OIS, FAST ZOOM, ZEBRA, EVF ON/OFF, PRE REC, TEXT MEMO, SHOT MARK, DEL LAST CLIP, SLOT SEL, REC MEDIA, AUDIO MON SEL, REC CHECK, BACKGR REC PAUSE, USB MODE, PLAYLIST, REC DURING UPLOAD, UPLOAD LIST, STREAMING START, LOAD USER FILE|SLOT SEL
USER8|What the IRIS button does (USER8).|INHIBIT, SCENE FILE SEL, LEVEL GAUGE, LEVEL GAUGE RESET, WFM, D.ZOOM, DRS, FBC, S.GAIN, 1S.EXP., ATW, ATW LOCK, SPOTLIGHT, BACKLIGHT, BLACKFADE, WHITEFADE, A.IRIS LEVEL, IRIS, Y GET, FOCUS ASSIST, FOCUS MACRO, OIS, FAST ZOOM, ZEBRA, EVF ON/OFF, PRE REC, TEXT MEMO, SHOT MARK, DEL LAST CLIP, SLOT SEL, REC MEDIA, AUDIO MON SEL, REC CHECK, BACKGR REC PAUSE, USB MODE, PLAYLIST, REC DURING UPLOAD, UPLOAD LIST, STREAMING START, LOAD USER FILE|IRIS
# SW MODE|How the switches and the helping functions work. Not available while the thumbnail screen is open.
LOW GAIN|The gain at position L of the GAIN switch.|−3dB…18dB (1 step)|0dB|Negative values need HIGH SENS. at SHOOTING MODE.
MID GAIN|The gain at position M of the GAIN switch.|−3dB…18dB (1 step)|6dB|Negative values need HIGH SENS. at SHOOTING MODE.
HIGH GAIN|The gain at position H of the GAIN switch.|−3dB…18dB (1 step)|12dB|Negative values need HIGH SENS. at SHOOTING MODE.
SUPER GAIN|The extra gain on a USER button with S.GAIN. With ALL each press goes on: 24, 30, 36 dB, off.|24dB, 30dB, 36dB, ALL|36dB
OIS|The image stabiliser.|oo|ON|A USER button can switch it too.
ATW|Gives a position of the WHITE BAL switch the automatic tracking white balance.|Ach, Bch, PRE, OFF|OFF
ATW SPEED|How fast auto tracking white balance follows.|FAST, NORMAL, SLOW|NORMAL
ATW TARGET R|Shifts red in the white balance that auto tracking aims for.|−10…10|0
ATW TARGET B|Shifts blue in the white balance that auto tracking aims for.|−10…10|0
W.BAL PRESET|The colour temperature at PRST of the WHITE BAL switch.|3200K, 5600K, VAR|3200K
W.BAL VAR|The colour temperature of the preset VAR, from 2000K to 15000K. You can also use the SEL/PUSH SET dial.||3200K|Works with VAR at W.BAL PRESET and the WHITE BAL switch at PRST.
H.ZOOM SPEED|The speed of the HANDLE ZOOM lever with its switch at FIX.|1…99|50
PUSH AF MODE|How PUSH AUTO focuses: fast until the picture is sharp (TURBO), or for as long as you hold it (NORMAL).|TURBO, NORMAL|TURBO
@141
MF ASSIST|With manual focus, the camera does the last bit by itself.|oo|OFF|It can fail when the picture is far out of focus. It does not work with a remote control at CAM REMOTE.
FOCUS ASSIST MODE|How focus assist helps: it enlarges the centre (EXPAND) or gives outlines a red colour (IN RED).|EXPAND, IN RED|EXPAND
MACRO|Lets you focus on things close by.|oo|OFF|A USER button can switch it too.
MACRO MODE|Where macro works: only at the wide side of the zoom (WIDE), or at the tele side too (ALL).|WIDE, ALL|WIDE
A.IRIS SPEED|How fast the automatic iris reacts.|FAST, NORMAL, SLOW|NORMAL
A.IRIS WINDOW|Where it measures: near the centre, near the bottom, or a spot in the centre.|NORM1, NORM2, CENTER|NORM1
AREA MODE|What happens in the area that you choose with the control stick while shooting: focus, iris, reading the brightness (Y GET), or two together.|INHIBIT, FOCUS, IRIS, Y GET, FOCUS/IRIS, FOCUS/Y GET|INHIBIT
WFM MODE|What the WFM button shows on the LCD: waveform, vector, or both after each other.|WAVE, VECTOR, WAVE/VECTOR|WAVE
ZEBRA|Shows stripes on bright parts of the picture.|oo|OFF|A USER button can switch it too.
ZEBRA MODE|Keeps the zebra on (CONTINUE), or shows it for about five seconds (MOMENT).|CONTINUE, MOMENT|MOMENT
BARS TYPE|The type of colour bars. SPLIT is meant for satellite news gathering.|SMPTE, FULL BARS, SPLIT, ARIB|SMPTE
FRONT REC|Lets the REC button on the front work, or not.|INHIBIT, ACTIVE|ACTIVE
ZOOM/FOCUS|Who works zoom and focus with IP remote control: the remote side or the camera.|IP REMOTE, CAMERA|IP REMOTE
# AUTO SW|What the camera sets by itself when the AUTO/MANUAL switch is at AUTO. Not available while the thumbnail screen is open.
@142
A.IRIS|Automatic iris in auto mode. The IRIS button then does nothing.|oo|ON
AGC|Automatic gain in auto mode.|oo|ON|Needs A.IRIS at ON.
AGC LIMIT|The most gain that AGC may use.|3dB, 6dB, 12dB, 18dB|6dB
AGC POINT|The iris value from which AGC takes over from the automatic iris.|F4.0, F5.6|F4.0
A.SHUTTER|Automatic shutter in auto mode.|oo|ON|Needs A.IRIS at ON.
A.SHUTTER LIMIT|The fastest shutter that A.SHUTTER may use.|1/100, 1/120, 1/250|1/250
A.SHUTTER POINT|The iris value from which the automatic shutter takes over from the automatic iris.|F8.0, F9.6|F8.0
ATW|Automatic tracking white balance in auto mode. The WHITE BAL switch and the USER buttons then cannot turn it on or off.|oo|ON|A USER button with ATW LOCK can hold the value.
AF|Automatic focus in auto mode. The FOCUS switch then does nothing.|oo|ON
# RECORDING SETUP|Ways of recording, proxy, user bits and data.
REC MEDIA|Shows or hides which kind of card is chosen, P2 or microP2.|microP2, P2|microP2
FILE SPLIT|Cuts a long recording into files of 4 GB (SPLIT) or 128 seconds (SHORT SPLIT), or keeps one file (ONE FILE, for AVC-LongG on microP2 cards above 32 GB).|ONE FILE, SPLIT, SHORT SPLIT|SPLIT|A clip in one file cannot be copied to a P2 card, a 32 GB microP2 card or a storage device, and there is no proxy recording.
RECORDING|Normal, one short cut at a time with pauses (INTERVAL), one short cut per press (ONE SHOT), or round and round over two cards (LOOP).|NORMAL, INTERVAL, ONE SHOT, LOOP|NORMAL
## RECORDING SETTING|Times for interval and one-shot recording.
RECORDING HOLD|Remembers RECORDING after switching off.|oo|OFF
@143
ONE SHOT TIME|The length of one cut with ONE SHOT.|1frm, 2frm, 4frm, 8frm, 16frm, 1s|1frm
INTERVAL TIME|The time between two cuts with INTERVAL.|2frm, 4frm, 8frm, 16frm, 1s, 2s, 5s, 10s, 30s, 1min, 5min, 10min|2frm
START DELAY|Waits about one second before an interval or one-shot recording starts.|oo|OFF
## .
PRE REC|Also keeps the time before you press REC: about three seconds in HD, about seven in SD.|oo|OFF
ONE CLIP REC|Joins several recordings into one clip.|oo|OFF
SIMUL REC|Records the same on two cards.|oo|OFF
BACKGROUND REC|Records without a break on the microP2 card in slot 2, also while slot 1 is stopped, so that you miss nothing.|oo|OFF|Hold a USER button with BACKGR REC PAUSE about five seconds to stop it.
## DUAL CODEC SETTING|A small proxy file next to the main recording, or a stream.
CODEC USAGE|Where the small proxy file goes: P2 card, P2 and SD card, or out as a stream.|PROXY REC(P2), PROXY REC(P2&SD), STREAMING, OFF|OFF|If you cannot change it, look at PROXY REC MODE or STREAMING MODE first.
PROXY REC MODE|The quality of the proxy file.|LOW 2CH MOV, HQ 2CH MOV, SHQ 2CH MOV, AVC-G6 2CH MOV|HQ 2CH MOV
STREAMING MODE|The quality of the stream.|LOW, HQ, AVC-G6, SHQ (QoS), AVC-G (QoS)|HQ
PROXY DISP|Shows how the proxy recording and the SD card are doing. With OFF you only see warnings, for three seconds.|oo|OFF
QoS MAX RATE|The highest data rate of the stream.|256Kbps, 512Kbps, 1Mbps, 1.5Mbps, 2.5Mbps, 3.5Mbps, 6Mbps, 9Mbps|9Mbps|Used when the camera starts the stream (START TRIGGER at CAMERA). 9Mbps is not possible with SHQ (QoS).
QoS MIN RATE|The lowest data rate of the stream.|256Kbps, 512Kbps, 1Mbps, 1.5Mbps, 2.5Mbps, 3.5Mbps, 6Mbps, 9Mbps|256Kbps|Used when the camera starts the stream (START TRIGGER at CAMERA).
STREAMING LATENCY|For a stream that you start at the camera: a steady stream (NORMAL) or less delay (SHORT).|NORMAL, SHORT|NORMAL
## .
START TEXT MEMO|Adds a text memo at the start of each recording.|oo|OFF
TIME STAMP|Burns the date and time into the recorded picture.|oo|OFF
DF MODE|Drop frame or non-drop frame.|DF, NDF|DF
@144
TCG|When the time code runs: always (FREE RUN) or only while recording (REC RUN).|FREE RUN, REC RUN|REC RUN|With variable frame rate it can switch to REC RUN by itself.
TC PRESET|The time code to start from.
UBG MODE|What the user bits hold: your own value, time, date, time code or frame rate.|USER, TIME, DATE, EXT, TCG, FRAME RATE, REGEN|USER
UB PRESET|Your own user bits.|||Needs USER at UBG MODE.
VITC UBG MODE|The same for the user bits in the VITC.|USER/EXT, TIME, DATE, TCG, FRAME RATE, REGEN|USER/EXT
## REC META DATA|Data that is stored with each clip.
LOAD|Reads a metadata file from the SD card.
RECORD|Adds the loaded data to each recording.|oo|OFF
USER CLIP NAME|The clip name. With RECORD at ON: the loaded name (TYPE1), or that name with a counter (TYPE2). With OFF: the same as GLOBAL CLIP ID (TYPE1) or as CLIP NAME (TYPE2).|TYPE1, TYPE2|TYPE1
CARD SERIAL|Stores the serial number and type of the card as a text memo with the clip.|oo|OFF
INITIALIZE|Clears all loaded data.
PROPERTY|Shows the loaded data, so that you can correct it.
LANGUAGE|The language of the clip data.|ENGLISH, JAPANESE||Only with NTSC (J) as region.
# CLIP|Work on clips: copy, delete and their data. Only available while the thumbnail screen is open.
REPOSITION|Which clips the thumbnail screen shows. NG CLIPS are the damaged ones.|ALL CLIP, SAME FORMAT CLIPS, SELECTED CLIPS, MARKED CLIPS, TEXT MEMO CLIPS, SLOT CLIPS, NG CLIPS|ALL CLIP
DELETE|Deletes the selected clips.
@145
FORMAT|Erases a card.|SLOT 1, SLOT 2, SLOT 3, SD CARD||Everything on the card is lost.
FORMAT(STORAGE)|Prepares the storage device at USB3.0 HOST, as TYPE S or FAT.|TYPE S, FAT||Only while the storage explorer or its thumbnails are on screen.
COPY|Copies the selected clips.|SLOT 1, SLOT 2, SLOT 3, SD CARD, STORAGE, FTP, FTP(PROXY)
EXPORT|Copies a whole card to a storage device or FTP. The SD card can only go to FTP.|ALL SLOT, SLOT 1, SLOT 2, SLOT 3, SD CARD
IMPORT|Copies clips from a storage device or FTP back to a card, a whole card at a time.|SLOT 1, SLOT 2, SLOT 3, SD CARD
REPAIR|Tries to repair a damaged clip with a yellow sign.
RE-CONNECT|Joins the parts of a clip that was recorded over more than one card.
EXCH. THUMBNAIL|Uses the picture at a text memo as the thumbnail.
EXPLORE|Opens the screen of a storage device or an FTP server.|STORAGE, FTP
AUTHENTICATE|Asks for the CPS password of a card that is marked AUTH NG CARD.
CHANGE PARTITION NAME|Gives a partition of the storage device another name.|||Only for TYPE S, in the storage explorer.
DELETE LAST PARTITION|Deletes the last partition of the storage device.|||Only in the storage explorer.
DELETE FOLDER|Deletes folders on a FAT storage device.
## PROPERTY|Information about clips and cards.
CLIP PROPERTY|Shows the details of a clip. Some can be corrected.
CARD STATUS|Shows the state of the cards in the slots.
CPS PASSWORD|The password for encrypted microP2 cards: load it from an SD card, type it, or delete it.|LOAD, SET, DELETE
SD CARD|Shows information about the SD memory card.
REMAIN SETUP|Shows the space that is left, or the space that is used.|REMAIN, USED|REMAIN
FREE CAP. OF PARTITION|Shows the free space in a partition.|||Only with the thumbnails of a TYPE S storage device.
## THUMBNAIL SETUP|How the thumbnail screen looks.
INDICATOR|Which marks the thumbnails show: shot mark, text memo, wide and proxy. ALL HIDE takes them all away.||all four
DATA DISPLAY|What stands at the time of each clip.|TC, UB, TIME, DATE, DATE TIME, CLIP NAME, USER CLIP NAME, SLOT, THUMBNAIL TC|TC
@146
THUMBNAIL SIZE|Small with details (4 × 3), medium (4 × 3) or large (3 × 2).|SMALL, MEDIUM, LARGE|MEDIUM
PB POSITION|Where playback starts: where it stopped, at the thumbnail, or at the start of the clip.|RESUME, THUMBNAIL TC, START TC|START TC
PROPERTY DISP.|Which details stand next to a small thumbnail. The list is on page 146.
INFORMATION SEL.|Shows information about the clips or about a bonding device.|THUMBNAIL INFO., BONDING DEV. INFO.|THUMBNAIL INFO.
THUMBNAIL INFO.|The number of selected clips, their length, or the length of all clips shown.|NUM. OF CLIPS, DUR. OF SEL CLIPS, TOTAL DURATION|NUM. OF CLIPS
TEXT MEMO IND|Shows the text memo mark on every clip that has one, or hides it for memos that only hold the card's serial number.|ALL, HIDE CARD SERIAL|ALL
## STORAGE COPY SETUP|Writing to a storage device.
VERIFY|Checks the data after writing.|oo
# AUDIO SETUP|Microphones, levels, filters and the test tone.
## INPUT SETTING|The built-in microphone and the levels of AUDIO INPUT 1 and 2.
INT MIC|The built-in microphone: stereo, mono with more reach to the front, or off.|STEREO, MONO, OFF|STEREO|With MONO, left and right are the same.
@147
INPUT1 MIC LEVEL|The level of a microphone at AUDIO INPUT 1.|−40dB, −50dB, −60dB|−50dB
INPUT2 MIC LEVEL|The level of a microphone at AUDIO INPUT 2.|−40dB, −50dB, −60dB|−50dB
INPUT1 LINE LEVEL|The level of a line signal at AUDIO INPUT 1.|4dB, 0dB|0dB
INPUT2 LINE LEVEL|The level of a line signal at AUDIO INPUT 2.|4dB, 0dB|0dB
## RECORDING CH SETTING|Levels, filters and limiters of the four channels.
FRONT VR SELECT|Which channels the F.AUDIO LEVEL dial works on.|CH1, CH2, CH3, CH4, CH1/CH2, CH3/CH4, ALL, OFF|OFF|Not for a channel that is at AUTO.
AUTO LEVEL CH3|Sets the level of channel 3 by itself. With OFF the level follows LEVEL CONTROL CH3.|oo|ON|The limiter does not work with ON.
AUTO LEVEL CH4|Sets the level of channel 4 by itself. With OFF the level follows LEVEL CONTROL CH4.|oo|ON|The limiter does not work with ON.
LEVEL CONTROL CH3|The level of channel 3 by hand.|0…100|70|Needs AUTO LEVEL CH3 at OFF.
LEVEL CONTROL CH4|The level of channel 4 by hand.|0…100|70|Needs AUTO LEVEL CH4 at OFF.
MIC LOWCUT CH1|Cuts rumble and wind on channel 1, for one kind of input.|oo|OFF
MIC LOWCUT CH2|Cuts rumble and wind on channel 2.|oo|OFF
MIC LOWCUT CH3|Cuts rumble and wind on channel 3.|oo|OFF
MIC LOWCUT CH4|Cuts rumble and wind on channel 4.|oo|OFF
LIMITER CH1|Limits loud peaks on channel 1.|oo|OFF
LIMITER CH2|Limits loud peaks on channel 2.|oo|OFF
LIMITER CH3|Limits loud peaks on channel 3.|oo|OFF
LIMITER CH4|Limits loud peaks on channel 4.|oo|OFF
HEADROOM|The room above the standard level.|12dB, 18dB, 20dB
## OUTPUT SETTING|Sound at AUDIO OUT, HDMI, headphones and speaker, and the test tone.
AUDIO OUT|Which channels you hear at AUDIO OUT, HDMI OUT, the headphones and the speaker.|CH1/2, CH1, CH2, CH3/4, CH3, CH4|CH1/2
TEST TONE|Gives a 1 kHz tone. Its level follows HEADROOM.|oo|ON
# OUTPUT SEL|What comes out of SDI OUT, HDMI OUT, GENLOCK IN/VIDEO OUT and TC IN/OUT.
@148
SDI OUT|Turns the picture at SDI OUT on or off.|oo|OFF
SDI&HDMI SELECT|The signal at SDI OUT and HDMI OUT: as recorded (SYSTEM MODE), interlaced (1080i) or SD (DOWNCON).|SYSTEM MODE, 1080i, DOWNCON|SYSTEM MODE|1080i needs 1080-59.94P or 1080-50P at LINE&FREQ.
3G-SDI OUT|The kind of 3G-SDI signal for 1080P: LEVEL-A or LEVEL-B DL.|LEVEL-A, LEVEL-B|LEVEL-B
SDI OUT CHAR|Shows the text of the display in the picture at SDI OUT.|oo|OFF
SDI EDH|Adds EDH error checking to an SD signal at SDI OUT.|oo|ON
HD SDI REMOTE|Lets REC on the camera also start a recorder at SDI OUT.|oo|OFF
DOWNCON MODE|How a wide picture fits into 4:3 at SDI OUT and VIDEO OUT: cut the sides, black bars, or squeeze.|SIDE CROP, LETTER BOX, SQUEEZE|LETTER BOX
## DOWNCON SETTING|Extra sharpening for the smaller SD picture.
DETAIL|Extra sharpening for the smaller SD picture.|oo|ON
H.DTL LEVEL|Strength of that sharpening from left to right.|0…31|8
V.DTL LEVEL|Strength of that sharpening from top to bottom.|0…31|4
DTL CORING|Keeps noise out of that sharpening.|0…15|1
H.DTL FREQ|How fine the detail is that gets sharpened.|2.5MHz, 3MHz, 3.5MHz, 4MHz, 4.5MHz|3.5MHz
## .
VIDEO OUT|Turns the picture at GENLOCK IN/VIDEO OUT on or off.|oo|OFF
VIDEO OUT CHAR|Shows the text of the display in the picture at GENLOCK IN/VIDEO OUT.|oo|ON
VIDEO OUT ZEBRA|Shows the zebra in the picture at GENLOCK IN/VIDEO OUT.|oo|OFF
TC OUT|At TC IN/OUT: always the generator, or during playback the time code of the clip.|TCG, TCG/TCR|TCG
TC OUTPUT REF|The timing of the time code at TC IN/OUT: without delay for a second camera that records along (RECORDING), or matched to the picture outputs (VIDEO OUT).|RECORDING, VIDEO OUT|VIDEO OUT
@149
# NETWORK SETUP|USB, network, sending clips and streaming.
USB MODE SELECT|What USB is for: a storage device at the camera, or the camera as a card reader on a computer.|STORAGE, DEVICE|STORAGE
USB MODE|Starts the chosen USB mode.|oo|OFF
NETWORK SEL|The way to the network: wireless, a 4G/LTE modem, or the LAN connector.|WLAN, 4G/LTE, LAN, OFF|OFF
## NETWORK FUNC|What a computer or tablet on the network may do.
HTTP SERVER|Lets a browser on the network look at the clips (BROWSE), and also start recording and preset time code (BROWSE (+CTRL)).|BROWSE, BROWSE (+CTRL), DISABLE|DISABLE
PLAYLIST|The playlist edit mode.|oo|OFF
IP REMOTE|Remote control over the network.|ed|DISABLE
USER ACCOUNT|The name of the user account.
ACCOUNT LIST|Shows the accounts. Here you add and delete them, or change a password.
## FTP CLIENT SERVICE|Sending clips to a server.
SETTING DATA|Takes the settings from the camera, or straight from the SD card.|INTERNAL, SD CARD|INTERNAL|With SD CARD, put the card in before you switch the camera on.
SERVER URL|The name or address of the server.
LOGIN USER|The user name for the server.
LOGIN PASSWORD|The password for the server.
SSH|Sends files through SSH.|ed|DISABLE
SSH PORT|The port for SSH, the same as on the server.||22
LOAD (SD CARD)|Reads these settings from the SD card.
SAVE (SD CARD)|Writes these settings to the SD card.
REC DURING UPLOAD|Lets you record while clips are being sent.|ed|DISABLE
AUTO COPY|Puts each new clip in the upload list by itself: only the proxy, or the clip with its proxy.|REC CLIP(PROXY), REC CLIP, DISABLE|DISABLE
UPLOAD LIST|Shows the clips that are waiting to be sent.
SAVE LOG (SD CARD)|Writes the last 1000 lines of the upload list to the SD card.
## STREAMING SETTING|Live video over the network.
START TRIGGER|Who starts the stream: the camera, or a receiver on the network.|CAMERA, RECEIVER|RECEIVER
@150
SETTING DATA|Takes the stream settings from the camera, or straight from the SD card.|INTERNAL, SD CARD|INTERNAL|For START TRIGGER at CAMERA. Put the card in before you switch the camera on.
SERVER ADDR.|The address of the device that receives the stream.|||Used when the camera starts the stream (START TRIGGER at CAMERA).
RTSP PORT|The RTSP port of the receiver.||554|Used when the camera starts the stream (START TRIGGER at CAMERA).
LOAD (SD CARD)|Reads the connection data for the stream from the SD card.|||For START TRIGGER at CAMERA and SETTING DATA at INTERNAL.
SAVE (SD CARD)|Writes the settings for the stream to the SD card.
START|Starts or stops the stream from the camera.|oo||Used when the camera starts the stream (START TRIGGER at CAMERA).
## LAN PROPERTY|The LAN connector.
MAC ADDRESS|Shows the hardware address of the LAN connector.
DHCP|Gets an address by itself.|ed|ENABLE|Cannot be on together with DHCP SERVER.
IP ADDRESS|The address of the camera, when DHCP is off.||192.168.0.1
SUBNET MASK|The subnet mask, when DHCP is off.||255.255.255.0
DEFAULT GATEWAY|The gateway, when DHCP is off.||192.168.0.254
PRIMARY DNS|The first DNS server, when DHCP is off.||0.0.0.0
SECONDARY DNS|The second DNS server, when DHCP is off.||0.0.0.0
DHCP SERVER|Lets the camera hand out addresses to other devices on the wired network.|ed|DISABLE|Cannot be on together with DHCP.
## WIRELESS PROPERTY|The wireless module.
MAC ADDRESS|Shows the hardware address of the wireless LAN.
TYPE|Connects straight to a phone, tablet or computer (DIRECT), or through an access point (INFRA).|DIRECT, INFRA|DIRECT
SSID INPUT MODE|Choose the access point from a list, or type its name.|SELECT, MANUAL|SELECT|Only with INFRA at TYPE.
SSID|Shows the name of the wireless network.
BAND|The radio band.|2.4GHz, 5GHz|2.4GHz
CHANNEL (2.4GHz)|The channel for DIRECT at 2.4GHz.|AUTO, CH1, CH6, CH11|AUTO
CHANNEL (5GHz)|The channel for a direct wireless link at 5 GHz.|AUTO, CH36, CH40, CH44, CH48, CH149, CH153, CH157, CH161, CH165|AUTO|Needs DIRECT at TYPE and 5GHz at BAND. The list depends on the wireless module.
ENCRYPTION|The way the wireless link is encrypted.|WPA-TKIP, WPA-AES, WPA2-TKIP, WPA2-AES, NONE|WPA2-AES
ENCRYPT KEY|The key of the wireless network: 8 to 63 characters, or 64 hexadecimal digits.
@151
DHCP|Gets an address by itself, with INFRA at TYPE.|ed|ENABLE
IP ADDRESS|The address of the camera, when DHCP is off.||192.168.0.1
SUBNET MASK|The subnet mask, when DHCP is off.||255.255.255.0
DEFAULT GATEWAY|The gateway, when DHCP is off.||192.168.0.254
PRIMARY DNS|The first DNS server, when DHCP is off.||0.0.0.0
SECONDARY DNS|The second DNS server, when DHCP is off.||0.0.0.0
DHCP SERVER|Lets the camera hand out addresses to other devices, with DIRECT at TYPE.|ed|ENABLE
## 4G/LTE PROPERTY|A 4G/LTE modem.
APN|The access point name from your provider.
USER ID|The user name from your provider.
PASSWORD|The password from your provider.
DIAL NO.|The number to dial, from your provider.
## NETWORK TOOLS|Checks for the connection.
LOG DISPLAY|Shows the log of the connection.
STATUS DISPLAY|Shows the state of the network.
INITIALIZE|Puts the network settings back to the factory settings.
PING|Tests the connection to an address.
# DISPLAY SETUP|What the viewfinder and the LCD show. Not available while the thumbnail screen is open.
MENU DISPLAY|Shows the menu on the LCD and in the viewfinder, or on the LCD only.|LCD&EVF, LCD|LCD&EVF
ZEBRA1 DETECT|The level where zebra 1 starts.|0%…109%|70%
ZEBRA2 DETECT|The level where zebra 2 starts.|0%…109%|85%
ZEBRA2|Zebra 2 on, off, or as a spot: zebra 1 then only marks the band between both levels.|ON, SPOT, OFF|SPOT
CENTER MARK|The mark in the centre: 1 large cross, 2 large with an open centre, 3 small cross, 4 small with an open centre.|1, 2, 3, 4, OFF|1
SAFETY MARK|The shape of the safety zone: 1 a box, 2 only the corners.|1, 2, OFF|2
SAFETY AREA|The size of the safety zone.|80%…100%|90%
FRAME MARK|Shows a frame for another picture shape.|oo|OFF
FRAME SIG|The shape of that frame.|4:3, 13:9, 14:9, 1.85:1, 2.35:1|4:3
@152
FRAME LVL|How bright the picture stays outside the frame. 0 is black, 15 is as bright as inside.|0…15|15
LEVEL GAUGE|Shows how level the camera stands.|oo|OFF
FOCUS BAR|Shows or hides a bar that grows as the picture gets sharper.|oo|OFF
ZOOM/FOCUS|How zoom and focus are shown: as a number from 0 to 99, or as mm with feet or metres.|NUMBER, mm/feet, mm/m, OFF|NUMBER
LEVEL METER|Shows or hides the audio meter.|oo|ON
DATE/TIME|Shows the time, the date, or both.|TIME, DATE, TIME&DATE, OFF|OFF
REC COUNTER|Counts on until you press RESET (TOTAL), or starts at 0 for each recording (CLIP).|TOTAL, CLIP|TOTAL
P2CARD REMAIN|Shows or hides the space left on the P2 card.|oo|ON
BATTERY|Shows or hides the charge of the battery.|oo|ON
REC DURING UPLOAD|Shows or hides the state of recording during an upload.|oo|ON
STREAMING|Shows or hides the state of the stream.|oo|ON
OTHER DISPLAY|How much other information is shown: some (PARTIAL), all, or your own choice in DISPLAY SETTING (USER).|PARTIAL, ALL, USER|PARTIAL
## DISPLAY SETTING|The information that is shown with USER at OTHER DISPLAY.
IRIS|Shows or hides the aperture and the state of the automatic aperture.|oo|ON
GAIN|Shows or hides the gain.|oo|ON
SHUTTER|Shows or hides the shutter speed.|oo|ON
WHITE BALANCE|Shows or hides the position of the WHITE BAL switch.|oo|ON
ND|Shows or hides the ND filter.|oo|ON
Y GET|Shows or hides the brightness that Y GET measures.|oo|ON
D.ZOOM|Shows or hides the digital zoom.|oo|ON
SCENE FILE|Shows or hides the name of the scene file.|oo|ON
DRS|Dynamic range stretcher: keeps more detail in dark and bright parts together.|oo|ON
FBC|Shows or hides that flash band compensation works.|oo|ON
@153
AREA|Shows or hides the sign of area mode.|oo|ON
OIS|Shows or hides the sign of the image stabiliser.|oo|ON
FULL AUTO|Shows or hides the sign for the AUTO/MANUAL switch at AUTO.|oo|ON
SHOOTING MODE|Shows or hides H.SENS.|oo|ON
PB MODE|Shows or hides the state of playback.|oo|ON
SYSTEM MODE|Shows or hides the system mode.|oo|OFF
REC FORMAT|The codec and frame rate of the recording.|ON, OFF|ON
FRAME RATE|Shows or hides the frame rate.|oo|ON
ASPECT|Shows or hides that a letterbox picture is recorded.|oo|ON
REC MEDIA|Shows or hides which kind of card is used.|oo|ON
ONE CLIP REC|Shows or hides the state of one-clip recording.|oo|ON
REC MODE|Shows or hides that the camera records on two cards at once.|oo|ON
PROXY|Shows or hides the proxy information.|oo|ON
GPS|Shows or hides how well the GPS signal is received.|oo|ON
## .
EVF DETAIL|Sharper outlines in the viewfinder and on the LCD, so that focusing is easier.|oo|ON|A USER button can switch it too.
EVF PEAK LEVEL|How strong these outlines are.|−7…7|0
EVF PEAK FREQ|Outlines on fine (HIGH) or coarser (LOW) detail.|HIGH, LOW|LOW
## EVF SETTING|The picture in the viewfinder.
EVF BRIGHTNESS|The brightness of the viewfinder.|−15…15|0
EVF CONTRAST|The contrast of the viewfinder.|−30…30|0
EVF COLOR LEVEL|How strong the colours in the viewfinder are.|−15…15|0
EVF COLOR|Viewfinder in colour (ON) or in black and white (OFF).|oo|ON
## .
EYE SENSOR|How easily the sensor at the viewfinder reacts to your eye.|HIGH, LOW|HIGH
## LCD SETTING|The picture on the LCD.
LCD BRIGHTNESS|The brightness of the LCD.|−15…15|0
LCD CONTRAST|The contrast of the LCD.|−30…30|0
@154
LCD COLOR LEVEL|How strong the colours on the LCD are.|−15…15|0
LCD BACKLIGHT|The light behind the LCD, from 1 (brightest) to −3 (darkest).|1, 0, −1, −2, −3|0
## .
SELF SHOOT|With the LCD turned to the front: a mirror picture (MIRROR) or the normal picture.|NORMAL, MIRROR|MIRROR
# CARD FUNCTIONS|Files on the SD card.
SCENE FILE|Loads scene files from the SD card, or saves them to it.|LOAD, SAVE
USER FILE|Loads user files from the SD card, or saves them to it.|LOAD, SAVE
SD CARD PROPERTY|Shows the state of the SD card, such as its format and the free space.
FORMAT SD CARD|Erases the SD card.|||Everything on the card is lost.
# OTHER FUNCTIONS|User files, lamps, clock and position data.
USER FILE|Reads, stores or resets the user file in the camera.|LOAD, SAVE, INITIALIZE
ACCESS LED|The lamps at the P2 cards.|oo|ON
TALLY LAMP|Which tally lamps light: front, rear, both or none.|FRONT, REAR, BOTH, OFF|OFF
CLOCK SETTING|Date, time and time zone of the clock.
TIME ZONE|The time zone, in steps of 30 minutes from −12:00 to +13:00. +12:45 is possible too.|||If you change it later, the shown and stored times change with it.
GL PHASE|Which output is timed to the signal at GENLOCK IN/VIDEO OUT: the HD SDI signal, or the SD composite signal.|HD SDI, COMPOSITE|HD SDI
H PHASE|Fine timing to the signal at GENLOCK IN/VIDEO OUT.|−512…512|0
SEEK POS SEL|Where the skip buttons go in pause: the start of a clip, or also each text memo.|CLIP, CLIP&TEXT MEMO|CLIP
GPS|Position data for each clip: from the GPS in the camera, or from a device on the network (EXTERNAL).|INTERNAL, EXTERNAL, OFF|OFF
@155
P.OFF GPS DATA|After switching on, uses the last known place until there is a new one, or no place.|HOLD, CLEAR|CLEAR
MENU INITIALIZE|Puts the whole menu, all scene files and the user files back to the factory settings.
# MAINTENANCE|New software and paid extras.
UPDATE|Installs new camera software from the SD card.|||Only with an update file on the card.
ACTIVATE|Turns on extra functions that you pay for separately.
# DIAGNOSTIC|Version and hours of use.
VERSION|Shows the model, serial number, network ID, unique ID and software version.
OPERATION|Shows how long the camera has been on in total.
# USER MENU SEL|Chooses what the USER MENU shows. That is the short menu that opens with one press on MENU. Tick lines or whole pages, up to 64.
@156
# OPTION MENU|A separate menu. Hold LCD BACKLIGHT and press MENU to open it.
AREA SELECT|The region where you use the camera. NTSC (J) is Japan.|NTSC, NTSC (J), PAL
## AWB PRE CONTROL|Fine changes of the 3200K preset of the white balance.
R Gain|The red output of the 3200K preset.|−400…400|0
B Gain|The blue output of the 3200K preset.|−400…400|0
G AXIS|The green axis of the 3200K preset. It changes red and blue together.|−400…400|0
## .
## CAM REMOTE ADJ.|Fine changes for a remote control.
FOCUS ADJ.|Corrects the focus with a remote control.|−20…20|0
IRIS ADJ.|Corrects the iris with a remote control.|−20…20|0
ZOOM ADJ.|Corrects the zoom with a remote control.|−20…20|0
## .
## LCD SUB BRIGHTNESS|The brightness of each colour of the LCD.
R OFFSET|The brightness of red on the LCD.|0…31|22
G OFFSET|The brightness of green on the LCD.|0…31|4
B OFFSET|The brightness of blue on the LCD.|0…31|18
## .
ENG SECURITY|Keeps every menu closed except the USER MENU.|oo||Ask your dealer to undo it.
`;
/* ---- turn the text into menus: [{n,what,p,scr:[{n,what,p,items:[{n,what,opts,def,warn,p}|{h,what}]}]}] ; {h} opens a deeper level, {h:''} closes it. A › in {h} stands for one more level ---- */
const M=[];let p=127,m,s;
for(const raw of TXT.split('\n')){const l=raw.trim();if(!l)continue;
 if(l[0]=='@'){p=+l.slice(1);continue}
 if(l.startsWith('# ')){const [n,w]=l.slice(2).split('|');M.push(m={n,what:w,p,scr:[]});s=null;continue}
 if(l.startsWith('## ')){const [n,w]=l.slice(3).split('|');m.scr.push(s={n:n=='.'?'':n,what:w||'',p,items:[]});continue}
 if(l.startsWith('- ')){const [n,w]=l.slice(2).split('|');s.items.push({h:n=='.'?'':n,what:w||'',p});continue}
 if(!s)m.scr.push(s={n:'',what:'',p,items:[]});
 let [n,what,o='',d,warn]=l.split('|');o=o=='oo'?'ON, OFF':o=='ed'?'ENABLE, DISABLE':o;
 s.items.push({n,what,opts:o,def:d||'',warn:(warn||'').trim(),p})}
window.PX27_MENUS=M;
})();

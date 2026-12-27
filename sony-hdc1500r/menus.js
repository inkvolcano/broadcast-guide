/* Sony HDC1500R/HDC1400R/HDC1550R/HDC1450R menu tree, from manual pages 41 to 61. Shared by the guide and the menu simulator.
   @page USERno manualpage TITLE :: what the page is for
   ITEM = field & field ; note      field: a|*b|c (star = factory value), 0..100%*25 (range, unit, factory value), RGB range, ! (push to run), ?text (display only) */
const MENU_SRC={
OPERATION:`
@01 U04 41 VF DISPLAY :: Chooses which status texts appear in the viewfinder when the DISPLAY switch is at DISPLAY.
EX = *ON|OFF ; Shows EX while a lens extender is in use.
ZOOM = ON|*OFF ; Zoom position from 0 (wide) to 99 (telephoto).
DISP = *LEFT|RIGHT
FOCUS = ON|*OFF ; Focus position. Works only with a serial lens.
ND = *ON|OFF ; Number of the ND filter in use.
CC = *ON|OFF ; Letter of the colour filter in use. HDC1500R and HDC1550R only.
5600K = *ON|OFF ; Shows 5600K while that mode is on.
IRIS = *ON|OFF ; F value of the lens.
WHITE = ON|*OFF ; White balance memory in use: W:A, W:B or W:P.
D.EXT = *ON|OFF ; Shows D.EXT while the digital extender is in use.
GAIN = *ON|OFF ; Video gain in dB.
SHUTT = *ON|OFF ; Shutter or ECS status.
BATT = ON|*OFF ; Input voltage.
RETURN = *ON|OFF
TALK = *ON|OFF ; Shows TALK while the intercom microphone is on.
MESSAG = *ALL|WRN|AT|OFF ; ALL shows every message, WRN warnings and above, AT auto setup information and above.
@02 U05 42 '!' IND :: Decides which unusual settings raise a "!" on the status screen, and what counts as normal.
ND = *ON|OFF & *1|2|3|4|5 ; The second value is the normal filter. Any other filter raises the "!". Several can be marked as normal.
CC = *ON|OFF & A|*B|C|D|E ; The second value is the normal colour filter. Several can be marked as normal. HDC1500R and HDC1550R only.
WHITE = *ON|OFF & P|*A|B ; The second value is the normal white balance memory. The factory setting accepts both A and B.
5600K = *ON|OFF & ON|*OFF
GAIN = *ON|OFF & *L|M|H ; The second value is the gain position that counts as normal.
SHUTT = *ON|OFF & ON|*OFF
FAN = *ON|OFF & *AUTO1|AUTO2|MIN|MAX
EXT = *ON|OFF
FORMAT = *ON|OFF & *59.94i|29.97PsF|50i|25PsF|24PsF|23.98PsF|59.94P|50P ; The second value is the normal format. This is the list of the HDC1500R and HDC1550R. The HDC1400R and HDC1450R have 59.94i and 59.94P, or 50i and 50P. European models start at 50i.
@03 U06 43 VF MARKER :: Framing aids in the viewfinder: centre mark, safety zone and aspect ratio markers.
MARKER = *ON|OFF & *WHITE|BLACK|DOT ; Turns the markers on or off, except MASK.
CENTER = ON|*OFF & *1|2|3|4 ; 1 is a full cross, 2 a full cross with a hole, 3 the centre only, 4 the centre with a hole.
SAFETY ZONE = ON|*OFF & 80.0%|*90.0%|92.5%|95.0%
EFFECT = ON|*OFF ; Shows (FOCUS) while the INDICATOR of FOCUS ASSIST is on.
ASPECT = ON|*OFF & 16:9|15:9|14:9|13:9|*4:3 ; Fixed at 4:3 while an HDLA large lens adaptor is attached with VF SCAN at 4:3.
MASK = ON|*OFF & 0..15*12 ; Darkens the picture outside the aspect area. Fixed at ON while an HDLA large lens adaptor is attached with VF SCAN at 4:3.
SAFETY = ON|*OFF & 80.0%|*90.0%|92.5%|95.0% ; Safety marker for aspect mode. Shows (AREA) while the AREA MARKER of FOCUS ASSIST is on.
@04 U02 43 VF DETAIL :: Sharpens edges in the viewfinder only, so you can see when focus is right.
VF DETAIL = *ON|OFF & 0..100%*25 ; Adds a detail signal to sharp edges. Focus is best where it is strongest. Fixed while an HDLA large lens adaptor is attached.
CRISP = -99..99*0 ; Removes the finest parts of the detail signal.
FREQUENCY = *9M|14M|18M ; Changes which band of edges is sharpened.
FAT MODE = ON|*OFF ; Makes the detail signal thicker.
FLICKER = ON|*OFF ; Makes the detail signal flicker so it is easier to spot.
AREA = *100%|70%|60%|50%|40% ; Limits where in the picture the detail signal appears.
ZOOM LINK = *0%|25%|50%|75%|100% ; Detail level at full wide. The level then follows the zoom position.
COLOR DETAIL = ON|*OFF & *BLUE|RED|YELLOW ; Shows the detail signal in a colour. Useful on LCD screens.
PEAK COLOR = ON|*OFF ; Changes the colour where the detail signal is strongest.
CHROMA LEVEL = 100%|50%|*25%|0% ; Reduces colour in the viewfinder picture only.
@05 U03 44 FOCUS ASSIST :: A level indicator that shows how sharp a chosen area is.
INDICATOR = ON|*OFF ; Focus is best where the indicator reaches its highest level. Shows (EFFECT) while EFFECT of VF MARKER is on.
MODE = *BOX|B&W|COL & *BOTTOM|LEFT|TOP|RIGHT ; Type of indicator and where it sits.
LEVEL = 1|2|*3|4|5 & *QUICK|SMOOTH ; Density and response speed.
GAIN = 0..99*50 ; Sensitivity. Normally set automatically from the area size.
OFFSET = 0..99*50 ; Offset of the focus value. Normally set automatically.
AREA MARKER = ON|*OFF ; Shows the area being measured. Shows (ASPECT) while the aspect safety marker of VF MARKER is on.
SIZE = SMALL|*MIDDLE|LARGE ; If the area is too large it takes in the background too, and the reading drifts from the subject.
POSITION = LEFT|*CENTER|RIGHT
POSITION H = 0..99*50
POSITION V = 0..99*50
@06 U08 44 ZEBRA :: Stripes over parts of the viewfinder picture that reach a set video level.
ZEBRA = ON|*OFF & *1|2|1&2
ZEBRA1 LEVEL = 50..109%*70
WIDTH = 0..30%*10
ZEBRA2 = 50..109%*100
@07 U07 44 CURSOR :: A box or cross you can place anywhere in the viewfinder.
CURSOR = ON|*OFF & *WHITE|BLACK|DOT ; Shown only with an HDLA large lens adaptor.
BOX/CROSS = *BOX|CROSS
H POSITION = 0..99*50 ; Shown only with an HDLA large lens adaptor.
V POSITION = 0..99*50 ; Shown only with an HDLA large lens adaptor.
WIDTH = 0..99*50
HEIGHT = 0..99*50
@08 U01 44 VF OUT :: Chooses the viewfinder picture: colour or a single signal, or a mix with return video.
VF OUT = *COLOR|Y|R|G|B ; Fixed while an HDLA large lens adaptor is attached.
RET MIX VF = ON|*OFF ; Mixes return video into the viewfinder picture. Fixed while an HDLA large lens adaptor is attached.
MIX DIRECTION = MAIN|*RET
MIX VF MODE = *Y-MIX|WIRE(W)|WIRE(B)
MIX VF LEVEL = 0..80%*80
VF SCAN = *16:9|4:3
@09 U09 45 SWITCH ASSIGN1 :: Sets the three GAIN switch positions and what the assignable switch on the side does.
GAIN L = -3 dB|*0 dB|3 dB|6 dB|9 dB|12 dB
GAIN M = -3 dB|0 dB|3 dB|*6 dB|9 dB|12 dB
GAIN H = -3 dB|0 dB|3 dB|6 dB|9 dB|*12 dB
ASSIGNABLE = *OFF|RETURN1 SW|RETURN2 SW|INCOM1|INCOM2|VF DETAIL|MIX VF|5600K|FAN MAX|D.EXTENDER ; Function of the assignable switch. Switching D.EXTENDER can cause noise, which is not a fault. With an HDLA adaptor the list is OFF, EXTENDER, 5600K, FAN MAX and D.EXTENDER. On CED and E33 models the list has ENG and PROD instead of INCOM1 and INCOM2.
RE.ROTATION = *STD|RVS ; Direction of the MENU SEL knob. STD: turning clockwise moves the arrow down or raises the value. RVS: turning the other way does that.
@10 U10 46 SWITCH ASSIGN2 :: Sets what the lens VTR button, the front RET buttons and the two handle buttons do.
LENS VTR S/S = OFF|RETURN1 SW|*RETURN2 SW|INCOM1|INCOM2 ; Function of the VTR START/STOP switch on the lens. On CED and E33 models all lists on this page have ENG and PROD instead of INCOM1 and INCOM2.
FRONT RET1 = OFF|*RETURN1 SW|RETURN2 SW|INCOM1|INCOM2|D.EXTENDER
FRONT RET2 = OFF|RETURN1 SW|*RETURN2 SW|INCOM1|INCOM2|D.EXTENDER
HANDLE SW1 = OFF|*RETURN1 SW|RETURN2 SW|INCOM1|INCOM2|ZOOM(T)
HANDLE SW2 = OFF|RETURN1 SW|RETURN2 SW|*INCOM1|INCOM2|ZOOM(W)
ZOOM SPEED = 0..99*20
HKCT INCOM MIC = OFF|*INCOM1|INCOM2 ; Function of the INTERCOM MIC switch on the HKC-T1500. CED and E33 models have OFF, ENG (factory) and PROD.
@11 U13 47 HEAD SET :: Matches the two intercom inputs to your headset type.
INTERCOM1 MIC = DYNAMIC|*CARBON|MANUAL
LEVEL 1 = -60 dB|-50 dB|-40 dB|-30 dB|*-20 dB & -6 dB|*0 dB|6 dB ; The second value is the input gain. The level is fixed when DYNAMIC or CARBON is chosen.
POWER 1 = *ON|OFF ; Fixed when DYNAMIC or CARBON is chosen.
UNBAL 1 = *ON|OFF ; Fixed when CARBON is chosen.
INTERCOM2 MIC = DYNAMIC|*CARBON|MANUAL
LEVEL 2 = -60 dB|-50 dB|-40 dB|-30 dB|*-20 dB & -6 dB|*0 dB|6 dB ; The second value is the input gain. The level is fixed when DYNAMIC or CARBON is chosen.
POWER 2 = *ON|OFF ; Fixed when DYNAMIC or CARBON is chosen.
UNBAL 2 = *ON|OFF ; Fixed when CARBON is chosen.
@12 U14 47 INTERCOM LEVEL :: Sets the side tone of the two intercoms.
SIDE TONE INTERCOM1 = 0..99~MU*50
SIDE TONE INTERCOM2 = 0..99~MU*50
@13 - 47 RECEIVE SEL1 :: Sends each intercom and program channel to the left ear, right ear or both on the INTERCOM 1 connector.
INTERCOM1 RECEIVE SELECT = *SEPARATE|MIX
INTERCOM = ---|*LEFT|RIGHT|BOTH ; Only on JN3, JN4, SYL and UC7 models.
ENG = ---|*LEFT|RIGHT|BOTH ; Only on CED and E33 models.
PROD = ---|*LEFT|RIGHT|BOTH ; Only on CED and E33 models.
PGM1 = ---|LEFT|*RIGHT|BOTH
PGM2 = ---|LEFT|*RIGHT|BOTH
TRACKER = ---|*LEFT|RIGHT|BOTH
@14 - 47 RECEIVE SEL2 :: Sends each intercom and program channel to the left ear, right ear or both on the INTERCOM 2 connector.
INTERCOM2 RECEIVE SELECT = *SEPARATE|MIX
INTERCOM = ---|*LEFT|RIGHT|BOTH ; Only on JN3, JN4, SYL and UC7 models.
ENG = ---|*LEFT|RIGHT|BOTH ; Only on CED and E33 models.
PROD = ---|*LEFT|RIGHT|BOTH ; Only on CED and E33 models.
PGM1 = ---|LEFT|*RIGHT|BOTH
PGM2 = ---|LEFT|*RIGHT|BOTH
TRACKER = *---|LEFT|RIGHT|BOTH
@15 - 48 RECEIVE SEL3 :: The same routing for the TRACKER connector.
TRACKER RECEIVE SELECT = *SEPARATE|MIX
INTERCOM = ---|*LEFT|RIGHT|BOTH ; Only on JN3, JN4, SYL and UC7 models.
ENG = ---|*LEFT|RIGHT|BOTH ; Only on CED and E33 models.
PROD = ---|*LEFT|RIGHT|BOTH ; Only on CED and E33 models.
PGM1 = ---|LEFT|*RIGHT|BOTH
PGM2 = ---|LEFT|*RIGHT|BOTH
@16 - 48 RECEIVE SEL4 :: The same routing for the EARPHONE jack.
EARPHONE RECEIVE SELECT = *SEPARATE|MIX
INTERCOM = ---|*LEFT|RIGHT|BOTH ; Only on JN3, JN4, SYL and UC7 models.
ENG = ---|*LEFT|RIGHT|BOTH ; Only on CED and E33 models.
PROD = ---|*LEFT|RIGHT|BOTH ; Only on CED and E33 models.
PGM1 = ---|LEFT|*RIGHT|BOTH
PGM2 = ---|LEFT|*RIGHT|BOTH
TRACKER = ---|*LEFT|RIGHT|BOTH
@17 - 48 OPERATOR FILE :: Moves your operator settings to and from a Memory Stick.
READ (MS>CAM) = ! ; Reads the operator file from a Memory Stick.
WRITE (CAM>MS) = ! ; Writes the current operator settings to a Memory Stick.
PRESET = ! ; Returns the operator settings to the preset stored in the camera.
FILE ID = ?comment ; Up to 16 characters.
CAM CODE = ?code
DATE = ?date
@18 U12 48 LENS FILE :: Chooses the lens file and sets where the centre marker sits.
FILE = 1..17*1 ; 1 to 16 are for non-serial lenses, 17 for a serial lens.
FILE NAME = ?name ; Can be changed only for a non-serial lens.
F NUMBER = ?F.xx ; F-stop of the lens. Can be changed only for a non-serial lens.
CENTER MARKER H POS = -20..20*0 ; Higher moves the marker right.
CENTER MARKER V POS = -20..20*0 ; Higher moves the marker down.
CENTER MARKER STORE = !`,
PAINT:`
@P01 - 49 SW STATUS :: One page to switch the main picture corrections on or off.
FLARE = *ON|OFF
GAMMA = *ON|OFF
BLK GAM = ON|*OFF
KNEE = *ON|OFF
WHT CLIP = *ON|OFF
DETAIL = *ON|OFF
LVL DEP = *ON|OFF
SKIN DTL = ON|*OFF
MATRIX = ON|*OFF
@P02 - 49 VIDEO LEVEL :: Sets white, black, flare and gamma for red, green and blue separately, with a master value where there is one.
WHITE = RGB -99..99*0 ; White has no master value.
BLACK = RGBM -99..99*0
FLARE = RGB -99..99*0 ; Flare has no master value.
GAMMA = RGBM -99..99*0
V MOD = RGBM -99..99*0
FLARE SW = *ON|OFF
V MOD SW = *ON|OFF
D. SHAD = ON|*OFF ; Can be chosen only with a lens that supports dynamic shading.
TEST = *OFF|SAW|3STEP|10STEP
@P03 - 49 COLOR TEMP :: Sets white balance by colour temperature or by hand, and sets the master gain.
WHITE = RGB -99..99*0
AUTO WHITE BALANCE = !
COLOR TEMP = 0..65535K/100*3200
BALANCE = -99..99*0
MASTER = -3.0..12.0 dB/0.1*0
@P04 - 49 GAMMA :: Sets the gamma curve: level, coarse value and which table is used.
LEVEL = RGBM -99..99*0
COARSE = 0.35..0.90/0.05*0.45
TABLE = *STANDARD|HYPER & 1|2|3|4|*5|6|7 ; STANDARD: 1 like a camcorder, 2 gain x4.5, 3 gain x3.5, 4 like SMPTE-240M, 5 like ITU-R709, 6 gain x5.0, 7 x5.0-709. HYPER has 1 to 4: 325% or 460% down to 100%, then the same down to 109% (factory 4).
GAMMA = *ON|OFF
TEST = *OFF|SAW|3STEP|10STEP
@P05 - 50 BLACK GAMMA :: Adjusts gamma in the dark parts of the picture.
LEVEL = RGBM -99..99*0
RANGE = LOW|L.MID|H.MID|*HIGH & ON|*OFF
TEST = *OFF|SAW|3STEP|10STEP
@P06 - 50 SATURATION :: Sets colour strength, with a separate low key control.
SATURATION = -99..99*0 & ON|*OFF
LOW KEY SAT = -99..99*0
RANGE = LOW|L.MID|H.MID|*HIGH & ON|*OFF
TEST = *OFF|SAW|3STEP|10STEP
@P07 - 50 KNEE :: Sets the knee: where it starts, how steep it is, and whether it works automatically.
K POINT = RGBM -99..99*0
K SLOPE = RGBM -99..99*0
KNEE = *ON|OFF
KNEE MAX = ON|*OFF
KNEE SAT = -99..99*0 & ON|*OFF
AUTO KNEE = *OFF|AUTO
POINT LIMIT = -99..99*0
SLOPE = -99..99*0
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
@P08 - 50 WHITE CLIP :: Sets the level where white is clipped.
W CLIP = RGBM -99..99*0 ; Red, green, blue and master are set separately.
W CLIP SW = *ON|OFF
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
@P09 - 50 DETAIL 1 :: Main sharpness settings for the camera's output.
DETAIL = *ON|OFF
LEVEL = -99..99*0
LIMITER M = -99..99*0
LIMITER WHT = -99..99*0
LIMITER BLK = -99..99*0
CRISP = -99..99*0
LVL DEP = -99..99*0 & *ON|OFF
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
@P10 - 51 DETAIL 2 :: Further sharpness settings: ratio, frequency and knee aperture.
H/V RATIO = -99..99*0
FREQ = -99..99*0
MIX RATIO = -99..99*0
KNEE APERTURE = -99..99*0 & ON|*OFF
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
@P11 - 51 SKIN DETAIL :: Controls detail separately in up to three chosen colour ranges, such as skin.
SKIN DTL = ON|*OFF
SKIN GATE = *OFF|1|2|3 ; Turns on the gate for one channel. (MAT) appears when GATE is on in MULTI MATRIX.
ABS = ?mode ; Highlighted when values are shown as absolute numbers. Only LEVEL has absolute values here.
CH SW 2/3 = ON|*OFF & ON|*OFF ; Channel 1 is always on. Channels 2 and 3 can be switched.
HUE = ! & ! & ! ; One for each of the three channels.
PHASE = 0..359*0 & 0..359*0 & 0..359*0
WIDTH = 0..90*29 & 0..90*29 & 0..90*29
SAT = -99..99*-89 & -99..99*-89 & -99..99*-89
LEVEL = -99..99*0 & -99..99*0 & -99..99*0
@P12 - 51 USER MATRIX :: Fine colour correction using six pairs of colour signals, or a ready-made matrix.
R-G = -99..99*0
R-B = -99..99*0
G-R = -99..99*0
G-B = -99..99*0
B-R = -99..99*0
B-G = -99..99*0
MATRIX = ON|*OFF
PRESET = *---|ON|OFF & *---|SMPTE-240M|ITU-709|SMPTE-WIDE|NTSC|EBU|ITU-601 ; Shows --- and cannot be changed while MATRIX is off.
USER = *---|ON|OFF
MULTI = *---|ON|OFF
@P13 - 52 MULTI MATRIX :: Changes hue and saturation in any of 16 separate colour directions.
PHASE = *0|23|45|68|90|113|135|158|180|203|225|248|270|293|315|338 ; Pick the colour direction first, then set HUE and SAT for it.
HUE = -99..99*0
SAT = -99..99*0
ALL CLEAR = !
GATE = ON|*OFF ; Shows (SKN) while SKIN GATE of SKIN DETAIL is on.
MATRIX = ON|*OFF
PRESET = *---|ON|OFF & *---|SMPTE-240M|ITU-709|SMPTE-WIDE|NTSC|EBU|ITU-601 ; Shows --- and cannot be changed while MATRIX is off.
USER = *---|ON|OFF
MULTI = *---|ON|OFF
@P14 - 52 SHUTTER :: Sets the electronic shutter in steps, or the ECS frequency.
SHUTTER = ON|*OFF & *1/100|1/125|1/250|1/500|1/1000|1/2000 ; These steps are for 59.94i and 59.94P. 50i and 50P: 1/60 (factory), 1/125, 1/250, 1/500, 1/1000, 1/2000. 29.97PsF: 1/40, 1/60, 1/100, 1/125, 1/250, 1/500, 1/1000, 1/2000. 25PsF: 1/33, 1/50, 1/100, 1/125, 1/250, 1/500, 1/2000. 24PsF and 23.98PsF: 1/32, 1/48, 1/96, 1/125, 1/250, 1/500, 1/1000. The HDC1400R and HDC1450R don't have all formats.
ECS FREQ = 60.00..4300 Hz/10*60.00 ; Range for 59.94i. 50i: 50.00 to 4700 Hz. 29.97PsF: 30.00 to 2700 Hz. 25PsF: 25.00 to 2300 Hz. 24PsF and 23.98PsF: 24.00 to 2200 Hz. 59.94P: 59.96 to 4600 Hz. 50P: 50.03 to 4600 Hz.
@P15 - 52 NOISE SUP :: Reduces picture noise by a set amount.
NOISE SUP = 0..100%*0 & ON|*OFF
@P16 - 53 SCENE FILE :: Stores and recalls complete picture looks. The camera holds five.
1 = ! ; To recall a file, only choose its number.
2 = !
3 = !
4 = !
5 = !
STORE = ! ; Choose the file number first, then run STORE.
STANDARD = ! ; Loads the standard picture settings.
READ (MS>CAM) = ! ; Loads five scene files from a Memory Stick.
WRITE (CAM>MS) = ! ; Writes the five scene files to a Memory Stick.
FILE ID = ?comment ; Up to 16 characters.
CAM CODE = ?code
DATE = ?date`,
MAINTENANCE:`
@M01 - 53 AUTO SETUP :: Runs the automatic black, white and level adjustments.
AUTO BLACK = !
AUTO WHITE = !
AUTO LEVEL = !
AUTO WHITE SHADING = !
AUTO BLACK SHADING = !
TEST = *OFF|SAW|3STEP|10STEP
@M02 - 53 WHITE SHADING :: Evens out white level across the picture, separately for red, green and blue.
V SAW = RGB -99..99*0
V PARA = RGB -99..99*0
H SAW = RGB -99..99*0
H PARA = RGB -99..99*0
WHITE = RGB -99..99*0
AUTO WHITE SHADING = !
WHITE SHAD MODE = RGB|*RB
3D WHITE SHAD = *ON|OFF
@M03 - 54 BLACK SHADING :: Evens out black level across the picture.
V SAW = RGB -99..99*0
V PARA = RGB -99..99*0
H SAW = RGB -99..99*0
H PARA = RGB -99..99*0
BLK SET = RGB -99..99*0
BLACK = RGBM -99..99*0
MASTER GAIN = -3 dB|*0 dB|3 dB|6 dB|9 dB|12 dB
AUTO BLACK SHADING = !
2D BLACK SHAD = *ON|OFF
@M04 - 54 OHB MATRIX :: Adjusts hue and saturation of the optical block's own matrix in 16 colour directions.
PHASE = *0|23|45|68|90|113|135|158|180|203|225|248|270|293|315|338 ; Pick the colour direction first, then set HUE and SAT for it.
HUE = -99..99*0
SAT = -99..99*0
ALL CLEAR = ! ; Clears HUE and SAT for every direction.
OHB MATRIX = ON|*OFF
MATRIX = ON|*OFF
@M05 - 54 AUTO IRIS :: Sets how the automatic iris measures the picture and how bright it aims.
AUTO IRIS = ON|*OFF ; ON and OFF appear in brackets, and cannot be changed, when no remote panel or CCU is connected.
WINDOW = *1|2|3|4|5|6 ; Six shapes for the area where light is measured. The manual shows them as drawings.
OVERRIDE = -99..99*0 ; Temporary change of up to two stops either way. Resets when the power goes off.
IRIS LEVEL = -99..99*0 ; Up to four steps either way.
APL RATIO = -99..99*65
IRIS GAIN = -99..99*0
IRIS CLOSE = ON|*OFF
@M06 U15 55 MIC GAIN :: Sets microphone gain. Works only in standalone use.
MIC1 = 20 dB|30 dB|40 dB|50 dB|*60 dB
MIC2 = 20 dB|30 dB|40 dB|50 dB|*60 dB
@M07 U21 55 UP TALLY :: Sets the brightness of the up tally and the camera number it shows.
TALLY BRIGHTNESS = 0..100*50
NUMBER BRIGHTNESS = 0..100*50
CAMERA NUMBER = 0..96~---*0 ; The factory setting is ---, meaning no number.
NUMBER DISPLAY = *AUTO|ON|OFF ; AUTO follows the UP TALLY switch on an HDLA large lens adaptor.
@M08 - 55 CALL/TALLY :: Decides which call signals light the tally.
CCU CALL = *ON|OFF ; Shows --- and cannot be changed without a CCU.
CAM CALL = ON|*OFF
@M09 U16 55 OUTPUT FORMAT :: Shows and sets the video format.
CURRENT = ?1080-59.94i ; Shows the format in use. European models start at 1080-50i.
ACTIVE LINE = *1080|720 ; Not shown with a CCU connected.
FORMAT = *59.94i|59.94P|29.97PsF|24PsF|23.98PsF|50i|50P|25PsF ; This is the 1080 list of the HDC1500R. The HDC1550R has no 1080 59.94P or 50P. With 720, both have 59.94P and 50P. The HDC1400R and HDC1450R have 1080 59.94i and 720 59.94P, or 1080 50i and 720 50P in Europe.
@M10 U19 55 DOWN CONVERTER :: Chooses the picture for the SD outputs, SD-SDI and VBS.
OUTPUT SIGNAL = *MAIN|RET|VF ; Camera picture, return video or viewfinder picture. SD-SDI and VBS always carry the same one.
ASPECT = *SQ|EC
@M11 U17 56 TEST OUT :: Sets what the TEST OUT connector carries.
OUTPUT = SD-SYNC|HD-SYNC|*VF|VBS ; Shows (PWR SAVE) in power save mode.
CHARACTER = ON|*OFF ; For VBS. Adds the viewfinder text to the output.
GAIN = -127..127*0 ; For VBS.
CHROMA = -127..127*0 ; For VBS.
SETUP = *ON|OFF ; For VBS. Only on JN3, JN4, SYL and UC7 models, with an NTSC format.
V-PHASE = -127..127*0 ; For HD-SYNC.
H-PHASE = -127..127*0 ; For HD-SYNC.
@M12 U18 56 SDI-2 OUT :: Sets what the SDI 2 connector of the HDC1500R carries. On the other models this page is called SDI OUT.
OUTPUT = *MAIN|VF|LINK-B|RET|SD-SDI ; Camera picture, viewfinder picture, link B, return video or SD. LINK-B is on the HDC1500R only. Shows (PWR SAVE) in power save mode.
CHARACTER = ON|*OFF ; Not shown with OUTPUT at VF or LINK-B.
EMB AUDIO = ON|*OFF ; Sound inside the signal: MIC1, MIC2, AES1 and AES2 with OUTPUT at MAIN or LINK-B, and PGM1, PGM2, ENG and PROD with the others.
@M13 U11 56 POWER SAVE :: Turns off the SDI output and the down converter when you don't need them.
SDI-2 OUT = *PWR SAVE|ACTIVE ; Called SDI OUT on the HDC1550R, HDC1400R and HDC1450R. Set it to ACTIVE before you use the connector.
DOWN CONVERTER = PWR SAVE|*ACTIVE
@M14 U20 56 TRUNK :: Settings for the trunk data line.
TRUNK = *ON|OFF
IF = *232c|422A
@M15 - 56 GENLOCK :: Shows and adjusts external sync. HDC1500R and HDC1550R only.
REFERENCE = ?status ; Whether the camera is locked to a reference.
GENLOCK = ?status ; Shown only when no CCU is connected.
STATUS = ?status
FORMAT = ?format
PHASE V = -1024..1023*0
PHASE HD H = -1700..1700*0
PHASE SD H = -1024..1023*0
@M16 - 57 DATE :: Sets the clock.
DATE/TIME = ?date and time ; Years 2000 to 2099.
@M17 - 57 BATTERY ALARM :: Sets the two voltages that trigger a battery warning.
BEFORE END = 11.5..17.0 V/0.1*11.5
END = 11.0..11.5 V/0.1*11.0
@M18 - 57 OTHERS 1 :: Fan, colour bars, detail and lens correction switches.
FAN MODE = OFF|*AUTO1|AUTO2|MIN|MAX ; AUTO1 turns at normal speed, AUTO2 more slowly.
CAM BARS = ON|*OFF
V DTL CREATION = NAM|G|R+G|*Y
DTL H/V MODE = *H/V|V only
TEST 2 MODE = *3STEP|10STEP
WHITE SETUP MODE = AWB|*A.LVL
ALAC = *AUTO|OFF ; Automatic lens aberration compensation. The status shows ACTIVE while compensating, WAIT while the lens starts up, and STOP if the lens does not support it.
@M19 - 57 OTHERS 2 :: Date style, white balance per filter and the iris display.
DATE TYPE = 1 Y/Mn/D|2 Mn/D|3 D/M/Y|4 D/M|*5 M/D/Y|6 M/D ; Mn is the month as a number, M as letters.
FILTER WHT MEM = ON|*OFF ; Keeps a separate white balance memory for each CC filter position. HDC1500R and HDC1550R only.
F NO. DISP = *CONTROL|RETURN ; What the panel shows with auto iris off. CONTROL is the value the camera sends, RETURN the value the lens reports.
@M20 - 57 OPTION KEY :: Installs optional software from a Memory Stick.
READ (MS>CAM) = ! ; Reads the install key.
INSTALLED OPTION = ?option ; Shown only if an option is installed.`,
FILE:`
@F01 - 58 OPERATOR FILE :: Saves and loads the operator's own settings, including the customised USER menu.
READ (MS>CAM) = ! ; Reads the operator file from a Memory Stick.
WRITE (CAM>MS) = ! ; Writes the current operator settings to a Memory Stick.
PRESET = ! ; Returns the operator settings to the preset stored in the camera.
STORE PRESET FILE = ! ; Makes the current operator settings the new preset.
FILE ID = ?comment ; Up to 16 characters.
CAM CODE = ?code
DATE = ?date
@F02 - 58 SCENE FILE :: The same scene file functions as PAINT page P16.
1 = ! ; To recall a file, only choose its number.
2 = !
3 = !
4 = !
5 = !
STORE = ! ; Choose the file number first, then run STORE.
STANDARD = ! ; Loads the standard picture settings.
READ (MS>CAM) = ! ; Loads five scene files from a Memory Stick.
WRITE (CAM>MS) = ! ; Writes the five scene files to a Memory Stick.
FILE ID = ?comment ; Up to 16 characters.
CAM CODE = ?code
DATE = ?date
@F03 - 59 REFERENCE :: Stores the reference file, which holds the camera's standard values.
STORE FILE = ! ; Saves the current settings as the reference.
STANDARD = ! ; Loads the standard values from the reference file.
ALL PRESET = ! ; Brings back the factory reference file.
READ (MS>CAM) = ! ; Loads a reference file from a Memory Stick.
WRITE (CAM>MS) = ! ; Writes the reference file to a Memory Stick.
FILE ID = ?comment ; Up to 16 characters.
CAM CODE = ?code
DATE = ?date
@F04 - 59 LENS FILE :: Stores settings for each lens, including where the centre marker sits.
STORE FILE = !
No. = 1..17*1 ; 1 to 16 are for non-serial lenses, 17 for a serial lens.
NAME = ?name ; Can be changed only for a non-serial lens.
F NO = 1.0..3.4/0.1*1.7 ; Can be changed only for a non-serial lens.
CENTER MARKER H POS = -20..20*0 ; Higher moves the marker right.
CENTER MARKER V POS = -20..20*0 ; Higher moves the marker down.
CENTER MARKER STORE = !
@F05 - 59 OHB FILE :: Stores offset values that belong to the image sensor block.
STORE FILE = ! ; Does not need repeating, even if the CCD is taken off and refitted.
@F06 - 60 FILE CLEAR :: Clears stored settings and shading data, and formats a Memory Stick.
PRESET OPERATOR = !
REFERENCE (ALL) = !
10 SEC CLEAR = ON|*OFF ; When on, holding the knob on an item for another 10 seconds also sets the reference file for it back to the factory value.
OHB WHITE SHAD (ALL) = !
OHB WHITE SHAD (3D) = ! ; Clears only the 3D white shading.
OHB BLACK SHAD = !
OHB ND OFFSET = !
OHB MATRIX = !
M.S. FORMAT = ! ; Formats a Memory Stick. This erases it.`,
DIAGNOSIS:`
@D01 - 60 OPTICAL LEVEL :: Shows the light level on the fibre in both directions. Only with a CCU.
CCU>CAM = ?GREEN ; Can read GREEN, YELLOW, RED, NG or NO SIGNAL.
CAM>CCU = ?GREEN ; Can read GREEN, YELLOW, RED, NG or NO SIGNAL.
@D02 - 60 BOARD STATUS :: Shows whether each circuit board is working.
OHB = ?OK ; Reads OK or NG.
DPR = ?OK
VDA = ?OK
DAP = ?OK
AU = ?OK
AT = ?OK
PS = ?OK
SDI = ?OK ; HDC1500R and HDC1400R only.
TR = ?OK ; HDC1550R and HDC1450R only.
@D03 - 60 PLD VERSION :: Lists the versions of the programmed chips.
TG = ?Vx.xx R IT
VDA = ?Vx.xx
DAP = ?Vx.xx
AT = ?Vx.xx
SDI = ?Vx.xx
TR = ?Vx.xx ; HDC1550R and HDC1450R only.
DPR = ?Vx.xx
HKCT = ?Vx.xx ; Only with an HKC-T1500.
@D04 U22 61 ROM VERSION :: Lists the software versions in the camera.
AT = ?Vx.xx
PANEL = ?Vx.xx ; Only with an HDLA large lens adaptor.
HKCT = ?Vx.xx ; Only with an HKC-T1500.
@D05 - 61 SERIAL NO. :: Shows the model, serial number and any installed options.
MODEL = ?HDCxxxxR
NO. = ?xxxxxxx
OPTION = ?option ; Shown only if an option is installed.`};
const MENU={};
for(const [m,src] of Object.entries(MENU_SRC)){MENU[m]=[];for(const l of src.trim().split('\n')){
 if(l[0]=='@'){const [,no,u,p,t,w]=l.match(/^@(\S+) (\S+) (\d+) (.*?) :: (.*)$/);MENU[m].push({menu:m,no,u:u=='-'?'':u,p:+p,t,what:w,items:[]});continue}
 const [,n,r]=l.match(/^(.*?) = (.*)$/),i=r.indexOf(' ; '),f=i<0?r:r.slice(0,i),note=i<0?'':r.slice(i+3);
 const one=s=>{s=s.trim();if(s=='!')return{k:'run'};if(s[0]=='?')return{k:'show',v:s.slice(1)};
  const q=s.match(/^(-?[\d.]+)\.\.(-?[\d.]+)([^*\/]*)(?:\/([\d.]+))?\*(-?[\d.]+)$/);if(q)return{k:'num',a:+q[1],b:+q[2],u:q[3].split('~')[0],z:q[3].split('~')[1],s:+(q[4]||1),d:+q[5],dp:Math.max(...[q[1],q[4]||'',q[5]].map(x=>(x.split('.')[1]||'').length))};
  const o=s.split('|'),d=o.findIndex(x=>x[0]=='*');return{k:'opt',o:o.map(x=>x.replace(/^\*/,'')),d}};
 const c=f.match(/^(RGBM?) (.*)$/);MENU[m].at(-1).items.push({n,note,ch:c?c[1]:'',f:c?[...c[1]].map(()=>one(c[2])):f.split(' & ').map(one)})}}
const numText=(f,v)=>f.z&&!v?f.z:v.toFixed(f.dp)+f.u;
const optText=x=>x.f.slice(0,x.ch?1:9).map(f=>f.k=='run'?'push to run':f.k=='show'?'display only':f.k=='num'?`${f.z?f.z+', '+(f.a+1):f.a} to ${f.b}${f.u} (factory ${numText(f,f.d)})`:f.o.join(', ')+(f.d>=0?` (factory ${f.o[f.d]})`:'')).join('; ')+(x.ch?` for ${[...x.ch].join(', ')}`:'');

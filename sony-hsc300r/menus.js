/* Sony HSC300RF/HSC100RF/HSC300R/HSC100R menu tree, from manual pages 32 to 46. Shared by the guide and the menu simulator.
   @page USERno manualpage TITLE :: what the page is for
   ITEM = field & field ; note      field: a|*b|c (star = factory value), 0..100%*25 (range, unit, factory value), RGB range, ! (push to run), ?text (display only) */
const MENU_SRC={
OPERATION:`
@01 U04 32 VF DISPLAY :: Chooses which status texts appear in the viewfinder when the DISPLAY switch is at DISPLAY.
EX = *ON|OFF ; Shows EX while a lens extender is in use.
ZOOM = ON|*OFF ; Zoom position from 0 (wide) to 99 (telephoto).
DISP = *LEFT|RIGHT
FOCUS = ON|*OFF ; Works only with a serial lens.
ND = *ON|OFF ; Number of the ND filter in use.
CC = *ON|OFF ; Letter of the colour filter in use. HSC300RF and HSC300R only.
5600K = *ON|OFF ; Shows 5600K while that mode is on.
IRIS = *ON|OFF ; F value of the lens.
WHITE = ON|*OFF ; White balance memory in use: W:A, W:B or W:P.
D.EXT = *ON|OFF ; Shows D.EXT while the digital extender is in use.
GAIN = *ON|OFF ; Video gain in dB.
SHUTTER = *ON|OFF ; Shutter or ECS status.
BATT = ON|*OFF ; Input voltage.
RETURN = *ON|OFF
TALK = *ON|OFF ; Shows TALK while the intercom microphone is on.
MESSAGE = *ALL|WRN|AT|OFF ; ALL shows every message, WRN warnings and above, AT auto setup information and above.
@02 U05 33 '!' IND :: Decides which unusual settings raise a "!" on the status screen, and what counts as normal.
ND = *ON|OFF & *1|2|3|4|5 ; The second value is the normal filter. Any other filter raises the "!". Several can be marked as normal.
CC = *ON|OFF & A|*B|C|D|E ; The second value is the normal colour filter. Several can be marked as normal. HSC300RF and HSC300R only.
WHITE = *ON|OFF & P|*A|B ; The second value is the normal memory. Several can be marked, and A and B both are from the factory. Shows ---, and cannot be changed, without a CCU.
5600K = *ON|OFF & ON|*OFF ; Shows ---, and cannot be changed, without a CCU.
GAIN = *ON|OFF & *L|M|H ; The second value is the normal gain. Several can be marked. Shows ---, and cannot be changed, without a CCU.
SHUTTER = *ON|OFF & ON|*OFF ; Shows ---, and cannot be changed, without a CCU.
FAN = *ON|OFF & *AUTO1|AUTO2|MIN|MAX
EXT = *ON|OFF
FORMAT = *ON|OFF & *1080-59.94i|1080-50i|720-59.94P|720-50P ; The second value is the normal format.
@03 U06 33 VF MARKER :: Framing aids in the viewfinder: centre mark, safety zone and aspect ratio markers.
MARKER = *ON|OFF & *WHITE|BLACK|DOT ; Turns all markers on or off.
LEVEL = 0..100*40
CENTER = ON|*OFF & *1|2|3|4 ; 1 is a full cross, 2 a full cross with a hole, 3 the centre only, 4 the centre with a hole.
SAFETY ZONE = ON|*OFF & 80.0%|*90.0%|92.5%|95.0%
EFFECT = ON|*OFF ; Shows (FOCUS) while INDICATOR of FOCUS ASSIST is on.
ASPECT = ON|*OFF & 16:9|15:9|14:9|13:9|*4:3 ; Fixed at 4:3 while an HDLA large lens adaptor is attached with VF SCAN at 4:3.
MASK = ON|*OFF & 0..15*12 ; Darkens the picture outside the aspect area. Fixed at ON while an HDLA large lens adaptor is attached with VF SCAN at 4:3.
SAFETY = ON|*OFF & 80.0%|*90.0%|92.5%|95.0% ; Safety marker for aspect mode. Shows (AREA) while AREA MARKER of FOCUS ASSIST is on.
@04 U02 34 VF DETAIL :: Sharpens edges in the viewfinder only, so you can see when focus is right.
VF DETAIL = *ON|OFF & 0..100%*25 ; Shown in brackets, and fixed, while an HDLA large lens adaptor is attached.
CRISP = -99..99*0 ; Removes the finest parts of the detail signal.
FREQUENCY = *9M|14M|18M ; Changes which band of edges is sharpened.
FLICKER = ON|*OFF ; Makes the detail signal flicker so it is easier to spot.
AREA = *100%|70%|60%|50%|40% ; Limits where in the picture the detail signal appears.
ZOOM LINK = *ON|OFF & 0%|25%|50%|75%|*100% ; Detail level at full wide. The level then follows the zoom position.
COLOR DETAIL = ON|*OFF & *BLUE|RED|YELLOW ; Shows the detail signal in a colour. Useful on LCD screens.
PEAK COLOR = ON|*OFF ; Changes the colour where the detail signal is strongest.
CHROMA LEVEL = 100%|50%|*25%|0% ; Reduces colour in the viewfinder picture only.
RETURN DISABLE = ON|*OFF
@05 U03 34 FOCUS ASSIST :: A level indicator that shows how sharp a chosen area is.
INDICATOR = ON|*OFF ; Focus is best where the indicator reaches its highest level. Shows (EFFECT) while EFFECT of VF MARKER is on. Not shown while AF DISPLAY of LENS is on.
MODE = *BOX|B&W|COL & *BOTTOM|LEFT|TOP|RIGHT ; Type of indicator and where it sits.
LEVEL = 0..100*40 & *QUICK|SMOOTH ; Brightness of the indicator, and how fast it reacts. The manual's table gives 0 to 100, but its picture of this page shows 3.
GAIN = 0..99*50 ; Sensitivity. Normally set automatically from the area size.
OFFSET = 0..99*50 ; Offset of the focus value. Normally set automatically.
AREA MARKER = ON|*OFF ; Shows the area being measured. Shows (ASPECT) while the aspect safety marker of VF MARKER is on.
SIZE = SMALL|*MIDDLE|LARGE ; If the area is too large it takes in the background too, and the reading drifts from the subject.
POSITION = LEFT|*CENTER|RIGHT
POSITION H = 0..99*50
POSITION V = 0..99*50
@06 U08 34 ZEBRA :: Stripes over parts of the viewfinder picture that reach a set video level.
ZEBRA = ON|*OFF & *1|2|1&2
ZEBRA1 LEVEL = 50..109%*70
WIDTH = 0..30%*10
ZEBRA2 = 50..109%*100
@07 U07 34 CURSOR :: A box or cross you can place anywhere in the viewfinder.
CURSOR = ON|*OFF & *WHITE|BLACK|DOT ; Shown only with an HDLA large lens adaptor.
LEVEL = 0..100*40
BOX/CROSS = *BOX|CROSS
H POSITION = 0..99*50 ; Shown only with an HDLA large lens adaptor.
V POSITION = 0..99*50
WIDTH = 0..99*50
HEIGHT = 0..99*50
BOX MEMORY = *OFF|ON & *OFF|ON & *OFF|ON ; Three stored boxes: 1, 2 and 3.
H POSI = 0..99*50 & 0..99*50 & 0..99*50 ; One value for each stored box.
V POSI = 0..99*50 & 0..99*50 & 0..99*50 ; One value for each stored box.
BOX WIDTH = 0..99*50 & 0..99*50 & 0..99*50 ; One value for each stored box. The manual calls it WIDTH.
BOX HEIGHT = 0..99*50 & 0..99*50 & 0..99*50 ; One value for each stored box. The manual calls it HEIGHT.
@08 U01 35 VF OUT :: Chooses the viewfinder picture: colour or a single signal, or a mix with return video.
VF OUT = *COLOR|Y|R|G|B ; With an HDLA large lens adaptor this is fixed and shown in brackets. It can then also be RET, R+G, R+B or G+B.
RET MIX VF = ON|*OFF ; Mixes return video into the viewfinder picture. Fixed while an HDLA large lens adaptor is attached.
MIX DIRECTION = MAIN|*RET
MIX VF MODE = *Y-MIX|WIRE(W)|WIRE(B)
MIX VF LEVEL = 0..80%*80
CHARACTER LEVEL = 0..5*4
@09 U09 35 SWITCH ASSIGN1 :: Sets the three GAIN switch positions and what the assignable buttons do.
GAIN L = -3 dB|*0 dB|3 dB|6 dB|9 dB|12 dB
GAIN M = -3 dB|0 dB|3 dB|*6 dB|9 dB|12 dB
GAIN H = -3 dB|0 dB|3 dB|6 dB|9 dB|*12 dB
ASSIGNABLE1 = *OFF|RETURN1 SW|RETURN2 SW|INCOM|VF DETAIL|MIX VF|5600K|FAN MAX|D.EXTENDER|FOCUS ASSIST INDICATOR|VF ASSIGN SW1|VF ASSIGN SW2 ; The upper button on the side. CE models have ENG and PROD in place of INCOM. Shows --- with an HDLA large lens adaptor.
ASSIGNABLE2 = *OFF|RETURN1 SW|RETURN2 SW|INCOM|VF DETAIL|MIX VF|5600K|FAN MAX|D.EXTENDER|FOCUS ASSIST INDICATOR|VF ASSIGN SW1|VF ASSIGN SW2 ; The lower button on the side, with the same choices.
ASSIGNABLE REAR = *OFF|RETURN1 SW|RETURN2 SW|INCOM|VF DETAIL|MIX VF|5600K|FAN MAX|D.EXTENDER|FOCUS ASSIST INDICATOR|CURSOR|MARKER|VF ASSIGN SW1|VF ASSIGN SW2 ; The ASSIGNABLE button on the rear panel. CE models have ENG and PROD in place of INCOM.
ASSIGNABLE HDLA = *OFF|EXTENDER|5600K|FAN MAX ; Only with an HDLA large lens adaptor.
RE.ROTATION = *STD|RVS ; Direction of the front menu knob. STD: clockwise moves the pointer down or raises a value. RVS: the other way round.
@10 U10 36 SWITCH ASSIGN2 :: Sets what the lens VTR button, the front RET button and the two handle buttons do.
LENS VTR S/S = OFF|RETURN1 SW|*RETURN2 SW|INCOM|VF ASSIGN SW1|VF ASSIGN SW2 ; The VTR START/STOP button on the lens. CE models have ENG and PROD in place of INCOM.
FRONT RET = OFF|RETURN1 SW|*RETURN2 SW|INCOM|D.EXTENDER
HANDLE SW1 = OFF|*RETURN1 SW|RETURN2 SW|INCOM|ZOOM(T) ; The RET 1 button on the handle. CE models have ENG and PROD in place of INCOM.
HANDLE SW2 = OFF|RETURN1 SW|RETURN2 SW|*INCOM|ZOOM(W) ; The INCOM button on the handle. CE models have ENG (factory) and PROD in place of INCOM.
ZOOM SPEED = 0..99*20
@11 U12 36 HEADSET MIC :: Matches the intercom input to your headset type.
INTERCOM MIC = *DYNAMIC|CARBON|MANUAL
LEVEL = *-60 dB|-40 dB|-20 dB ; Fixed and shown in brackets with DYNAMIC or CARBON.
INPUT GAIN = -6 dB|*0 dB|6 dB ; Second value of LEVEL in the manual.
POWER = ON|*OFF ; Fixed and shown in brackets with DYNAMIC or CARBON.
UNBAL = *ON|OFF ; Fixed and shown in brackets with CARBON.
@12 - 36 INTERCOM :: Sends the intercom and program channels to the left ear, right ear or both on the INTERCOM connector.
INTERCOM RECEIVE SELECT = *SEPARATE|MIX
INTERCOM = ---|*LEFT|RIGHT|BOTH ; UC models only.
ENG = ---|*LEFT|RIGHT|BOTH ; CE models only.
PROD = ---|*LEFT|RIGHT|BOTH ; CE models only.
PGM1 = ---|LEFT|*RIGHT|BOTH
PGM2 = ---|LEFT|*RIGHT|BOTH
TRACKER = ---|*LEFT|RIGHT|BOTH
SIDE TONE = 0..99~MU*50 ; How loudly you hear yourself. MU mutes it.
@13 - 36 TRACKER :: The same routing for the TRACKER connector.
TRACKER RECEIVE SELECT = *SEPARATE|MIX
INTERCOM = ---|*LEFT|RIGHT|BOTH ; UC models only.
ENG = ---|*LEFT|RIGHT|BOTH ; CE models only.
PROD = ---|*LEFT|RIGHT|BOTH ; CE models only.
PGM1 = ---|LEFT|*RIGHT|BOTH
PGM2 = ---|LEFT|*RIGHT|BOTH
@14 - 36 EARPHONE :: The same routing for the EARPHONE jack.
EARPHONE RECEIVE SELECT = *SEPARATE|MIX
INTERCOM = ---|*LEFT|RIGHT|BOTH ; UC models only.
ENG = ---|*LEFT|RIGHT|BOTH ; CE models only.
PROD = ---|*LEFT|RIGHT|BOTH ; CE models only.
PGM1 = ---|LEFT|*RIGHT|BOTH
PGM2 = ---|LEFT|*RIGHT|BOTH
TRACKER = ---|*LEFT|RIGHT|BOTH
@15 - 37 OPERATOR FILE :: Moves your operator settings to and from a USB drive.
READ (USB>CAM) = ! ; Reads the operator file from a USB drive.
WRITE (CAM>USB) = ! ; Writes the current operator settings to a USB drive.
PRESET = ! ; Returns the operator settings to the preset stored in the camera.
FILE ID = ?comment ; Up to 16 characters.
CAM CODE = ?code
DATE = ?date`,
PAINT:`
@P01 - 37 SW STATUS :: One page to switch the main picture corrections on or off.
FLARE = *ON|OFF
GAMMA = *ON|OFF
BLK GAM = ON|*OFF
KNEE = *ON|OFF
WHT CLIP = *ON|OFF
DETAIL = *ON|OFF
LVL DEP = *ON|OFF
SKIN DTL = ON|*OFF
MATRIX = ON|*OFF
@P02 - 37 VIDEO LEVEL :: Sets white, black, flare and gamma for red, green and blue separately, with a master value where there is one.
WHITE = RGB -99..99*0 ; White has no master value.
BLACK = RGBM -99..99*0
FLARE = RGBM -99..99*0
GAMMA = RGBM -99..99*0
V MOD = RGBM -99..99*0
FLARE SW = *ON|OFF
V MOD SW = *ON|OFF
D. SHAD = ON|*OFF ; Can be chosen only with a lens that supports dynamic shading.
TEST = *OFF|SAW|10STEP
@P03 - 37 COLOR TEMP :: Sets white balance by colour temperature or by hand, turns on automatic tracking and sets the master gain.
WHITE = RGB -99..99*0
AUTO WHITE BALANCE = !
COLOR TEMP = 0..65535K/100*3200
BALANCE = -99..99*0
ATW = ON|*OFF
SPEED = 1|2|3|*4|5
MASTER = -3.0..12.0 dB/0.1*0
@P04 - 38 GAMMA :: Sets the gamma curve: level, coarse value and which table is used.
LEVEL = RGBM -99..99*0
COARSE = 0.35..0.90/0.05*0.45
TABLE = *STANDARD|HYPER & 1|2|*3|4|5|6|7 ; Factory table is 3 on UC models and 2 on CE models. STANDARD: 1 like a camcorder, 2 gain x4.5, 3 gain x3.5, 4 like SMPTE-240M, 5 like ITU-R709, 6 gain x5.0, 7 x5.0-709. HYPER has 1 to 4: 325% or 460% down to 100%, then the same down to 109% (factory 4).
GAMMA = *ON|OFF
TEST = *OFF|SAW|10STEP
@P05 - 38 BLACK GAMMA :: Adjusts gamma in the dark parts of the picture.
LEVEL = RGBM -99..99*0
RANGE = LOW|L.MID|H.MID|*HIGH & ON|*OFF
TEST = *OFF|SAW|10STEP
@P06 - 38 SATURATION :: Sets colour strength, with a separate low key control.
SATURATION = -99..99*0 & ON|*OFF
LOW KEY SAT = -99..99*0
RANGE = LOW|L.MID|H.MID|*HIGH & ON|*OFF
TEST = *OFF|SAW|10STEP
@P07 - 38 KNEE :: Sets the knee: where it starts, how steep it is, and whether it works automatically.
K POINT = RGBM -99..99*0
K SLOPE = RGBM -99..99*0
KNEE = *ON|OFF
KNEE MAX = ON|*OFF
KNEE SAT = -99..99*0 & ON|*OFF
AUTO KNEE = *OFF|AUTO
POINT LIMIT = -99..99*0
SLOPE = -99..99*0
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
@P08 - 38 WHITE CLIP :: Sets the level where white is clipped.
W CLIP = -99..99*0 & *ON|OFF
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
@P09 - 39 DETAIL 1 :: Main sharpness settings for the camera's output.
DETAIL = *ON|OFF
LEVEL = -99..99*0
LIMITER M = -99..99*0
LIMITER WHT = -99..99*0
LIMITER BLK = -99..99*0
CRISP = -99..99*0
LEVEL DEPEND = -99..99*0 & *ON|OFF
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
@P10 - 39 DETAIL 2 :: Further sharpness settings: ratio, frequency and knee aperture.
H/V RATIO = -99..99*0
FREQ = -99..99*0
MIX RATIO = -99..99*0
KNEE APT = -99..99*0 & ON|*OFF
DTL H/V MODE = *H/V|V only
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
@P11 - 39 SKIN DETAIL :: Controls detail separately in up to three chosen colour ranges, such as skin.
SKIN DTL = ON|*OFF
SKIN GATE = *OFF|1|2|3 ; Marks the colour range of one channel in the picture. Shows (MAT) while GATE of MULTI MATRIX is on.
ABS = ?mode ; Highlighted when values are shown as absolute numbers. Only LEVEL has absolute values here.
ZOOM LINK = *OFF|ON
TELE = 0..99*99
WIDE = 0..99*0
CH SW 2/3 = ON|*OFF & ON|*OFF ; Channel 1 is always on.
HUE = ! & ! & ! ; Three channels.
PHASE = 0..359*0 & 0..359*0 & 0..359*0
WIDTH = 0..90*29 & 0..90*29 & 0..90*29
SAT = -99..99*-89 & -99..99*-89 & -99..99*-89
LEVEL = -99..99*0 & -99..99*0 & -99..99*0
@P12 - 39 USER MATRIX :: Fine colour correction using six pairs of colour signals, or a ready-made matrix.
R-G = -99..99*0
R-B = -99..99*0
G-R = -99..99*0
G-B = -99..99*0
B-R = -99..99*0
B-G = -99..99*0
MATRIX = ON|*OFF
PRESET = *ON|OFF & SMPTE-240M|*ITU-709|SMPTE-WIDE|NTSC|EBU|ITU-601 ; Shows -- and cannot be changed while MATRIX is off.
USER = ON|*OFF ; Shows -- and cannot be changed while MATRIX is off.
MULTI = ON|*OFF ; Shows -- and cannot be changed while MATRIX is off.
ADAPTIVE MATRIX = *OFF|ON
@P13 - 40 MULTI MATRIX :: Changes hue and saturation in any of 16 separate colour directions.
PHASE = *0|23|45|68|90|113|135|158|180|203|225|248|270|293|315|338 ; Pick the colour direction first, then set HUE and SAT for it.
HUE = -99..99*0
SAT = -99..99*0
ALL CLEAR = !
GATE = ON|*OFF ; Shows the channel number in brackets while SKIN GATE of SKIN DETAIL is on.
MATRIX = ON|*OFF
PRESET = *ON|OFF & SMPTE-240M|*ITU-709|SMPTE-WIDE|NTSC|EBU|ITU-601 ; Shows -- and cannot be changed while MATRIX is off.
USER = ON|*OFF ; Shows -- and cannot be changed while MATRIX is off.
MULTI = ON|*OFF ; Shows -- and cannot be changed while MATRIX is off.
@P14 - 40 SHUTTER :: Sets the electronic shutter in steps, or the ECS frequency.
SHUTTER = ON|*OFF & *1/100|1/125|1/250|1/500|1/1000|1/2000 ; These steps are for 59.94i and 59.94P. 50i and 50P start at 1/60 in place of 1/100.
ECS FREQ = 60.00..4300 Hz/10*60.00 ; Range for 59.94i. 50i: 50.00 to 4700 Hz. 59.94P: 59.96 to 4600 Hz. 50P: 50.03 to 4600 Hz.
@P15 - 40 SCENE FILE :: Stores and recalls complete picture looks. The camera holds five.
1 = ! ; To recall a file, only choose its number.
2 = !
3 = !
4 = !
5 = !
STORE = ! ; Choose the file number first, then run STORE.
STANDARD = ! ; Loads the standard picture settings.
READ (USB>CAM) = ! ; Loads five scene files from a USB drive.
WRITE (CAM>USB) = ! ; Writes the five scene files to a USB drive.
FILE ID = ?comment ; Up to 16 characters.
CAM CODE = ?code
DATE = ?date`,
MAINTENANCE:`
@M01 - 41 AUTO SETUP :: Runs the automatic black, white and level adjustments.
AUTO BLACK = !
AUTO WHITE = !
AUTO LEVEL = !
AUTO WHITE SHADING = !
AUTO BLACK SHADING = !
TEST = *OFF|SAW|10STEP
@M02 - 41 WHITE SHADING :: Evens out white level across the picture, separately for red, green and blue.
V SAW = RGB -99..99*0
V PARA = RGB -99..99*0
H SAW = RGB -99..99*0
H PARA = RGB -99..99*0
WHITE = RGB -99..99*0
AUTO WHITE SHADING = !
WHITE SHAD MODE = RGB|*RB
@M03 - 41 BLACK SHADING :: Evens out black level across the picture.
V SAW = RGB -99..99*0
V PARA = RGB -99..99*0
H SAW = RGB -99..99*0
H PARA = RGB -99..99*0
BLK SET = RGB -99..99*0
BLACK = RGBM -99..99*0
MASTER GAIN = -6 dB|-3 dB|*0 dB|3 dB|6 dB|9 dB|12 dB
AUTO BLACK SHADING = !
2D BLACK SHADING = *ON|OFF
@M04 - 41 OHB MATRIX :: Adjusts hue and saturation of the optical block's own matrix in 16 colour directions.
PHASE = *0|23|45|68|90|113|135|158|180|203|225|248|270|293|315|338 ; Pick the colour direction first, then set HUE and SAT for it.
HUE = -99..99*0
SAT = -99..99*0
ALL CLEAR = ! ; Clears HUE and SAT for every direction.
OHB MATRIX = ON|*OFF
MATRIX = ON|*OFF
@M05 - 42 AUTO IRIS :: Sets how the automatic iris measures the picture and how bright it aims.
AUTO IRIS = ON|*OFF
WINDOW = *1|2|3|4|5|6 ; Six shapes for the area where light is measured. The manual shows them as drawings.
OVERRIDE = -99..99*0 ; Shifts the auto iris level by up to 2 stops either way. --- is off. It goes back to --- when the power goes off.
IRIS LEVEL = -99..99*0 ; Up to 4 stops either way.
APL RATIO = -99..99*65
IRIS GAIN = -99..99*0
IRIS CLOSE = ON|*OFF
@M06 - 42 LENS :: Iris display, lens aberration correction and focus display.
F NO. DISP = *CONTROL|RETURN ; What the panel shows with auto iris off. CONTROL is the value the camera sends, RETURN the value the lens reports.
ALAC = *AUTO|OFF ; Automatic lens aberration compensation. The status shows ACTIVE while compensating, WAIT while the lens starts up, and STOP if the lens does not support it.
AF DISPLAY = ON|*OFF
@M07 U13 42 MIC GAIN :: Sets microphone gain. Works only in standalone use.
MIC1 = 20 dB|30 dB|40 dB|50 dB|*60 dB ; Works only without a CCU.
MIC2 = 20 dB|30 dB|40 dB|50 dB|*60 dB
FRONT MIC +48V = *ON|OFF
@M08 - 42 CALL/TALLY :: Decides which call signals light the tally, and sets the up tally and camera number.
CCU CALL = *ON|OFF ; Shows --- and cannot be changed without a CCU.
CAM CALL = ON|*OFF
TALLY BRIGHTNESS = 0..100*50
NUMBER BRIGHTNESS = 0..100*50
CAMERA NUMBER = 0..96~---*0 ; The factory setting is ---, meaning no number.
NUMBER DISPLAY = *AUTO|ON|OFF ; AUTO follows the UP TALLY switch on an HDLA large lens adaptor.
@M09 U14 42 OUTPUT FORMAT :: Shows the video format in use.
CURRENT = ?1080-59.94i ; 1080 59.94i or 50i, or 720 59.94P or 50P.
@M10 U15 43 TEST OUT :: Sets what the TEST OUT connector carries.
OUTPUT = SD-SYNC|HD-SYNC|VF|*VBS|PROMPTER ; The camera outputs section of the manual calls the last choice PROMPTER2. That signal is on the HSC300R only.
CHARACTER = ON|*OFF ; For VBS. Adds the viewfinder text to the output.
GAIN = -99..99*0 ; For VBS.
CHROMA = -99..99*0 ; For VBS.
SETUP = ON|*OFF ; For VBS, with an NTSC format.
V-PHASE = -999..999*0 ; For SD-SYNC and HD-SYNC.
H-PHASE = -999..999*0 ; For SD-SYNC and HD-SYNC.
DOWN CONVERTER SELECT = *MAIN|RET|VF ; For VBS. SD-SDI and VBS always carry the same picture.
ASPECT = *SQ|EC ; For VBS.
@M11 U16 43 SDI OUT :: Sets what the SDI connector carries.
SDI OUT = OFF|*MAIN|VF|RET|SD-SDI|SDI PROMPTER ; Camera picture, viewfinder picture, return video, SD or prompter. SDI PROMPTER works only on an HSC300R with an HSCU300R.
CHARACTER = ON|*OFF
EMB AUDIO = *OFF|MIC|PGM ; Sound inside the signal.
DOWN CONVERTER SELECT = *MAIN|RET|VF ; For SD-SDI.
ASPECT = *SQ|EC ; For SD-SDI.
@M12 U11 43 POWER SAVE :: Turns the down converter, the prompter output and the digital extender on or off.
DOWN CONVERTER = PWR SAVE|*ACTIVE ; Needed for SD-SDI and VBS.
PROMPTER = *PWR SAVE|ACTIVE ; Set it to ACTIVE to get a prompter picture.
D.EXT ENABLE = ENABLE|*DISABLE
@M13 U17 43 TRUNK :: Settings for the trunk data line.
TRUNK = *ON|OFF ; ON sends the trunk line of the CCU to the REMOTE connector.
@M14 - 43 GENLOCK :: Shows and adjusts external sync.
REFERENCE = ?status ; Whether the camera is locked to a reference.
GENLOCK = *ENABLE|DISABLE ; Not shown when a CCU is connected.
STATUS = ?status
FORMAT = ?format
PHASE V = -1024..1023*0
PHASE H = -1700..1700*0
@M15 - 43 DATE :: Sets the clock and the way the date is written.
DATE/TIME = ?date and time
FILE TIMESTAMP FORMAT = 1 Y/Mn/D|2 Mn/D|3 D/M/Y|4 D/M|*5 M/D/Y|6 M/D ; Mn is the month as a number, M as letters.
@M16 - 43 BATTERY ALARM :: Sets the two voltages that trigger a battery warning.
BEFORE END = 11.5..17.0 V/0.1*11.5
END = 11.0..11.5 V/0.1*11.0
@M17 - 43 OTHERS :: Fan, colour bars and white balance options.
FAN MODE = OFF|*AUTO1|AUTO2|MIN|MAX ; AUTO1 turns at normal speed, AUTO2 more slowly.
CAM BARS = ON|*OFF
WHITE SETUP MODE = AWB|*A.LVL
FILTER WHT MEM = ON|*OFF ; Keeps a separate white balance memory for each CC filter position. HSC300RF and HSC300R only.
@M18 - 43 EXT RETURN :: Sets the aspect ratio of an external return picture.
SD ASPECT = *SQ|EC
@M19 - 44 OPTION KEY :: Installs optional software from a USB drive.
READ (USB>CAM) = ! ; Reads the install key.
INSTALLED OPTION = ?option ; Shown only if an option is installed.`,
FILE:`
@F01 - 44 OPERATOR FILE :: Saves and loads the operator's own settings, including the customised USER menu.
READ (USB>CAM) = ! ; Reads the operator file from a USB drive.
WRITE (CAM>USB) = ! ; Writes the current operator settings to a USB drive.
PRESET = ! ; Returns the operator settings to the preset stored in the camera.
STORE PRESET FILE = ! ; Makes the current operator settings the new preset.
FILE ID = ?comment ; Up to 16 characters.
CAM CODE = ?code
DATE = ?date
@F02 - 44 SCENE FILE :: The same scene file functions as PAINT page P15.
1 = ! ; To recall a file, only choose its number.
2 = !
3 = !
4 = !
5 = !
STORE = ! ; Choose the file number first, then run STORE.
STANDARD = ! ; Loads the standard picture settings.
READ (USB>CAM) = ! ; Loads five scene files from a USB drive.
WRITE (CAM>USB) = ! ; Writes the five scene files to a USB drive.
FILE ID = ?comment ; Up to 16 characters.
CAM CODE = ?code
DATE = ?date
@F03 - 45 REFERENCE :: Stores the reference file, which holds the camera's standard values.
STORE FILE = ! ; Saves the current settings as the reference.
STANDARD = ! ; Loads the standard values from the reference file.
ALL PRESET = ! ; Brings back the factory reference file.
READ (USB>CAM) = ! ; Loads the reference file from a USB drive.
WRITE (CAM>USB) = ! ; Writes the reference settings to a USB drive.
FILE ID = ?comment ; Up to 16 characters.
CAM CODE = ?code
DATE = ?date
@F04 - 45 LENS FILE :: Chooses the lens file and sets where the centre marker sits.
STORE FILE = !
NO. = 1..17*1 ; 1 to 16 are for non-serial lenses, 17 for a serial lens.
NAME = ?name ; Can be changed only for a non-serial lens.
F NO = 1.0..3.4/0.1*1.7 ; F-stop of the lens. Can be changed only for a non-serial lens.
CENTER MARKER H POS = -20..20*0 ; Higher moves the marker right.
CENTER MARKER V POS = -20..20*0 ; Higher moves the marker down.
CENTER MARKER STORE = !
@F05 - 45 OHB FILE :: Stores offset values that belong to the image sensor block.
STORE FILE = ! ; Saves the offset values of this sensor block. You don't need to do it again after the block is refitted.
@F06 - 45 FILE CLEAR :: Clears stored settings and shading data.
PRESET OPERATOR = !
REFERENCE (ALL) = !
10 SEC CLEAR = ON|*OFF ; When on, holding the knob on an item for another 10 seconds also sets the reference file for it back to the factory value.
OHB WHITE SHAD (ALL) = !
OHB BLACK SHAD = !
OHB ND OFFSET = !
OHB MATRIX = !`,
DIAGNOSIS:`
@D01 - 45 OPTICAL LEVEL :: Shows the light level on the fibre in both directions. HSC300RF and HSC100RF only, so the pages below are D01 to D03 on the HSC300R and HSC100R.
CCU>CAM = ?GREEN, YELLOW, RED, NG or NO SIGNAL ; Light arriving at the camera.
CAM>CCU = ?GREEN, YELLOW, RED, NG or NO SIGNAL ; Light arriving at the control unit.
@D02 - 46 BOARD STATUS :: Shows whether each circuit board is working.
OHB = ?OK or NG
DPR = ?OK or NG
SY = ?OK or NG
PS = ?OK or NG
SDI = ?OK or NG ; HSC300RF and HSC100RF only. The HSC300R and HSC100R have CD here.
@D03 U18 46 ROM VERSION :: Lists the software versions in the camera.
CAMERA APP = ?Vx.xx
O.S = ?Vx.xx
PANEL = ?Vx.xx ; Shown only with an HDLA large lens adaptor.
TG = ?Vx.xx
SY = ?Vx.xx
DPR = ?Vx.xx ; Called DPR1 on the HSC300R and HSC100R.
SDI = ?Vx.xx ; HSC300RF and HSC100RF only. The HSC300R and HSC100R have CD1 and CD2 here.
@D04 - 46 SERIAL NO. :: Shows the model and serial number.
MODEL = ?HSCxxxx
NO. = ?xxxxxxx`};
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

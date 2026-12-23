/* Sony HDC2500/HDC2400/HDC2570/HDC2550 menu tree, from manual pages 40 to 69. Shared by the guide and the menu simulator.
   @page USERno manualpage TITLE :: what the page is for
   ITEM = field & field ; note      field: a|*b|c (star = factory value), 0..100%*25 (range, unit, factory value), RGB range, ! (push to run), ?text (display only) */
const MENU_SRC={
OPERATION:`
@01 U04 46 VF DISPLAY :: Chooses which status texts appear in the viewfinder when the DISPLAY switch is at DISPLAY.
EX = *ON|OFF|3S ; Shows EX while a lens extender is in use.
ZOOM = ON|*OFF|3S ; Zoom position from 0 (wide) to 99 (telephoto).
DISP = *LEFT|RIGHT
FOCUS = ON|*OFF|3S ; Focus position. Works only with a serial lens.
ND = *ON|OFF|3S ; Number of the ND filter in use.
CC = *ON|OFF|3S ; Letter of the colour filter in use. Not on the HDC2400, which has no CC filters.
5600K = *ON|OFF|3S ; Shows 5600K while that mode is on.
IRIS = *ON|OFF|3S ; F value of the lens.
WHITE = ON|*OFF|3S ; White balance memory in use: W:A, W:B or W:P.
D.EXT = *ON|OFF|3S ; Shows D.EXT while the digital extender is in use.
OPAC = ON|*OFF|3S ; Shows OPAC while optical axis compensation is on.
GAIN = *ON|OFF|3S ; Video gain in dB.
SHUTTER = *ON|OFF|3S ; Shutter or ECS status.
BATT = ON|*OFF|3S ; Input voltage.
RETURN = *ON|OFF|3S
TALK = *ON|OFF|3S ; Shows TALK while the intercom microphone is on.
MESSAGE = *ALL|WRN|AT|OFF ; ALL shows every message, WRN warnings and above, AT auto setup information and above.
FOLLOW F = ON|*OFF|3S
FOCUS NAME = OFF|1S|3S|5S|*ON ; Shows the focus marker name, and for how long.
FOCUS FORM = *NORMAL|ABS(AUTO)|ABS(m)|ABS(ft) ; NORMAL is a number from 0 to 255. ABS shows a distance in the lens's own unit, metres or feet.
@02 U05 47 '!' IND :: Decides which unusual settings raise a "!" on the status screen, and what counts as normal.
ND = *ON|OFF & *1|2|3|4|5 ; The second value is the normal filter. Any other filter raises the "!". Several can be marked as normal.
CC = *ON|OFF & A|*B|C|D|E ; The second value is the normal colour filter. Several can be marked as normal. Not on the HDC2400, which has no CC filters.
WHITE = *ON|OFF & P|*A|B ; The second value is the normal white balance memory. The factory setting accepts both A and B.
5600K = *ON|OFF & ON|*OFF
GAIN = *ON|OFF & *L|M|H ; The second value is the gain position that counts as normal.
SHUTTER = *ON|OFF & ON|*OFF
FAN = *ON|OFF & *AUTO1|AUTO2|MIN|MAX
EXT = *ON|OFF
FORMAT = *ON|OFF & *1080-59.94i|1080-29.97PsF|1080-50i|1080-25PsF|1080-24PsF|1080-23.98PsF|1080-59.94P|1080-50P|720-59.94P|720-50P|1080-59.94i (2x)|1080-50i (2x)|720-59.94P (2x)|720-50P (2x) ; The second value is the normal format. This is the HDC2500 list. The other models have 1080-59.94i, 1080-50i, 720-59.94P and 720-50P.
Y TALLY = *ON|OFF
@03 U06 47 VF MARKER :: Framing aids in the viewfinder: centre mark, safety zone and aspect ratio markers.
MARKER = *ON|OFF & *WHITE|BLACK|DOT ; Turns the markers on or off.
LEVEL = 0..100%*40
CENTER = ON|*OFF & *1|2|3|4 ; 1 is a full cross, 2 a full cross with a hole, 3 the centre only, 4 the centre with a hole.
SAFETY ZONE = ON|*OFF & 80.0%|*90.0%|92.5%|95.0%
EFFECT = ON|*OFF ; Shows OFF(ASSIST IND) or OFF(AF DISP) while the focus assist indicator or the AF display is on. They cannot be shown together.
ASPECT = ON|*OFF & 16:9|15:9|14:9|13:9|*4:3
MASK = ON|*OFF & 0..15*12 ; Darkens the picture outside the aspect area. With an HDLA large lens adaptor and VF SCAN at 4:3, the aspect is fixed at 4:3 and this stays on.
SAFETY = ON|*OFF & 80.0%|*90.0%|92.5%|95.0% ; Safety marker for aspect mode.
@04 U02 48 VF DETAIL :: Sharpens edges in the viewfinder only, so you can see when focus is right.
VF DETAIL = *ON|OFF & 0..100%*25 ; Adds a detail signal to sharp edges. Focus is best where it is strongest. Fixed while an HDLA large lens adaptor is attached.
CRISP = -99..99*0 ; Removes the finest parts of the detail signal.
FREQUENCY = *9M|14M|18M ; Changes which band of edges is sharpened.
FLICKER = ON|*OFF ; Makes the detail signal flicker so it is easier to spot.
AREA = 10..100%*100 ; Limits where in the picture the detail signal appears.
ZOOM LINK = *ON|OFF & 0..100%*50 ; Detail level at full wide. The level then follows the zoom position.
COLOR DETAIL = ON|*OFF & *BLUE|RED|YELLOW ; Shows the detail signal in a colour. Useful on LCD screens.
PEAK COLOR = ON|*OFF ; Changes the colour where the detail signal is strongest.
CHROMA LEVEL = 100%|50%|*25%|0% ; Reduces colour in the viewfinder picture only.
RETURN DISABLE = ON|*OFF ; Chooses whether viewfinder detail is off while return video is shown.
@05 - 48 FOCUS POSITION METER1 :: A scale in the viewfinder that shows the current focus position and your stored focus marks.
FOCUS POSITION METER = *OFF|ON ; Shows or hides the scale.
NEAR LIMIT = 0..999*0 ; Near end of the scale.
FAR LIMIT = 0..999*999 ; Far end of the scale.
DIRECTION = *HORIZONTAL|VERTICAL ; Along the top of the screen, or down its right side.
SIZE = *NORMAL|HALF
RULED LINE = *OFF|ON
INDEX COLOR = BLACK|*WHITE ; Colour of the pointer for the current focus.
INDEX WIDTH = *1|2|3|4|5
MARKER WIDTH = *1|2|3|4|5|6|7|8|9
CURRENT FOCUS DIST = ?distance ; Current focus distance.
@06 - 49 FOCUS POSITION METER2 :: Stores up to three focus marks and sets what you see when focus lands on one.
SENSE = 1|*2|3|4|5 ; Higher is more sensitive when deciding that focus is on the mark.
NAME DISP = OFF|1S|3S|5S|*ON ; Shows the mark's name, and for how long.
FRAME DISP = OFF|1S|3S|5S|*ON ; Shows a coloured frame, and for how long.
FRAME WIDTH = 1|*2|3|4|5
MKR1 REG = ! ; Stores the current focus position as mark 1. Marks 2 and 3 work the same way.
MKR1 DISP = *OFF|ON ; Shows or hides the mark.
MKR1 COLOR = *RED|GREEN|BLUE|YELLOW|ORANGE|PURPLE|GRAY|BLACK|WHITE ; Also sets the colour of the frame.
MKR1 NAME = ?MARKER 1 ; Up to 8 characters.
MKR1 POS = 0..999*0 ; Moves the mark by hand.
@07 U03 49 FOCUS ASSIST :: A level indicator that shows how sharp a chosen area is.
INDICATOR = ON|*OFF ; Focus is best where the indicator reaches its highest level.
MODE = *BOX|B&W|COL & *BTM|LEFT|TOP|RIGHT ; Type of indicator and where it sits.
LEVEL = 0..100%*40 & *QUICK|SMOOTH ; Density and response speed.
GAIN = 0..99*50 ; Sensitivity. Normally set automatically from the area size.
OFFSET = 0..99*50 ; Offset of the focus value. Normally set automatically.
AREA MARKER = ON|*OFF ; Shows the area being measured.
SIZE = SMALL|*MIDDLE|LARGE ; If the area is too large it takes in the background too, and the reading drifts from the subject.
POSITION = LEFT|*CENTER|RIGHT
POSITION H = 0..99*50
POSITION V = 0..99*50
@08 - 49 VF DYNAMIC CONTRAST :: Raises contrast in the viewfinder only, to help you focus on bright or flat scenes. Shown only when CAM MODE is 4K/HDR MODE.
DYNAMIC CONTRAST = ON|*OFF ; Shows (OFF) unless the output format is 1080/50P or 1080/59.94P in 4K/HDR.
GAIN = 0..100%*0 ; Strength of the contrast signal.
FILTER = *WIDE|NARROW ; Range of picture points used to find contrast.
MODE = *HIGHLIGHT|FOGGY ; HIGHLIGHT lifts contrast in bright parts, FOGGY in hazy pictures with low contrast.
@09 U08 50 ZEBRA :: Stripes over parts of the viewfinder picture that reach a set video level.
ZEBRA = ON|*OFF & *1|2|1&2
ZEBRA1 LEVEL = 50..109%*70
ZEBRA1 WIDTH = 0..30%*10
ZEBRA2 = 50..109%*100
@10 U07 50 CURSOR :: A box or cross you can place anywhere in the viewfinder.
CURSOR = ON|*OFF ; The manual says this is shown only with an HDLA large lens adaptor.
LEVEL = *WHITE|BLACK|DOT & 0..100%*40
BOX/CROSS = *BOX|CROSS
H POSITION = 0..99*50 ; Shown only with an HDLA large lens adaptor.
V POSITION = 0..99*50
WIDTH = 0..99*50
HEIGHT = 0..99*50
BOX MEMORY = *OFF|ON & *OFF|ON & *OFF|ON ; Three boxes can be remembered.
H POSI = 0..99*50 & 0..99*50 & 0..99*50
V POSI = 0..99*50 & 0..99*50 & 0..99*50
WIDTH (BOX) = 0..99*50 & 0..99*50 & 0..99*50
HEIGHT (BOX) = 0..99*50 & 0..99*50 & 0..99*50
@11 - 50 BOX CURSOR FILE :: Names and stores five cursor boxes, and moves them to or from a USB drive.
1: = ?name ; Put the cursor left of the number to pick a file, right of it to enter a name.
2: = ?name
3: = ?name
4: = ?name
5: = ?name
STORE = ! ; Stores the file name in the camera.
READ (USB>CAM) = ! ; Copies the box cursor file from a USB drive to the camera.
WRITE (CAM>USB) = ! ; Copies the box cursor file from the camera to a USB drive.
@12 - 50 SPIRIT LEVEL :: An on-screen level that shows whether the camera is tilted.
INDICATOR = ON|*OFF ; While this is on, the cursor's BOX MEMORY does not work.
MODE = *1|2 ; Two styles of indicator.
REVERSE = *OFF|ON ; Flips the direction the indicator moves.
SCALE = 50..150%*100 ; Width of the indicator.
H POSITION = 0..99*50
V POSITION = 0..99*97
ANGLE = ?angle ; Current tilt.
OFFSET = -90..90*0
SET ZERO ANGLE = ! ; Makes the current angle count as level.
CLEAR = ! ; Sets OFFSET back to 0.
@13 U01 51 VF OUT :: Chooses the viewfinder picture: colour or a single signal, a mix with return video, or picture in picture.
VF OUT = *COLOR|Y|R|G|B ; Fixed while an HDLA large lens adaptor is attached.
RET MIX VF = ON|*OFF ; Mixes return video into the viewfinder picture. Fixed while an HDLA large lens adaptor is attached.
MIX DIRECTION = MAIN|*RET
MIX VF MODE = *Y-MIX|Y/C-MIX|WIRE(W)|WIRE(B)
MIX VF LEVEL = 0..99%*99
CHARACTER LEVEL = 1|2|3|*4|5
PinP = *OFF|RETURN|HD PROMPTER ; Picture in picture with return video or the HD prompter. Not available in standalone use, or while HD TRUNK FRAME SYNCHRO is on.
POSITION = *1|2|3|4
SIZE = 1/2.5|*1/3|1/4
MODE = *---|1|2|3|4 ; Which picture is large and which is small. RETURN has four modes, HD PROMPTER has two.
@14 U09 52 SWITCH ASSIGN1 :: Sets the three GAIN switch positions and what the assignable switch on the side does.
GAIN L = -6 dB|-3 dB|*0 dB|3 dB|6 dB|9 dB|12 dB
GAIN M = -6 dB|-3 dB|0 dB|3 dB|*6 dB|9 dB|12 dB
GAIN H = -6 dB|-3 dB|0 dB|3 dB|6 dB|9 dB|*12 dB
ASSIGNABLE = *OFF|RETURN1 SW|RETURN2 SW|INCOM1|INCOM2|VF DETAIL|MIX VF|5600K|FAN MAX|D.EXTENDER|VF ASSIGN SW1|VF ASSIGN SW2|SPIRIT LEVEL INDICATOR|FOCUS ASSIST INDICATOR|PinP|RET1 SW TOGGLE|RET2 SW TOGGLE|RET3 SW TOGGLE|CURSOR ALL OFF|FLAG ; Function of the assignable switch. Switching D.EXTENDER can cause noise, which is not a fault. It does not work in a 2x speed format. With an HDLA adaptor the list is shorter: OFF, EXTENDER, 5600K, FAN MAX, D.EXTENDER, PinP and FLAG. On CE and E models the list has ENG and PROD instead of INCOM1 and INCOM2.
VF ASSIGN = OFF|*VF ASSIGN SW1|VF ASSIGN SW2|PinP ; Shown only when an HDLA large lens adaptor is attached.
VF OUT SW = *VF OUT RGB|FOCUS POSITION METER ; Shown only when an HDLA large lens adaptor is attached. With FOCUS POSITION METER, the R, G and B switches store and show focus marks 1, 2 and 3.
@15 U10 53 SWITCH ASSIGN2 :: Sets what the lens VTR button, the front RET buttons and the two handle buttons do.
LENS VTR S/S = OFF|RETURN1 SW|*RETURN2 SW|INCOM1|INCOM2|VTR S/S ; Function of the VTR button on the lens. On CE and E models all lists on this page have ENG and PROD instead of INCOM1 and INCOM2. VTR S/S works only in standalone use: it adds a REC signal to the SDI output and lights the tally red.
FRONT RET1 = OFF|*RETURN1 SW|RETURN2 SW|INCOM1|INCOM2|D.EXTENDER
FRONT RET2 = OFF|RETURN1 SW|*RETURN2 SW|INCOM1|INCOM2|D.EXTENDER|VTR S/S
HANDLE SW1 = OFF|*RETURN1 SW|RETURN2 SW|INCOM1|INCOM2|ZOOM(T)|VTR S/S
HANDLE SW2 = OFF|RETURN1 SW|RETURN2 SW|*INCOM1|INCOM2|ZOOM(W)
ZOOM SPEED = 0..99*20
HKCT INCOM MIC = OFF|*INCOM1|INCOM2 ; Function of the INTERCOM MIC switch on the HKC-T1500.
@16 - 54 EXT SWITCH :: Sets the function of each pin on the RET CTRL connector. A function runs when its pin touches ground (pin 3).
RET1 Pin:5 = OFF|*RETURN1 SW|RETURN2 SW|RETURN3 SW|INCOM 1|INCOM 2|EXTENDER|D.EXTENDER|5600K|VF DETAIL|SPIRIT LEVEL|FOCUS ASSIST|PinP|VF ASSIGN SW1|VF ASSIGN SW2|VTR S/S|TALLY R|TALLY G|TALLY Y ; The tally functions and VTR S/S work only in standalone use.
RET2 Pin:6 = OFF|RETURN1 SW|*RETURN2 SW|RETURN3 SW|INCOM 1|INCOM 2|EXTENDER|D.EXTENDER|5600K|VF DETAIL|SPIRIT LEVEL|FOCUS ASSIST|PinP|VF ASSIGN SW1|VF ASSIGN SW2|VTR S/S|TALLY R|TALLY G|TALLY Y
RET3 Pin:4 = OFF|RETURN1 SW|RETURN2 SW|*RETURN3 SW|INCOM 1|INCOM 2|EXTENDER|D.EXTENDER|5600K|VF DETAIL|SPIRIT LEVEL|FOCUS ASSIST|PinP|VF ASSIGN SW1|VF ASSIGN SW2|VTR S/S|TALLY R|TALLY G|TALLY Y
INCOM1 Pin:1 = OFF|RETURN1 SW|RETURN2 SW|RETURN3 SW|*INCOM 1|INCOM 2|EXTENDER|D.EXTENDER|5600K|VF DETAIL|SPIRIT LEVEL|FOCUS ASSIST|PinP|VF ASSIGN SW1|VF ASSIGN SW2|VTR S/S|TALLY R|TALLY G|TALLY Y
INCOM2 Pin:2 = OFF|RETURN1 SW|RETURN2 SW|RETURN3 SW|INCOM 1|*INCOM 2|EXTENDER|D.EXTENDER|5600K|VF DETAIL|SPIRIT LEVEL|FOCUS ASSIST|PinP|VF ASSIGN SW1|VF ASSIGN SW2|VTR S/S|TALLY R|TALLY G|TALLY Y
@17 - 54 RETURN :: Chooses which return picture from the camera control unit each RET button shows.
RET1 SW SEL = CCU RET1|CCU RET2|CCU RET3|CCU RET4 ; Follows the RET1 button setting.
RET2 SW SEL = CCU RET1|CCU RET2|CCU RET3|CCU RET4 ; Follows the RET2 button setting.
RET3 SW SEL = CCU RET1|CCU RET2|*CCU RET3|CCU RET4
RET1 SW+RET2 SW = *RET1 SW|RET3 SW ; What happens when you press RET 1 and RET 2 together.
VBS RET ASPECT = *EC|SQ ; Shape of the VBS return picture in standalone use. EC cuts the edges, SQ squeezes.
@18 U11 55 HEADSET MIC :: Matches the two intercom inputs to your headset type.
INTERCOM1 = *DYNAMIC|CARBON|MANUAL
LEVEL 1 = *-60 dB|-50 dB|-40 dB|-30 dB|-20 dB & -6 dB|*0 dB|6 dB ; The second value is the input gain. The level is fixed when DYNAMIC or CARBON is chosen.
POWER 1 = ON|*OFF ; Fixed when DYNAMIC or CARBON is chosen.
UNBAL 1 = *ON|OFF ; Fixed when CARBON is chosen.
INTERCOM2 = *DYNAMIC|CARBON|MANUAL
LEVEL 2 = *-60 dB|-50 dB|-40 dB|-30 dB|-20 dB & -6 dB|*0 dB|6 dB ; The second value is the input gain. The level is fixed when DYNAMIC or CARBON is chosen.
POWER 2 = ON|*OFF ; Fixed when DYNAMIC or CARBON is chosen.
UNBAL 2 = *ON|OFF ; Fixed when CARBON is chosen.
@19 - 55 INTERCOM1 :: Sends each intercom and program channel to the left ear, right ear or both on the INTERCOM 1 connector.
INTERCOM1 RECEIVE SELECT = *SEPARATE|MIX
INTERCOM = ---|*LEFT|RIGHT|BOTH ; Only on JN, SY and UC models. ENG and PROD take its place when ENG/PROD is set to MIX.
ENG = ---|*LEFT|RIGHT|BOTH
PROD = ---|*LEFT|RIGHT|BOTH
PGM1 = ---|LEFT|*RIGHT|BOTH
PGM2 = ---|LEFT|*RIGHT|BOTH
TRACKER = ---|*LEFT|RIGHT|BOTH
SIDE TONE = 0..99~MU*50
INTERCOM1/2 = *SEPARATE|MIX
ENG/PROD = *SEPARATE|MIX ; Only on JN, SY and UC models.
@20 - 55 INTERCOM2 :: Sends each intercom and program channel to the left ear, right ear or both on the INTERCOM 2 connector.
INTERCOM2 RECEIVE SELECT = *SEPARATE|MIX
INTERCOM = ---|*LEFT|RIGHT|BOTH ; Only on JN, SY and UC models. ENG and PROD take its place when ENG/PROD is set to MIX.
ENG = ---|*LEFT|RIGHT|BOTH
PROD = ---|*LEFT|RIGHT|BOTH
PGM1 = ---|LEFT|*RIGHT|BOTH
PGM2 = ---|LEFT|*RIGHT|BOTH
TRACKER = *---|LEFT|RIGHT|BOTH
SIDE TONE = 0..99~MU*50
INTERCOM1/2 = *SEPARATE|MIX
ENG/PROD = *SEPARATE|MIX ; Only on JN, SY and UC models.
@21 - 56 TRACKER :: The same routing for the TRACKER connector, plus its input and output levels.
TRACKER RECEIVE SELECT = *SEPARATE|MIX
INTERCOM = ---|*LEFT|RIGHT|BOTH ; Only on JN, SY and UC models. ENG and PROD take its place when ENG/PROD is set to MIX.
ENG = ---|*LEFT|RIGHT|BOTH
PROD = ---|*LEFT|RIGHT|BOTH
PGM1 = ---|LEFT|*RIGHT|BOTH
PGM2 = ---|LEFT|*RIGHT|BOTH
INPUT LEVEL = -20 dBu|*0 dBu & -6 dB|*0 dB|6 dB
OUTPUT LEVEL L-CH = *0 dBu|-6 dBu|-12 dBu|-18 dBu|-20 dBu|-24 dBu
OUTPUT LEVEL R-CH = *0 dBu|-6 dBu|-12 dBu|-18 dBu|-20 dBu|-24 dBu
@22 - 56 EARPHONE :: The same routing for the EARPHONE jack.
EARPHONE RECEIVE SELECT = *SEPARATE|MIX
INTERCOM = ---|*LEFT|RIGHT|BOTH ; Only on JN, SY and UC models. ENG and PROD take its place when ENG/PROD is set to MIX.
ENG = ---|*LEFT|RIGHT|BOTH
PROD = ---|*LEFT|RIGHT|BOTH
PGM1 = ---|LEFT|*RIGHT|BOTH
PGM2 = ---|LEFT|*RIGHT|BOTH
TRACKER = ---|*LEFT|RIGHT|BOTH
@23 - 56 OPERATOR FILE :: Moves your operator settings to and from a USB drive.
READ (USB>CAM) = ! ; Reads the operator file from the USB drive.
WRITE (CAM>USB) = ! ; Writes the current operator settings to the USB drive.
PRESET = ! ; Returns the operator settings to the preset stored in the camera.
FILE ID = ?comment ; Up to 14 characters.
CAM CODE = ?code
DATE = ?date`,
PAINT:`
@P01 - 57 SW STATUS :: One page to switch the main picture corrections on or off.
FLARE = *ON|OFF
GAMMA = *ON|OFF
BLK GAM = ON|*OFF
KNEE = *ON|OFF
WHT CLIP = *ON|OFF
DETAIL = *ON|OFF
LVL DEP = *ON|OFF
SKIN DTL = ON|*OFF
MATRIX = ON|*OFF
@P02 - 57 VIDEO LEVEL :: Sets white, black, flare and gamma for red, green and blue separately, with a master value where there is one.
WHITE = RGB -99..99*0 ; White has no master value.
BLACK = RGBM -99..99*0
FLARE = RGBM -99..99*0
GAMMA = RGBM -99..99*0
V MOD = RGBM -99..99*0
FLARE SW = *ON|OFF
V MOD SW = *ON|OFF
TEST = *OFF|SAW|10STEP
@P03 - 57 COLOR TEMP :: Sets white balance by colour temperature or by hand, and turns on automatic tracking.
WHITE = RGB -99..99*0
AUTO WHITE BALANCE = !
COLOR TEMP = 0..65535K/100*3200
BALANCE = -99..99*0
ATW = ON|*OFF
SPEED = 1|*2|3|4|5
MASTER = -3.0..12.0 dB/0.1*0
@P04 - 57 GAMMA :: Sets the gamma curve: level, coarse value and which table is used.
LEVEL = RGBM -99..99*0
COARSE = 0.35..0.90/0.05*0.45
TABLE = *STANDARD|HYPER|USER & 1|2|3|4|*5|6|7 ; STANDARD: 1 like a camcorder, 2 gain x4.5, 3 gain x3.5, 4 like SMPTE-240M, 5 like ITU-R709, 6 gain x5.0, 7 x5.0-709. HYPER has 1 to 4: 325% or 460% down to 100%, then the same down to 109%. USER has 1 to 5.
GAMMA = *ON|OFF
TEST = *OFF|SAW|10STEP
@P05 - 58 BLACK GAMMA :: Adjusts gamma in the dark parts of the picture.
LEVEL = RGBM -99..99*0
RANGE = LOW|L.MID|H.MID|*HIGH & ON|*OFF
TEST = *OFF|SAW|10STEP
@P06 - 58 SATURATION :: Sets colour strength, with a separate low key control.
SATURATION = -99..99*0 & ON|*OFF
LOW KEY SAT = -99..99*0
RANGE = LOW|L.MID|H.MID|*HIGH & ON|*OFF
TEST = *OFF|SAW|10STEP
@P07 - 58 KNEE :: Sets the knee: where it starts, how steep it is, and whether it works automatically.
K POINT = RGBM -99..99*0
K SLOPE = RGBM -99..99*0
KNEE = *ON|OFF
KNEE MAX = ON|*OFF
KNEE SAT = -99..99*0 & ON|*OFF
AUTO KNEE = *OFF|AUTO
POINT LIMIT = -99..99*0
SLOPE = -99..99*0
SOFT KNEE = ON|*OFF ; Makes the knee a smooth curve.
RADIUS = 0..99*0 ; Range over which the smooth curve starts.
@P08 - 58 WHITE CLIP :: Sets the level where white is clipped.
W CLIP = -99..99*0 & *ON|OFF
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
@P09 - 58 DETAIL 1 :: Main sharpness settings for the camera's output.
DETAIL = *ON|OFF
LEVEL = -99..99*0
LIMITER [M] = -99..99*0
LIMITER [WHT] = -99..99*0
LIMITER [BLK] = -99..99*0
CRISP = -99..99*0
LEVEL DEPEND = -99..99*0 & *ON|OFF
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
@P10 - 58 DETAIL 2 :: Further sharpness settings: ratio, frequency and knee aperture.
H/V RATIO = -99..99*0
FREQ = -99..99*0
MIX RATIO = -99..99*0
KNEE APT = -99..99*0 & ON|*OFF
DTL H/V MODE = *H/V|V only
INDEPENDENT = ON|*OFF ; Whether this is linked to DETAIL. Shown only when CAM MODE is 4K/HDR MODE.
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
@P11 - 59 HD DETAIL :: Sharpness of the HD picture. Shown only when CAM MODE is 4K/HDR MODE.
DETAIL = *ON|OFF
LEVEL = -99..99*0
LIMITER [M] = -99..99*0
LIMITER [WHT] = -99..99*0
LIMITER [BLK] = -99..99*0
CRISP = -99..99*0
LEVEL DEPEND = -99..99*0 & *ON|OFF
H/V RATIO = -99..99*0
FREQ = -99..99*0
MIX RATIO = -99..99*0
KNEE APT = -99..99*0 & ON|*OFF
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
@P12 - 59 4K DETAIL :: Sharpness of the 4K picture. Shown only when CAM MODE is 4K/HDR MODE.
DETAIL = *ON|OFF
LEVEL = -99..99*0
LIMITER [M] = -99..99*0
LIMITER [WHT] = -99..99*0
LIMITER [BLK] = -99..99*0
CRISP = -99..99*0
LEVEL DEPEND = -99..99*0 & *ON|OFF
H/V RATIO = -99..99*0
FREQ = -99..99*0
MIX RATIO = -99..99*0
KNEE APT = -99..99*0 & ON|*OFF
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
@P13 - 59 SKIN DETAIL :: Controls detail separately in up to three chosen colour ranges, such as skin.
SKIN DTL = ON|*OFF
SKIN GATE = *OFF|1|2|3 ; Turns on the gate for one channel. (MAT) appears when GATE is on in MULTI MATRIX.
NATURAL SKINDTL = *OFF|ON
ZOOM LINK = *OFF|ON
TELE = 0..99*99
WIDE = 0..99*0
CH SW 2/3 = ON|*OFF & ON|*OFF ; Channel 1 is always on. Channels 2 and 3 can be switched.
HUE = ! & ! & ! ; One for each of the three channels.
PHASE = 0..359*0 & 0..359*0 & 0..359*0
WIDTH = 0..90*29 & 0..90*29 & 0..90*29
SAT = -99..99*-89 & -99..99*-89 & -99..99*-89
LEVEL = -99..99*0 & -99..99*0 & -99..99*0
Y LIMIT = 0..99*0 & 0..99*0 & 0..99*0
@P14 - 60 USER MATRIX :: Fine colour correction using six pairs of colour signals, or a ready-made matrix.
R-G = -99..99*0
R-B = -99..99*0
G-R = -99..99*0
G-B = -99..99*0
B-R = -99..99*0
B-G = -99..99*0
MATRIX = ON|*OFF
PRESET = *---|ON|OFF & *---|SMPTE-240M|ITU-709|SMPTE-WIDE|NTSC|EBU|ITU-601|CUSTOM1|CUSTOM2|CUSTOM3|CUSTOM4|CUSTOM5
USER = *---|ON|OFF
MULTI = *---|ON|OFF
ADAPTIVE MATRIX = *OFF|ON
LEVEL = *0|1|2|3|4|5|6|7
@P15 - 60 MULTI MATRIX :: Changes hue and saturation in any of 16 separate colour directions.
PHASE = *0|23|45|68|90|113|135|158|180|203|225|248|270|293|315|338 ; Pick the colour direction first, then set HUE and SAT for it.
HUE = -99..99*0
SAT = -99..99*0
ALL CLEAR = !
GATE = ON|*OFF ; (1), (2) or (3) appears when SKIN GATE is on in SKIN DETAIL.
MATRIX = ON|*OFF
PRESET = *---|ON|OFF & *---|SMPTE-240M|ITU-709|SMPTE-WIDE|NTSC|EBU|ITU-601|CUSTOM1|CUSTOM2|CUSTOM3|CUSTOM4|CUSTOM5
USER = *---|ON|OFF
MULTI = *---|ON|OFF
@P16 - 60 SHUTTER :: Sets the electronic shutter in steps, or the ECS frequency.
SHUTTER = ON|*OFF & *1/100|1/125|1/250|1/500|1/1000|1/2000 ; These steps are for 59.94i. For 50i they are 1/60, 1/125 (factory), 1/250, 1/500, 1/1000 and 1/2000. ON and OFF appear in brackets, and cannot be changed, when no remote panel or CCU is connected.
ECS FREQ = 60.00..4300 Hz/10*60.00 ; Range for 59.94i. For 50i it is 50.00 to 4700 Hz.
@P17 - 61 NOISE SUPPRESSION :: Reduces picture noise by a set amount.
SUPPRESSION = 0..100%*0 & ON|*OFF
@P18 - 61 FLICKER REDUCTION :: Reduces flicker from lamps on the mains.
REDUCTION = ON|*OFF ; Switching this can cause noise, which is not a fault.
POWER LINE FREQUENCY = *50|60
@P19 - 61 HDR OPERATION :: Settings for live HDR. Shown only when CAM MODE is 4K/HDR MODE. Most work only when LIVE HDR is chosen on the CCU.
HDR MODE = ?OFF ; Shows the setting made on the CCU: OFF or LIVE HDR.
SDR GAIN = -15..0 dB/0.1*0 ; Gain applied to the SDR output.
HDR CONTRAST = ?100 to 560% ; HDR contrast that results from SDR GAIN.
HDR BLACK OFFSET = -99.9..99.9/0.1*0
HDR KNEE = *OFF|ON
POINT = -99..99*0
SLOPE = -99..99*0
HDR WHITE CLIP = *OFF|ON
LEVEL = -99..99*0
@P20 - 61 SCENE FILE :: Stores and recalls complete picture looks. Five are on the page. The USB lines move 32 files.
1 = ! ; To recall a file, only choose its number.
2 = !
3 = !
4 = !
5 = !
STORE = ! ; Choose the file number first, then run STORE.
STANDARD = ! ; Loads the standard picture settings.
READ (USB>CAM) = ! ; Loads 32 scene files from a USB drive.
WRITE (CAM>USB) = ! ; Saves the camera's 32 scene files to a USB drive.
FILE ID = ?comment ; Up to 14 characters.
CAM CODE = ?code
DATE = ?date
DISSOLVE = *OFF|ON ; Changes from one scene file to the next smoothly.
SPEED = 0.2..2.8/0.2*0.2 ; Then 3 to 10 in whole steps.`,
MAINTENANCE:`
@M01 - 62 AUTO SETUP :: Runs the automatic black, white and level adjustments.
AUTO BLACK = !
AUTO WHITE = !
AUTO LEVEL = !
AUTO WHITE SHADING = !
AUTO BLACK SHADING = !
TEST = *OFF|SAW|10STEP
@M02 - 62 WHITE SHADING :: Evens out white level across the picture, separately for red, green and blue.
V SAW = RGB -99..99*0
V PARA = RGB -99..99*0
H SAW = RGB -99..99*0
H PARA = RGB -99..99*0
WHITE = RGB -99..99*0
AUTO WHITE SHADING = !
WHITE SHAD MODE = RGB|*RB
@M03 - 62 BLACK SHADING :: Evens out black level across the picture.
V SAW = RGB -99..99*0
V PARA = RGB -99..99*0
H SAW = RGB -99..99*0
H PARA = RGB -99..99*0
BLK SET = RGB -99..99*0
BLACK = RGBM -99..99*0
MASTER GAIN = -6 dB|-3 dB|*0 dB|3 dB|6 dB|9 dB|12 dB
AUTO BLACK SHADING = !
2D BLACK SHADING = *ON|OFF
@M04 - 62 OHB MATRIX :: Adjusts hue and saturation of the optical block's own matrix in 16 colour directions.
PHASE = *0|23|45|68|90|113|135|158|180|203|225|248|270|293|315|338 ; Pick the colour direction first, then set HUE and SAT for it.
HUE = -99..99*0
SAT = -99..99*0
ALL CLEAR = ! ; Clears HUE and SAT for every direction.
OHB MATRIX = ON|*OFF
MATRIX = ON|*OFF
@M05 - 63 AUTO IRIS :: Sets how the automatic iris measures the picture and how bright it aims.
AUTO IRIS = ON|*OFF ; Can be changed only when a remote panel or CCU is connected.
WINDOW = *1|2|3|4|5|6 ; Six shapes for the area where light is measured. The manual shows them as drawings.
OVERRIDE = -99..99*0 ; Temporary change of up to two stops either way. Resets when the power goes off.
IRIS LEVEL = -99..99*0 ; Up to four steps either way.
APL RATIO = -99..99*65
IRIS GAIN = -99..99*0
IRIS CLOSE = ON|*OFF
@M06 - 63 LENS1 :: Iris display, optical axis compensation, and correction for light lost at long zoom.
F NO. DISP = *CONTROL|RETURN ; CONTROL shows the value the camera sends, RETURN the value the lens reports.
AF DISPLAY = ON|*OFF
ALAC = *AUTO|OFF ; The status shows ACTIVE while compensating, WAIT while the lens starts up, and STOP if the lens does not support it.
OPAC = ON|*OFF ; Optical axis compensation.
H SHIFT = -5..5*0 ; Movement sideways.
V SHIFT = -3..3*0 ; Movement up or down.
F DROP COMP = *OFF|ON ; Compensates for F drop. Needs a serial lens.
MAX GAIN = 0.0..24 dB/0.1*0 ; Largest compensation.
DROP POINT = 0..99*50 ; Where compensation starts.
ROUNDNESS = 0.0..12 dB/0.1*0 ; Shape of the compensation curve.
STORE LENS FILE = ! ; Saves these settings to a lens file.
@M07 - 64 LENS2 :: Lets a remote panel control zoom and focus.
REMOTE CONTROL = *OFF|ON ; Allows lens control from an MSU or RCP.
CONTROL MODE = *ZOOM&FOCUS|FOCUS|FOLLOW FOCUS ; ZOOM&FOCUS: both from the panel. FOCUS: focus from the panel, zoom from the lens demand. FOLLOW FOCUS: both from the demand, with fine focus offset from the panel.
OFFSET ADJUST SENS = 1|2|*3|4|5
OFFSET CANCEL GAIN = 1|2|*3|4|5
@M08 - 64 MIC GAIN :: Sets microphone gain. Works only in standalone use.
MIC1 = 20 dB|30 dB|40 dB|50 dB|*60 dB
MIC2 = 20 dB|30 dB|40 dB|50 dB|*60 dB
@M09 - 64 CALL/TALLY :: Decides what lights the tally, sets the camera number, and protects you from changes while on air.
CCU CALL = OFF|*ON ; Whether the tally lights for a call signal.
CAM CALL = *OFF|ON
UP TALLY = 0..100*50 ; UP TALLY BRIGHTNESS: brightness of the tally.
UP TALLY NUMBER = 0..100*50 ; UP TALLY BRIGHTNESS: brightness of the number.
NUMBER DISPLAY = *AUTO|OFF|ON
CAMERA NUMBER = 0..96~---*0 ; The factory setting is ---, meaning no number.
CCU LINK = *OFF|ON ; When on, the camera takes the number of the CCU.
GUARD EXTENDER = *OFF|ON ; TALLY GUARD: prevents extender changes while the tally is lit.
GUARD FILTER DISC = *OFF|ON ; TALLY GUARD: prevents filter changes while the tally is lit.
@M10 U12 64 OUTPUT FORMAT :: Shows and sets the video format.
CURRENT = ?1080: 59.94i ; Shows the format in use. The HDC2500 has 1080 at 24PsF, 59.94i, 29.97PsF, 23.98PsF, 59.94P, 50i, 25PsF, 50P, 59.94i (2x) and 50i (2x), and 720 at 59.94P, 50P, 59.94P (2x) and 50P (2x). The other models have 1080 59.94i and 50i, and 720 59.94P and 50P.
@M11 U13 65 TEST OUT :: Sets what the TEST OUT connector carries.
OUTPUT = SD-SYNC|HD-SYNC|VF|*VBS
CHARACTER = ON|*OFF ; Adds the viewfinder text to the output. For VBS.
GAIN = -99..99*0
CHROMA = -99..99*0
DOWN CONVERTER SELECT = *MAIN|RET|VF ; Camera picture, return video or viewfinder picture. For VBS. Shared with SDI OUT.
ASPECT = *SQ|EC
V-PHASE = -999..999*0 ; For the two sync outputs.
H-PHASE = -999..999*0 ; For the two sync outputs.
@M12 U14 65 SDI OUT :: Sets what the SDI connectors carry.
SDI-1 OUT = OFF|*MAIN/LINK-A|3G-SDI|HD PROMPTER ; HDC2500, HDC2400 and HDC2570 only. Shows (HD PROMPTER) in the 4K/HDR format.
SDI-2 OUT/IN = OFF|*MAIN/LINK-B|HD TRUNK/RET IN ; HDC2500 and HDC2400 only. Shows (OFF) in the 4K/HDR format.
FRAME SYNCHRO = ON|*OFF ; Shown when SDI-2 OUT/IN is at HD TRUNK.
SDI-MONI OUT = MAIN|*VF|LINK-B|RET|SD-SDI|OFF ; Camera picture, viewfinder picture, link B, return video or SD. LINK-B is on the HDC2500 only.
CHARACTER = ON|*OFF
EMB AUDIO = *OFF|MIC|PGM
DOWN CONVERTER SELECT = *MAIN|RET|VF ; Picture used for SD-SDI. Shared with TEST OUT.
ASPECT = *SQ|EC
COAX MODE = ON|*OFF ; HDC2500 and HDC2400 only, and not shown with a CCU connected. Allows a coaxial connection.
@M13 - 65 TRUNK :: Settings for the trunk data line. HDC2500 and HDC2400 only.
TRUNK = *ON|OFF
INTERFACE = *232c|422A
AUX REMOTE = ?status
NETWORK TRUNK LINK = ?status
@M14 - 65 GENLOCK :: Shows and adjusts external sync.
REFERENCE = ?status ; Whether the camera is locked to a reference.
GENLOCK = *ENABLE|DISABLE ; Shown only when no CCU is connected.
STATUS = ?status
FORMAT = ?format
PHASE V = -1024..1023*0
PHASE H = -1700..1700*0
@M15 - 65 DATE :: Sets the clock and the way the date is written.
DATE/TIME = ?date and time ; Years 2000 to 2099.
DATE FORMAT = 1 Y/Mn/D|2 Mn/D|3 D/M/Y|4 D/M|*5 M/D/Y|6 M/D
@M16 - 65 BATTERY ALARM :: Sets the two voltages that trigger a battery warning.
BEFORE END = 11.5..17.0 V/0.1*11.5
END = 11.0..11.5 V/0.1*11.0
@M17 - 66 OTHERS :: Fan, colour bars and a few general switches.
FAN MODE = OFF|*AUTO1|AUTO2|MIN|MAX ; AUTO1 turns at normal speed, AUTO2 more slowly.
CAM BARS = ON|*OFF
WHITE SETUP MODE = AWB|*A.LVL
FILTER WHT MEM = ON|*OFF ; Keeps a separate white balance memory for each CC filter position. HDC2500.
STANDALONE SW DISABLE = *OFF|ON ; When on, switches such as WHITE BAL do nothing even without a CCU or panel.
@M18 - 66 OPTION KEY :: Installs optional software from a USB drive.
READ (USB>CAM) = ! ; Reads the install key.
EFFECTIVE FUNCTION = ?option ; USER GAMMA, 4:4:4 FORMAT, PsF FORMAT, 1080P FORMAT or 2x FORMAT. The HDC2570, HDC2550 and HDC2400 show only what is installed.
@M19 - 66 CAM MODE :: Switches the camera between its normal mode and the 4K/HDR mode.
CURRENT = ?NORMAL ; Shows the mode in use: NORMAL or 4K/HDR MODE (DOWNCONV INVALID).
CHANGE = 4K/HDR MODE (DOWNCONV INVALID)|NORMAL ; In 4K/HDR MODE the down converter does not work: SD-SDI and VBS then carry only the text.`,
FILE:`
@F01 - 66 OPERATOR FILE :: Saves and loads the operator's own settings, including the customised USER menu.
READ (USB>CAM) = ! ; Reads the operator file from the USB drive.
WRITE (CAM>USB) = ! ; Writes the current operator settings to the USB drive.
PRESET = ! ; Returns the operator settings to the preset stored in the camera.
STORE PRESET FILE = ! ; Makes the current operator settings the new preset.
FILE ID = ?comment ; Up to 14 characters.
CAM CODE = ?code
DATE = ?date
@F02 - 67 SCENE FILE :: The same scene file functions as PAINT page P20.
1 = ! ; To recall a file, only choose its number.
2 = !
3 = !
4 = !
5 = !
STORE = ! ; Choose the file number first, then run STORE.
STANDARD = ! ; Loads the standard picture settings.
READ (USB>CAM) = ! ; Loads 32 scene files from a USB drive.
WRITE (CAM>USB) = ! ; Saves the camera's 32 scene files to a USB drive.
FILE ID = ?comment ; Up to 14 characters.
CAM CODE = ?code
DATE = ?date
DISSOLVE = *OFF|ON ; Changes from one scene file to the next smoothly.
SPEED = 0.2..2.8/0.2*0.2 ; Then 3 to 10 in whole steps.
@F03 - 67 REFERENCE :: Stores the reference file, which holds the camera's standard values.
STORE FILE = ! ; Saves the current settings as the reference.
STANDARD = ! ; Loads the standard values from the reference file.
ALL PRESET = ! ; Brings back the factory reference file.
READ (USB>CAM) = ! ; Loads a reference file from a USB drive.
WRITE (CAM>USB) = ! ; Saves the reference file to a USB drive.
FILE ID = ?comment ; Up to 14 characters.
CAM CODE = ?code
DATE = ?date
@F04 - 67 USER GAMMA :: Loads your own gamma tables, made with CvpFileEditor.
READ (USB>CAM) = ! ; Reads the user gamma file from a USB drive.
PRESET = ! ; Sets the user gamma back to the preset in the camera.
FILE ID = ?comment ; Up to 14 characters.
CAM CODE = ?code
DATE = ?date
@F05 - 67 LENS FILE :: Stores settings for each lens, including where the centre marker sits.
STORE FILE = ! ; Does not include the centre marker.
No. = 1..17*1 ; 1 to 16 are for non-serial lenses, 17 for a serial lens.
NAME = ?name ; Can be changed only for a non-serial lens.
F NO = 1.0..3.4/0.1*1.7 ; Can be changed only for a non-serial lens.
CENTER MARKER H POS = -20..20*0 ; Higher moves the marker right.
CENTER MARKER V POS = -20..20*0 ; Higher moves the marker down.
CENTER MARKER STORE = !
@F06 - 68 OHB FILE :: Stores offset values that belong to the image sensor block.
STORE FILE = ! ; Does not need repeating, even if the CCD is taken off and refitted.
@F07 - 68 MATRIX FILE :: Stores five colour matrix presets.
1 = ! ; Choose the file number first, then run STORE FILE.
2 = !
3 = !
4 = !
5 = !
STORE FILE = ! ; Choose the file number first.
CLEAR ALL = ! ; Clears all five.
READ (USB>CAM) = ! ; Loads five presets from a USB drive.
WRITE (CAM>USB) = ! ; Saves five presets to a USB drive.
FILE ID = ?comment ; Up to 14 characters.
CAM CODE = ?code
DATE = ?date
@F08 - 68 BOX CURSOR FILE :: The same as OPERATION page 11.
1: = ?name
2: = ?name
3: = ?name
4: = ?name
5: = ?name
STORE = ! ; Stores the file name in the camera.
READ (USB>CAM) = ! ; Copies the box cursor file from a USB drive to the camera.
WRITE (CAM>USB) = ! ; Copies the box cursor file from the camera to a USB drive.
@F09 - 68 FILE CLEAR :: Clears stored settings and shading data.
PRESET OPERATOR = !
REFERENCE (ALL) = !
10 SEC CLEAR = ON|*OFF ; When on, holding the knob on an item for another 10 seconds also sets the reference file for it back to the factory value.
OHB WHITE SHADE (ALL) = !
OHB BLACK SHADE = !
OHB ND OFFSET = !
OHB MATRIX = !`,
DIAGNOSIS:`
@D01 - 69 OPTICAL LEVEL :: Shows the light level on the fibre in both directions. HDC2500 and HDC2400 with a CCU.
CCU>CAM = ?GREEN ; Can read GREEN, YELLOW, RED, NG or NO SIGNAL.
CAM>CCU = ?GREEN ; Can read GREEN, YELLOW, RED, NG or NO SIGNAL.
CABLE LENGTH = ?x.x km ; Length of the camera cable.
@D02 - 69 BOARD STATUS :: Shows whether each circuit board is working, and the total running time.
OHB = ?OK ; Reads OK or NG.
DPR = ?OK
SY = ?OK
PS = ?OK
SDI = ?OK ; HDC2500 and HDC2400 only.
CD = ?OK ; HDC2570 only.
TR = ?OK ; HDC2550 only.
HOURS METER = ?xxxx H ; Total working time.
@D03 U15 69 ROM VERSION :: Lists the software versions in the camera.
CAMERA APP = ?Vx.xx
OS = ?Vx.xx
PANEL = ?Vx.xx ; Only with an HDLA large lens adaptor.
HKCT = ?Vx.xx ; Only with an HKC-T1500.
TG = ?Vx.xx
SY = ?Vx.xx
DPR1 = ?Vx.xx
DPR2 = ?Vx.xx
DPR3 = ?Vx.xx
SDI = ?Vx.xx ; HDC2500 and HDC2400 only.
CD = ?Vx.xx ; HDC2570 only.
TR = ?Vx.xx ; HDC2550 only.
@D04 - 69 SERIAL NO. :: Shows the model, serial number and any installed options.
MODEL = ?HDCxxxx
NO. = ?xxxxxxx
EFFECTIVE FUNCTION = ?option ; Shown only if an option is installed.
@D05 - 69 POWER SUPPLY STATUS :: Shows how well power reaches the camera. Use it only as a guide, because it has a margin of error.
CAM INPUT VOLTAGE = ?100% ; Voltage at the camera compared with what the CCU sends. Can read 100% OVER.
CAM CONSUMPTION = ?xx.x A ; Current the camera uses.
CABLE LENGTH = ?x.x km ; Measured by the CCU.`};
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

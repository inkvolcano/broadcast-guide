/* Sony HDC-P43 menus. Source: Operation Manual, 1st edition (revised 1), 4-691-430-12(1), pages 27 to 44.
   @page USERno manualpage TITLE :: what the page is for
   ITEM = field & field ; note      field: a|*b|c (star = factory value), 0..100%*25 (range, unit, factory value), RGB range, ! (push to run), ?text (display only) */
const MENU_SRC={
OPERATION:`
@01 U04 27 VF DISPLAY :: Chooses which status texts appear on the monitor when the switch is at DISPLAY.
EX = *ON|OFF|3S ; Shows EX while a lens extender is in use.
ZOOM = ON|*OFF|3S ; Zoom position from 0 (wide) to 99 (telephoto).
DISP = *LEFT|RIGHT
FOCUS = ON|*OFF|3S ; Focus position. Works only with a serial lens.
ND = *ON|OFF|3S ; Number of the ND filter in use.
CC = *ON|OFF|3S ; Letter of the colour filter in use.
5600K = *ON|OFF|3S ; Shows 5600K while that mode is on.
IRIS = *ON|OFF|3S ; F value of the lens.
GAIN = *ON|OFF|3S ; Video gain in dB.
SHUTTER = *ON|OFF|3S ; Shutter or ECS status.
BATT = ON|*OFF|3S ; Input voltage.
RETURN = *ON|OFF|3S
MESSAGE = *ALL|WRN|AT|OFF ; ALL shows every message, WRN warnings and above, AT auto setup information and above.
FOLLOW F = ON|*OFF|3S ; Shows when a follow focus offset is added.
FOCUS NAME = OFF|1S|3S|5S|*ON ; Shows the focus marker name, and for how long.
FOCUS FORM = *NORMAL|ABS(AUTO)|ABS(m)|ABS(ft) ; How the focus position is written. NORMAL is a number from 0 to 255, ABS(AUTO) uses the unit set on the lens, the others are metres and feet.
@02 U05 27 VF MARKER :: Framing aids on the monitor: centre mark, safety zone and aspect ratio markers.
MARKER = *ON|OFF & *WHITE|BLACK|DOT ; Turns the markers on or off.
LEVEL = 0..100%*40
CENTER = ON|*OFF & *1|2|3|4 ; 1 is a full cross, 2 a full cross with a hole, 3 the centre only, 4 the centre with a hole.
SAFETY ZONE = ON|*OFF & 80.0%|*90.0%|92.5%|95.0%
EFFECT = ON|*OFF ; Shows OFF(ASSIST IND) or OFF(AF DISP) while the focus assist indicator or the AF display is on. They cannot be shown together.
ASPECT = ON|*OFF & 16:9|15:9|14:9|13:9|*4:3
MASK = ON|*OFF & 0..15*12 ; Darkens the picture outside the aspect area.
SAFETY = ON|*OFF & 80.0%|*90.0%|92.5%|95.0% ; Safety marker for aspect mode. Shows OFF(AREA) while the focus assist area marker is on.
@03 U02 28 VF DETAIL :: Sharpens edges on the monitor only, so you can see when focus is right.
VF DETAIL = *ON|OFF & 0..100%*25 ; Adds a detail signal to sharp edges. Focus is best where it is strongest.
CRISP = -99..99*0 ; Removes the finest parts of the detail signal.
FREQUENCY = *9M|14M|18M ; Changes which band of edges is sharpened.
FLICKER = ON|*OFF ; Makes the detail signal flicker so it is easier to spot.
AREA = *100%|70%|60%|50%|40%|30%|20%|10% ; Limits where in the picture the detail signal appears.
ZOOM LINK = *ON|OFF & 0..100%/5*50 ; Detail level at full wide, in steps of 5%. The level then follows the zoom position.
COLOR DETAIL = ON|*OFF & *BLUE|RED|YELLOW ; Shows the detail signal in a colour.
PEAK COLOR = ON|*OFF ; Changes the colour where the detail signal is strongest.
CHROMA LEVEL = 100%|50%|*25%|0% ; Reduces colour on this monitor picture only.
RETURN DISABLE = ON|*OFF ; Chooses whether this detail signal is off while return video is shown.
@04 - 28 FOCUS POSITION METER1 :: A scale on the monitor that shows the current focus position and your stored focus marks. Works only with a serial lens.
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
@05 - 29 FOCUS POSITION METER2 :: Stores up to three focus marks and sets what you see when focus lands on one.
SENSE = 1|*2|3|4|5 ; Higher is more sensitive when deciding that focus is on the mark.
NAME DISP = OFF|1S|3S|5S|*ON ; Shows the mark's name, and for how long.
FRAME DISP = OFF|1S|3S|5S|*ON ; Shows a coloured frame, and for how long.
FRAME WIDTH = 1|*2|3|4|5
MKR1 REG = ! ; Stores the current focus position as mark 1. Marks 2 and 3 work the same way.
MKR1 DISP = *OFF|ON ; Shows or hides the mark.
MKR1 COLOR = *RED|GREEN|BLUE|YELLOW|ORANGE|PURPLE|GRAY|BLACK|WHITE ; Also sets the colour of the frame.
MKR1 NAME = ?MARKER 1 ; Up to 8 characters.
MKR1 POS = 0..999*0 ; Moves the mark by hand.
@06 U03 29 FOCUS ASSIST :: A level indicator that shows how sharp a chosen area is.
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
@07 U07 29 ZEBRA :: Stripes over parts of the monitor picture that reach a set video level.
ZEBRA = ON|*OFF & *1|2|1&2
ZEBRA1 LEVEL = 50..109%*70
ZEBRA1 WIDTH = 0..30%*10
ZEBRA2 = 50..109%*100
@08 U06 30 CURSOR :: A box or cross you can place anywhere on the monitor picture.
CURSOR = ON|*OFF
LEVEL = *WHITE|BLACK|DOT & 0..100%*40
BOX/CROSS = *BOX|CROSS
H POSITION = 0..99*50
V POSITION = 0..99*50
WIDTH = 0..99*50
HEIGHT = 0..99*50
BOX MEMORY = *OFF|ON & *OFF|ON & *OFF|ON ; Three boxes can be remembered.
H POSI = 0..99*50 & 0..99*50 & 0..99*50
V POSI = 0..99*50 & 0..99*50 & 0..99*50
WIDTH (BOX) = 0..99*50 & 0..99*50 & 0..99*50
HEIGHT (BOX) = 0..99*50 & 0..99*50 & 0..99*50
@09 - 30 BOX CURSOR FILE :: Names, stores, loads and saves up to five box cursor files.
BOX 1 = ?name ; Choose a file and enter its name. The pointer goes left of the number to select it, and right of the number to type the name.
BOX 2 = ?name
BOX 3 = ?name
BOX 4 = ?name
BOX 5 = ?name
STORE = ! ; Stores a box cursor file name in the camera.
READ (USB>CAM) = ! ; Loads the box cursor file from a USB drive.
WRITE (CAM>USB) = ! ; Saves the box cursor file to a USB drive.
@10 - 30 SPIRIT LEVEL :: An on-screen level that shows whether the camera is tilted.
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
@11 U01 31 VF OUT :: Chooses the monitor picture on the VF output: colour or a single signal, or picture in picture.
VF OUT = *COLOR|Y|R|G|B
CHARACTER LEVEL = 1|2|3|*4|5
PinP = *OFF|RETURN|HD PROMPTER ; Picture in picture with return video or the HD prompter. Not available in standalone use.
POSITION = *1|2|3|4
SIZE = 1/2.5|*1/3|1/4
MODE = *---|1|2|3|4 ; Which picture is large and which is small. RETURN has four modes, HD PROMPTER has two.
@12 U08 32 SWITCH ASSIGN :: Sets what the VTR and RET buttons on the lens do, and what the two switch pins of EXT I/O do.
LENS VTR S/S = OFF|RETURN1 SW|*RETURN2 SW|RETURN3 SW|VF DETAIL|SPIRIT LEVEL INDICATOR|FOCUS ASSIST INDICATOR|PinP|VTR S/S|TALLY R|TALLY G|CALL ; Function of the VTR button on the lens.
LENS RET = OFF|*RETURN1 SW|RETURN2 SW|RETURN3 SW|VF DETAIL|SPIRIT LEVEL INDICATOR|FOCUS ASSIST INDICATOR|PinP|VTR S/S|TALLY R|TALLY G|CALL ; Function of the RET button on the lens.
D-SUB ASSIGN1 = OFF|RETURN1 SW|*RETURN2 SW|RETURN3 SW|VF DETAIL|SPIRIT LEVEL INDICATOR|FOCUS ASSIST INDICATOR|PinP|VTR S/S|TALLY R|TALLY G|CALL ; Works when pin 6 of EXT I/O touches ground. The tally functions work only in standalone or extension use.
D-SUB ASSIGN2 = OFF|RETURN1 SW|RETURN2 SW|*RETURN3 SW|VF DETAIL|SPIRIT LEVEL INDICATOR|FOCUS ASSIST INDICATOR|PinP|VTR S/S|TALLY R|TALLY G|CALL ; Works when pin 13 of EXT I/O touches ground. The tally functions work only in standalone or extension use.
@13 - 32 OPERATOR FILE :: Moves your operator settings to and from a USB drive.
READ (USB>CAM) = ! ; Reads the operator file from the USB drive.
WRITE (CAM>USB) = ! ; Writes the current operator settings to the USB drive.
PRESET = ! ; Returns the operator settings to the preset stored in the camera.
FILE ID = ?comment ; Up to 14 characters.
CAM CODE = ?code
DATE = ?date`,
PAINT:`
@P01 - 32 SW STATUS :: One page to switch the main picture corrections on or off.
FLARE = *ON|OFF
GAMMA = *ON|OFF
BLK GAM = ON|*OFF
KNEE = *ON|OFF
WHT CLIP = *ON|OFF
DETAIL = *ON|OFF
LVL DEP = *ON|OFF
SKIN DTL = ON|*OFF
MATRIX = ON|*OFF
@P02 - 33 VIDEO LEVEL :: Sets white, black, flare and gamma for red, green and blue separately, with a master value where there is one.
WHITE = RGB -99..99*0 ; White has no master value.
BLACK = RGBM -99..99*0
FLARE = RGBM -99..99*0
GAMMA = RGBM -99..99*0
V MOD = RGBM -99..99*0
FLARE SW = *ON|OFF
V MOD SW = *ON|OFF
TEST = *OFF|SAW|10STEP
@P03 - 33 COLOR TEMP :: Sets white balance by colour temperature or by hand, and turns on automatic tracking.
WHITE = RGB -99..99*0
AUTO WHITE BALANCE = !
COLOR TEMP = 0..65535K/100*3200
BALANCE = -99..99*0
ATW = ON|*OFF
SPEED = 1|*2|3|4|5
MASTER = -3.0..12.0 dB/0.1*0
@P04 - 33 GAMMA :: Sets the gamma curve: level, coarse value and which table is used.
LEVEL = RGBM -99..99*0
COARSE = 0.35..0.90/0.05*0.45
TABLE = *STANDARD|HYPER|USER & 1|2|3|4|*5|6|7 ; STANDARD: 1 like a camcorder, 2 gain x4.5, 3 gain x3.5, 4 like SMPTE-240M, 5 like ITU-R709, 6 gain x5.0, 7 x5.0-709. HYPER has 1 to 4 (factory 4): 325% or 460% down to 100%, then the same down to 109%. USER has 1 to 5.
GAMMA = *ON|OFF
TEST = *OFF|SAW|10STEP
@P05 - 33 BLACK GAMMA :: Adjusts gamma in the dark parts of the picture.
LEVEL = RGBM -99..99*0
RANGE = LOW|L.MID|H.MID|*HIGH & ON|*OFF
TEST = *OFF|SAW|10STEP
@P06 - 33 SATURATION :: Sets colour strength, with a separate low key control.
SATURATION = -99..99*0 & ON|*OFF
LOW KEY SAT = -99..99*0
RANGE = LOW|L.MID|H.MID|*HIGH & ON|*OFF
TEST = *OFF|SAW|10STEP
@P07 - 34 KNEE :: Sets the knee: where it starts, how steep it is, and whether it works automatically.
K POINT = RGBM -99..99*0
K SLOPE = RGBM -99..99*0
KNEE = *ON|OFF
KNEE MAX = ON|*OFF
KNEE SAT = -99..99*0 & ON|*OFF
AUTO KNEE = *OFF|AUTO
POINT LIMIT = -99..99*0
SLOPE = -99..99*0
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
@P08 - 34 WHITE CLIP :: Sets the level where white is clipped.
W CLIP = -99..99*0 & *ON|OFF
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
@P09 - 34 DETAIL 1 :: Main sharpness settings for the camera's output.
DETAIL = *ON|OFF
LEVEL = -99..99*0
LIMITER [M] = -99..99*0
LIMITER [WHT] = -99..99*0
LIMITER [BLK] = -99..99*0
CRISP = -99..99*0
LEVEL DEPEND = -99..99*0 & *ON|OFF
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
@P10 - 34 DETAIL 2 :: Further sharpness settings: ratio, frequency and knee aperture.
H/V RATIO = -99..99*0
FREQ = -99..99*0
MIX RATIO = -99..99*0
KNEE APT = -99..99*0 & ON|*OFF
DTL H/V MODE = *H/V|V only
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
@P11 - 34 HD DETAIL :: Sharpness of the HD picture.
DETAIL = *ON|OFF
LEVEL = -99..99*0
LIMITER [M] = -99..99*0
LIMITER [WHT] = -99..99*0
LIMITER [BLK] = -99..99*0
CRISP = -99..99*0
LEVEL DEPEND = -99..99*0 & *ON|OFF
H/V RATIO = -99..99*0
FREQ = -99..99*0
INDEPENDENT = ON|*OFF ; Whether this page is linked to the DETAIL pages.
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
@P12 - 35 4K DETAIL :: Sharpness of the 4K picture.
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
@P13 - 35 SKIN DETAIL :: Controls detail separately in up to three chosen colour ranges, such as skin.
SKIN DTL = ON|*OFF
SKIN GATE = *OFF|1|2|3 ; Turns on the gate for one channel. (MAT) appears when GATE is on in MULTI MATRIX.
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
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
@P14 - 35 USER MATRIX :: Fine colour correction using six pairs of colour signals, or a ready-made matrix.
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
@P15 - 36 MULTI MATRIX :: Changes hue and saturation in any of 16 separate colour directions.
PHASE = *0|23|45|68|90|113|135|158|180|203|225|248|270|293|315|338 ; Pick the colour direction first, then set HUE and SAT for it.
HUE = -99..99*0
SAT = -99..99*0
ALL CLEAR = !
GATE = ON|*OFF ; (SKN) appears when SKIN GATE is on in SKIN DETAIL.
MATRIX = ON|*OFF
PRESET = *---|ON|OFF & *---|SMPTE-240M|ITU-709|SMPTE-WIDE|NTSC|EBU|ITU-601|CUSTOM1|CUSTOM2|CUSTOM3|CUSTOM4|CUSTOM5
USER = *---|ON|OFF
MULTI = *---|ON|OFF
@P16 - 36 SHUTTER :: Sets the electronic shutter in steps, or the ECS frequency.
SHUTTER = ON|*OFF & *1/100|1/125|1/250|1/500|1/1000|1/2000|ECS ; These steps are for 59.94P. For 50P they start at 1/60, 1/125 (factory). 29.97P has 1/40, 1/60, 1/100, 1/120 and up, 25P 1/33, 1/50, 1/100 and up, 24P and 23.98P 1/32, 1/48, 1/96, 1/100 and up. ON and OFF appear in brackets, and cannot be changed, when no remote panel or CCU is connected.
ECS FREQ = 59.96..4600 Hz/10*59.96 ; Range for 59.94P. 50P: 50.03 to 4600 Hz. 29.97P: 30 to 2700 Hz. 25P: 25 to 2300 Hz. 24P and 23.98P: 24 to 2200 Hz.
@P17 - 36 NOISE SUPPRESSION :: Reduces picture noise by a set amount.
SUPPRESSION = 0..100%*0 & ON|*OFF
@P18 - 37 FLICKER REDUCTION :: Reduces flicker from lamps on the mains.
REDUCTION = ON|*OFF ; Switching this can cause noise, which is not a fault.
POWER LINE FREQUENCY = *50|60
MODE = *STANDARD|ACM ; For HD formats. STANDARD corrects the flicker without adding pictures together. ACM corrects it by adding pictures together.
LIGHT TYPE = *1|2|3 ; Type of lighting. Works only with STANDARD.
GAIN = -99..99*0 ; Strength of the correction. Works only with STANDARD.
OFFSET = 0..99*0 ; Brightness where the correction starts. Works only with STANDARD.
LIMITER = ON|*OFF ; Stops the correction from going too far. Works only with STANDARD.
ACM TYPE = *1|2|3|4 ; Which pictures are added together. A higher number adds more. Works only with ACM.
@P19 - 37 HDR OPERATION :: Settings for high dynamic range. Most work only while the processor unit is set to LIVE HDR.
HDR MODE = ?OFF ; Shows the setting of the BPU: OFF, LIVE HDR or CINEMA.
SDR GAIN = -15.0..0.0 dB/0.1*0 ; Gain for the SDR output. Only with LIVE HDR.
HDR CONTRAST = ?100 to 560 % ; Contrast of the HDR output that follows from SDR GAIN. Only with LIVE HDR.
BLACK HDR OFFSET = -99.9..99.9/0.1*0 ; Black offset of the HDR output. Only with LIVE HDR.
HDR KNEE = *OFF|ON ; Knee for HDR. Only with LIVE HDR.
POINT = -99..99*0
SLOPE = -99..99*0
HDR WHITE CLIP = *OFF|ON
LEVEL = -99..99*0
@P20 - 37 OPTICAL FILTER :: Changes the two filter wheels inside the camera. There are no filter knobs on the outside.
ND = *1|2|3|4|5 ; 1 is clear, 2 is 1/4, 3 is 1/8, 4 is 1/16 and 5 is 1/64 ND.
CC = A|*B|C|D ; A is a cross filter, B 3200K, C 4300K and D 6300K.
@P21 - 38 SCENE FILE :: Stores and recalls five complete picture looks.
1 = ! ; To recall a file, only choose its number.
2 = !
3 = !
4 = !
5 = !
STORE = ! ; Run STORE first, then choose the file number.
STANDARD = ! ; Loads the standard picture settings.
READ (USB>CAM) = ! ; Loads five scene files from a USB drive.
WRITE (CAM>USB) = ! ; Saves the camera's five scene files to a USB drive.
FILE ID = ?comment ; Up to 14 characters.
CAM CODE = ?code
DATE = ?date
DISSOLVE = *OFF|ON ; Changes from one scene file to the next smoothly.
SPEED = 0.2..2.8/0.2*0.2 ; Then 3 to 10 in whole steps.`,
MAINTENANCE:`
@M01 - 38 AUTO SETUP :: Runs the automatic black, white and level adjustments.
AUTO BLACK = !
AUTO WHITE = !
AUTO LEVEL = !
AUTO WHITE SHADING = !
TEST = *OFF|SAW|10STEP
@M02 - 38 WHITE SHADING :: Evens out white level across the picture, separately for red, green and blue.
V SAW = RGB -99..99*0
V PARA = RGB -99..99*0
H SAW = RGB -99..99*0
H PARA = RGB -99..99*0
WHITE = RGB -99..99*0
AUTO WHITE SHADING = !
WHITE SHAD MODE = RGB|*RB
@M03 - 38 BLACK SHADING :: Evens out black level across the picture.
V SAW = RGB -99..99*0
V PARA = RGB -99..99*0
H SAW = RGB -99..99*0
H PARA = RGB -99..99*0
BLK SET = RGB -99..99*0
BLACK = RGBM -99..99*0
MASTER GAIN = -6 dB|-3 dB|*0 dB|3 dB|6 dB|9 dB|12 dB
@M04 - 38 OHB MATRIX :: Turns the matrix of the optical block on or off.
OHB MATRIX = *ON|OFF
MATRIX = ON|*OFF
@M05 - 39 AUTO IRIS :: Sets how the automatic iris measures the picture and how bright it aims.
AUTO IRIS = ON|*OFF ; Can be changed only when a remote panel or CCU is connected.
WINDOW = *1|2|3|4|5|6 ; Six shapes for the area where light is measured. The manual shows them as drawings.
OVERRIDE = -99..99*0 ; Temporary change of up to two stops either way. It goes back to --- (off) when the power goes off.
IRIS LEVEL = -99..99*0 ; Up to four steps either way.
APL RATIO = -99..99*65
IRIS GAIN = -99..99*0
IRIS CLOSE = ON|*OFF
@M06 - 39 LENS1 :: Iris display, automatic lens compensation, and correction for the light loss at full zoom.
F NO. DISP = *CONTROL|RETURN ; CONTROL shows the value the camera sends, RETURN the value the lens reports.
AF DISPLAY = ON|*OFF
ALAC = *AUTO|OFF ; The status shows ACTIVE while compensating, WAIT while the lens starts up, and STOP if the lens does not support it.
F DROP COMP = *OFF|ON ; Makes up for the loss of light at long zoom. Shows (OFF) when no serial lens is fitted.
MAX GAIN = 0.0..24.0 dB/0.1*0 ; Most gain the correction may add.
DROP POINT = 0..99*50 ; Where the correction starts.
ROUNDNESS = 0.0..12.0 dB/0.1*0 ; Shape of the correction curve.
STORE LENS FILE = ! ; Saves these settings in a lens file.
@M07 - 40 LENS2 :: Lets a remote panel move the zoom and focus of the lens.
REMOTE CONTROL = ON|*OFF ; Same as the Active button on the Zoom/Focus Control screen of the MSU or RCP. Shows (OFF) when the lens does not support it.
CONTROL MODE = *ZOOM+FOCUS|FOCUS|FOLLOW FOCUS ; ZOOM+FOCUS stands for ZOOM & FOCUS. It gives both to the panel and the lens demand does not work. FOCUS leaves zoom on the lens demand. FOLLOW FOCUS leaves both on the lens demand, and the panel adds a small focus offset. If the offset is not 0, set REMOTE CONTROL to ON before you change the mode.
FOLLOW FOCUS OFFSET ADJUST SENS = 1|2|*3|4|5 ; How strongly the offset from the MSU is added.
OFFSET CANCEL GAIN = 1|2|*3|4|5 ; How strongly the lens demand cancels the offset.
@M08 - 40 MIC GAIN :: Microphone settings for standalone use. The microphone connects to EXT I/O.
MIC = 20 dB|30 dB|40 dB|50 dB|*60 dB
+48V = ON|*OFF ; Power for a microphone that needs 48 V.
MUTE = ON|*OFF
@M09 - 40 CALL/TALLY :: Decides which tally lamps work and how bright they are.
CCU CALL = OFF|*ON ; Whether the tally lights for a call signal.
CAM CALL = *OFF|ON
FRONT TALLY = OFF|*ON
BRIGHTNESS = 0..100*50
REAR TALLY = OFF|*ON
@M10 U09 40 SYSTEM FORMAT :: Shows the video format, and changes it in standalone use.
CURRENT = ?1080/59.94P ; With a BPU it can show 1080/50P or 59.94P at 2x, 3x, 4x, 6x or 8x, 720 at the same speeds, or 4096x2160 at 23.98P, 24P, 25P, 29.97P, 50P or 59.94P, the last two also at 2x. Alone, it shows the format chosen below.
CHANGE = 1080/59.94P|1080/29.97PsF|1080/23.98PsF|1080/50P|1080/25PsF|1080/24PsF ; Only in standalone use. The manual gives no factory value.
@M11 U10 40 SDI OUT :: Sets what the two SDI connectors carry.
SDI-1 OUT = *VF|MAIN(i)|RET|HD PROMPTER ; VF is the picture with menus, markers and texts. MAIN(i) is the camera picture, RET the return video.
EMB AUDIO = *OFF|MIC|PGM
SDI-2 OUT/IN = 3G-SDI OUT|*MAIN(i) OUT|RET OUT|HD PROMPTER OUT|HD-TRUNK IN ; HD-TRUNK IN turns the connector into an input for a signal that goes to the control unit.
@M12 - 41 TRUNK :: Settings for the trunk data line.
TRUNK = *ON|OFF
INTERFACE = *232c|422A
NETWORK TRUNK LINK = ?status
@M13 - 41 GENLOCK :: Shows the state of external sync.
REFERENCE = ?status ; Synchronisation status.
@M14 - 41 DATE :: Sets the clock and the way the date is written.
DATE/TIME = ?date and time ; Years 2000 to 2099.
DATE FORMAT = 1 Y/Mn/D|2 Mn/D|3 D/M/Y|4 D/M|*5 M/D/Y|6 M/D ; Mn is the month as a number, M as an English abbreviation.
@M15 - 41 BATTERY ALARM :: Sets the two voltages that trigger a battery warning.
BEFORE END = 11.5..17.0 V/0.1*11.5
END = 11.0..11.5 V/0.1*11.0
BATTERY ALARM = OFF|*ON ; Set to OFF to keep the rear lamp for tally and calls only.
@M16 - 41 OTHERS :: Fan, colour bars and the way white is set.
FAN MODE = OFF|*AUTO1|AUTO2|MIN|MAX ; AUTO1 turns at normal speed, AUTO2 more slowly.
CAM BARS = ON|*OFF ; Shown only in standalone use.
WHITE SETUP MODE = AWB|*A.LVL
@M17 - 41 OPTION KEY :: Installs optional software from a USB drive.
READ (USB>CAM) = ! ; Reads the install key.
EFFECTIVE FUNCTION = ?option ; Shows only what is installed.`,
FILE:`
@F01 - 41 OPERATOR FILE :: Saves and loads the operator's own settings, including the customised USER menu.
READ (USB>CAM) = ! ; Reads the operator file from the USB drive.
WRITE (CAM>USB) = ! ; Writes the current operator settings to the USB drive.
PRESET = ! ; Returns the operator settings to the preset stored in the camera.
STORE PRESET FILE = ! ; Makes the current operator settings the new preset.
FILE ID = ?comment ; Up to 14 characters.
CAM CODE = ?code
DATE = ?date
@F02 - 42 SCENE FILE :: The same scene file functions as PAINT page P21.
1 = ! ; To recall a file, only choose its number.
2 = !
3 = !
4 = !
5 = !
STORE = ! ; Run STORE first, then choose the file number.
STANDARD = ! ; Loads the standard picture settings.
READ (USB>CAM) = ! ; Loads five scene files from a USB drive.
WRITE (CAM>USB) = ! ; Saves the camera's five scene files to a USB drive.
FILE ID = ?comment ; Up to 14 characters.
CAM CODE = ?code
DATE = ?date
DISSOLVE = *OFF|ON ; Changes from one scene file to the next smoothly.
SPEED = 0.2..2.8/0.2*0.2 ; Then 3 to 10 in whole steps.
@F03 - 42 REFERENCE :: Stores the reference file, which holds the camera's standard values.
STORE FILE = ! ; Saves the current settings as the reference.
STANDARD = ! ; Loads the standard values from the reference file.
ALL PRESET = ! ; Brings back the factory reference file.
READ (USB>CAM) = ! ; Loads a reference file from a USB drive.
WRITE (CAM>USB) = ! ; Saves the reference file to a USB drive.
FILE ID = ?comment ; Up to 14 characters.
CAM CODE = ?code
DATE = ?date
@F04 - 42 USER GAMMA :: Loads your own gamma tables from a USB drive.
READ (USB>CAM) = ! ; Reads the user gamma file from a USB drive.
PRESET = ! ; Sets the user gamma back to the preset in the camera.
FILE ID = ?comment ; Up to 14 characters.
CAM CODE = ?code
DATE = ?date
@F05 - 43 LENS FILE :: Stores settings for each lens, including where the centre marker sits.
STORE FILE = ! ; Does not include the centre marker.
No. = 1..17*1 ; 1 to 16 are for non-serial lenses, 17 for a serial lens.
NAME = ?name ; Can be changed only for a non-serial lens.
F NO = 1.0..3.4/0.1*1.7 ; Can be changed only for a non-serial lens.
CENTER MARKER H POS = -20..20*0 ; Higher moves the marker right.
CENTER MARKER V POS = -20..20*0 ; Higher moves the marker down.
CENTER MARKER STORE = !
@F06 - 43 OHB FILE :: Stores offset values that belong to the image sensor block.
STORE FILE = ! ; Does not need repeating, even if the sensor is taken off and refitted.
@F07 - 43 MATRIX FILE :: Stores five colour matrix presets.
STORE 1 = ! ; Stores your own matrix. Call it up with PRESET at CUSTOM1 to CUSTOM5 on the USER MATRIX page.
STORE 2 = !
STORE 3 = !
STORE 4 = !
STORE 5 = !
CLEAR ALL = ! ; Clears all five.
READ (USB>CAM) = ! ; Loads five presets from a USB drive.
WRITE (CAM>USB) = ! ; Saves five presets to a USB drive.
FILE ID = ?comment ; Up to 14 characters.
CAM CODE = ?code
DATE = ?date
@F08 - 43 BOX CURSOR FILE :: The same functions as OPERATION page 09.
BOX 1 = ?name ; Choose a file and enter its name. The pointer goes left of the number to select it, and right of the number to type the name.
BOX 2 = ?name
BOX 3 = ?name
BOX 4 = ?name
BOX 5 = ?name
STORE = ! ; Stores a box cursor file name in the camera.
READ (USB>CAM) = ! ; Loads the box cursor file from a USB drive.
WRITE (CAM>USB) = ! ; Saves the box cursor file to a USB drive.
@F09 - 44 FILE CLEAR :: Clears stored settings and shading data.
PRESET OPERATOR = !
REFERENCE (ALL) = !
10 SEC CLEAR = ON|*OFF ; When on, holding the knob on an item for another 10 seconds also sets the reference file for it back to the factory value.
OHB WHITE SHADE (ALL) = !
OHB BLACK SHADE = !
OHB ND OFFSET = !`,
DIAGNOSIS:`
@D01 - 44 OPTICAL LEVEL :: Shows the light level on the fibre in both directions, past the BPU. Shown only with a CCU or BPU connected.
CCU>BPU>CAM = ?GREEN ; Can read GREEN, YELLOW, RED, NG or NO SIGNAL.
CAM>BPU>CCU = ?GREEN ; Can read GREEN, YELLOW, RED, NG or NO SIGNAL.
CABLE LENGTH = ?x.x km ; Length of the camera cable. Shown only with a CCU connected.
@D02 - 44 BOARD STATUS :: Shows whether each circuit board is working, and the total running time.
OHB = ?OK ; Reads OK or NG.
DPR = ?OK
SY = ?OK
PS = ?OK
HOURS METER = ?xxxx H ; Total working time.
@D03 U11 44 ROM VERSION :: Lists the software versions in the camera.
CAMERA APP = ?Vx.xx
OS = ?Vx.xx
SY = ?Vx.xx
DPR = ?Vx.xx
@D04 - 44 SERIAL NO. :: Shows the model, serial number and any installed options.
MODEL = ?HDC-P43
NO. = ?xxxxxxx
EFFECTIVE FUNCTION = ?option ; Shown only if an option is installed.`};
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

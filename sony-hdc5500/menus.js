/* Sony HDC5500 menu tree, from manual pages 28 to 59. Shared by the guide and the menu simulator.
   @page USERno manualpage TITLE :: what the page is for
   ITEM = field & field ; note      field: a|*b|c (star = factory value), 0..100%*25 (range, unit, factory value), RGB range, ! (push to run), ?text (display only) */
const MENU_SRC={
OPERATION:`
@01 U04 34 VF DISPLAY :: Chooses which status texts appear in the viewfinder when the DISPLAY switch is at DISPLAY.
EX = *ON|OFF|3S ; Shows EX while a lens extender is in use.
ZOOM = ON|*OFF|3S ; Zoom position from 0 (wide) to 99 (telephoto).
DISP = *LEFT|RIGHT
FOCUS = ON|*OFF|3S ; Focus position. Works only with a serial lens.
ND = *ON|OFF|3S ; Number of the ND filter in use.
CC = *ON|OFF|3S ; Letter of the colour filter in use.
5600K = *ON|OFF|3S ; Shows 5600K while that mode is on.
IRIS = *ON|OFF|3S ; F value of the lens.
WHITE = ON|*OFF|3S ; White balance memory in use: W:A, W:B or W:P.
D.EXT = *ON|OFF|3S ; Shows D.EXT while the digital extender is in use.
GAIN = *ON|OFF|3S ; Video gain in dB.
SHUTTER = *ON|OFF|3S ; Shutter or ECS status.
BATT = ON|*OFF|3S ; Input voltage.
RETURN = *ON|OFF|3S
TALK = *ON|OFF|3S ; Shows TALK while the intercom microphone is on.
MESSAGE = *ALL|WRN|AT|OFF ; ALL shows every message, WRN warnings and above, AT auto setup information and above.
FOLLOW F = ON|*OFF|3S
FOCUS NAME = OFF|1S|3S|5S|*ON ; Shows the focus marker name, and for how long.
FOCUS FORM = *NORMAL|ABS(AUTO)|ABS(m)|ABS(ft) ; NORMAL is a number from 0 to 255. ABS shows a distance in the lens's own unit, metres or feet.
@02 U05 34 '!' IND :: Decides which unusual settings raise a "!" on the status screen, and what counts as normal.
ND = *ON|OFF & *1|2|3|4|5 ; The second value is the normal filter. Any other filter raises the "!". Several can be marked as normal.
CC = *ON|OFF & A|*B|C|D ; The second value is the normal colour filter. Several can be marked as normal.
WHITE = *ON|OFF & P|*A|B ; The second value is the normal white balance memory. The factory setting accepts both A and B.
5600K = *ON|OFF & ON|*OFF
GAIN = *ON|OFF & *L|M|H ; The second value is the gain position that counts as normal.
SHUTTER = *ON|OFF & ON|*OFF
FAN = *ON|OFF & *AUTO1|AUTO2|MIN|MAX
EXT = *ON|OFF
Y TALLY = *ON|OFF
@03 U06 35 VF MARKER :: Framing aids in the viewfinder: centre mark, safety zone and aspect ratio markers.
MARKER = *ON|OFF & *WHITE|BLACK|DOT ; Turns the markers on or off.
LEVEL = MIN|1|2|3|*4|5|6|7|8|9|10
CENTER = ON|*OFF & *1|2|3|4 ; 1 is a full cross, 2 a full cross with a hole, 3 the centre only, 4 the centre with a hole.
SAFETY ZONE = ON|*OFF & 80.0%|*90.0%|92.5%|95.0%
EFFECT = ON|*OFF
ASPECT = ON|*OFF & 16:9|15:9|14:9|13:9|*4:3
MASK = ON|*OFF & 0..15*12 ; Darkens the picture outside the aspect area. With an HDLA large lens adaptor and VF SCAN at 4:3, the aspect is fixed at 4:3 and this stays on.
SAFETY = ON|*OFF & 80.0%|*90.0%|92.5%|95.0% ; Safety marker for aspect mode.
@04 U02 35 VF DETAIL :: Sharpens edges in the viewfinder only, so you can see when focus is right.
VF DETAIL = *ON|OFF & 0..100%*25 ; Adds a detail signal to sharp edges. Focus is best where it is strongest. Fixed while an HDLA large lens adaptor is attached.
CRISP = -99..99*0 ; Removes the finest parts of the detail signal.
FREQUENCY = *9M|14M|18M ; Changes which band of edges is sharpened.
FLICKER = ON|*OFF ; Makes the detail signal flicker so it is easier to spot.
AREA = 10..100%*100 ; Limits where in the picture the detail signal appears.
ZOOM LINK = *ON|OFF & 0..100%*50 ; Detail level at full wide. The level then follows the zoom position.
COLOR DETAIL = ON|*OFF & YELLOW|RED|*BLUE ; Shows the detail signal in a colour. Useful on LCD screens.
PEAK COLOR = ON|*OFF ; Changes the colour where the detail signal is strongest.
CHROMA LEVEL = 100%|50%|*25%|0% ; Reduces colour in the viewfinder picture only.
RETURN DISABLE = ON|*OFF ; Chooses whether viewfinder detail is off while return video is shown.
@05 - 35 DYNAMIC FOCUS :: Marks sharp edges found in the 4K signal, so you can judge 4K focus in the viewfinder.
DYNAMIC FOCUS = *OFF|ON
FREQUENCY = *EXTRA-LOW|LOW|MID|HIGH ; Range of 4K high frequency signal to detect. Reads (AUTO) while ZOOM LINK is on.
ZOOM LINK = ON|*OFF & *MODE1|MODE2|MODE3|MODE4 & 0..100%/5*50 ; Follows the zoom position. The percentage is the level at full wide.
CRISP = 0..99*6 ; Removes the finest parts of the detected signal.
LEVEL = *LOW|MIDDLE|HIGH|VERY-HIGH ; Brightness of the marking.
PEAK COLOR = OFF|RED|BLUE|GREEN|BROWN|PURPLE|*YELLOW
THRESHOLD = 0..99*50 ; Level from which the PEAK COLOR is added.
COLOR LEVEL = 0..99*19 ; How strong the PEAK COLOR is.
@06 - 36 FOCUS POSITION METER1 :: A scale in the viewfinder that shows the current focus position and your stored focus marks.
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
@07 - 36 FOCUS POSITION METER2 :: Stores up to three focus marks and sets what you see when focus lands on one.
SENSE = 1|*2|3|4|5 ; Higher is more sensitive when deciding that focus is on the mark.
NAME DISP = OFF|1S|3S|5S|*ON ; Shows the mark's name, and for how long.
FRAME DISP = OFF|1S|3S|5S|*ON ; Shows a coloured frame, and for how long.
FRAME WIDTH = 1|*2|3|4|5
MKR1 REG = ! ; Stores the current focus position as mark 1. Marks 2 and 3 work the same way.
MKR1 DISP = *OFF|ON ; Shows or hides the mark.
MKR1 COLOR = *RED|GREEN|BLUE|YELLOW|ORANGE|PURPLE|GRAY|BLACK|WHITE ; Also sets the colour of the frame.
MKR1 NAME = ?MARKER 1 ; Up to 8 characters.
MKR1 POS = 0..999*0 ; Moves the mark by hand.
@08 U03 36 FOCUS ASSIST :: A level indicator that shows how sharp a chosen area is.
INDICATOR = ON|*OFF ; Focus is best where the indicator reaches its highest level.
MODE = *BOX|B&W|COL & *BTM|LEFT|TOP|RIGHT ; Type of indicator and where it sits.
LEVEL = MIN|1|2|3|*4|5|6|7|8|9|10 & *QUICK|SMOOTH ; Density and response speed.
GAIN = 0..99*50 ; Sensitivity. Normally set automatically from the area size.
OFFSET = 0..99*50 ; Offset of the focus value. Normally set automatically.
AREA MARKER = ON|*OFF ; Shows the area being measured.
SIZE = SMALL|*MIDDLE|LARGE ; If the area is too large it takes in the background too, and the reading drifts from the subject.
POSITION = LEFT|*CENTER|RIGHT
POSITION H = 0..99*50
POSITION V = 0..99*50
@09 U08 37 ZEBRA :: Stripes over parts of the viewfinder picture that reach a set video level.
ZEBRA = ON|*OFF & *1|2|1&2
ZEBRA1 LEVEL = 50..109%*70
ZEBRA1 WIDTH = 0..30%*10
ZEBRA2 = 50..109%*100
@10 U07 37 CURSOR :: A box or cross you can place anywhere in the viewfinder.
CURSOR = ON|*OFF ; The manual says this line shows only when an HDLA large lens adaptor is attached.
LEVEL = *WHITE|BLACK|DOT & MIN|1|2|3|*4|5|6|7|8|9|10
BOX/CROSS = *BOX|CROSS
H POSITION = 0..99*50 ; The manual says this line shows only when an HDLA large lens adaptor is attached.
V POSITION = 0..99*50
WIDTH = 0..99*50
HEIGHT = 0..99*50
BOX MEMORY 1 = *OFF|ON ; Three boxes can be remembered. Each has its own position and size.
@11 - 37 BOX CURSOR FILE :: Names and stores five cursor boxes, and moves them to or from a USB drive.
1: = ?name ; Put the cursor left of the number to pick a file, right of it to enter a name.
2: = ?name
3: = ?name
4: = ?name
5: = ?name
STORE = ! ; Stores the file name in the camera.
READ (USB>CAM) = ! ; Copies the box cursor file from a USB drive to the camera.
WRITE (CAM>USB) = ! ; Copies the box cursor file from the camera to a USB drive.
@12 - 37 SPIRIT LEVEL :: An on-screen level that shows whether the camera is tilted.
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
@13 U01 38 VF OUT :: Chooses the viewfinder picture: colour or a single signal, plus picture in picture.
VF OUT = *COLOR|Y|R|G|B ; Fixed while an HDLA large lens adaptor is attached. It can then also read RET, R+G, R+B or G+B.
CHARACTER LEVEL = 1|2|3|*4|5
2X VF MODE = *NORMAL|HALF ; Can be chosen only for high frame rate (HFR) formats.
PinP = *OFF|RETURN|HD PROMPTER ; Picture in picture with return video or the HD prompter. Not available in standalone use.
POSITION = *1|2|3|4
SIZE = 1/2.5|*1/3|1/4
MODE = *---|1|2|3|4 ; Which picture is large and which is small. RETURN has four modes, HD PROMPTER has two.
@14 U09 38 SWITCH ASSIGN1 :: Sets the three GAIN switch positions, and what the assignable switch, RET 1, RET 2 and CALL buttons do.
GAIN L = -6 dB|-3 dB|*0 dB|3 dB|6 dB|9 dB|12 dB
GAIN M = -6 dB|-3 dB|0 dB|3 dB|*6 dB|9 dB|12 dB
GAIN H = -6 dB|-3 dB|0 dB|3 dB|6 dB|9 dB|*12 dB
ASSIGNABLE = *OFF|RETURN1 SW|RETURN2 SW|RETURN3 SW|INCOM1|INCOM2|EXTENDER|D.EXTENDER|5600K|VF DETAIL|SPIRIT LEVEL INDICATOR|FOCUS ASSIST INDICATOR|PinP|VF ASSIGN SW1|VF ASSIGN SW2|RET1 SW TOGGLE|RET2 SW TOGGLE|RET3 SW TOGGLE|VTR S/S|TALLY R|TALLY G|TALLY Y|FAN MAX|CURSOR ALL OFF|FLAG|AWB|CALL|ZOOM(T)|ZOOM(W) ; Function of the assignable switch. With an HDLA large lens adaptor the list is OFF, EXTENDER, 5600K, FAN MAX, D.EXTENDER, PinP and FLAG. D.EXTENDER does not work in 4K or 2x speed formats, and switching it can cause noise, which is not a fault. The TALLY choices show only in standalone use.
VF ASSIGN = OFF|RETURN1 SW|RETURN2 SW|RETURN3 SW|INCOM1|INCOM2|EXTENDER|D.EXTENDER|5600K|VF DETAIL|SPIRIT LEVEL INDICATOR|FOCUS ASSIST INDICATOR|PinP|*VF ASSIGN SW1|VF ASSIGN SW2|RET1 SW TOGGLE|RET2 SW TOGGLE|RET3 SW TOGGLE|VTR S/S|TALLY R|TALLY G|TALLY Y|FAN MAX|CURSOR ALL OFF|FLAG|AWB|CALL|ZOOM(T)|ZOOM(W) ; Shown only when an HDLA large lens adaptor is attached.
VF OUT SW = *VF OUT RGB|FOCUS POSITION METER ; Shown only when an HDLA large lens adaptor is attached. With FOCUS POSITION METER, the R, G and B switches store and show focus marks 1, 2 and 3.
INSIDE RET1 = OFF|*RETURN1 SW|RETURN2 SW|RETURN3 SW|INCOM1|INCOM2|EXTENDER|D.EXTENDER|5600K|VF DETAIL|SPIRIT LEVEL INDICATOR|FOCUS ASSIST INDICATOR|PinP|VF ASSIGN SW1|VF ASSIGN SW2|RET1 SW TOGGLE|RET2 SW TOGGLE|RET3 SW TOGGLE|VTR S/S|TALLY R|TALLY G|TALLY Y|FAN MAX|CURSOR ALL OFF|FLAG|AWB|CALL|ZOOM(T)|ZOOM(W) ; What pressing the RET 1 button does.
INSIDE RET2 = OFF|RETURN1 SW|*RETURN2 SW|RETURN3 SW|INCOM1|INCOM2|EXTENDER|D.EXTENDER|5600K|VF DETAIL|SPIRIT LEVEL INDICATOR|FOCUS ASSIST INDICATOR|PinP|VF ASSIGN SW1|VF ASSIGN SW2|RET1 SW TOGGLE|RET2 SW TOGGLE|RET3 SW TOGGLE|VTR S/S|TALLY R|TALLY G|TALLY Y|FAN MAX|CURSOR ALL OFF|FLAG|AWB|CALL|ZOOM(T)|ZOOM(W) ; What pressing the RET 2 button does.
INSIDE CALL = OFF|RETURN1 SW|RETURN2 SW|RETURN3 SW|INCOM1|INCOM2|EXTENDER|D.EXTENDER|5600K|VF DETAIL|SPIRIT LEVEL INDICATOR|FOCUS ASSIST INDICATOR|PinP|VF ASSIGN SW1|VF ASSIGN SW2|RET1 SW TOGGLE|RET2 SW TOGGLE|RET3 SW TOGGLE|VTR S/S|TALLY R|TALLY G|TALLY Y|FAN MAX|CURSOR ALL OFF|FLAG|AWB|*CALL|ZOOM(T)|ZOOM(W) ; What pressing the CALL button does.
@15 U10 40 SWITCH ASSIGN2 :: Sets what the lens VTR button, the front RET buttons and the two handle buttons do.
LENS VTR S/S = OFF|RETURN1 SW|*RETURN2 SW|RETURN3 SW|INCOM1|INCOM2|EXTENDER|D.EXTENDER|5600K|VF DETAIL|SPIRIT LEVEL INDICATOR|FOCUS ASSIST INDICATOR|PinP|VF ASSIGN SW1|VF ASSIGN SW2|RET1 SW TOGGLE|RET2 SW TOGGLE|RET3 SW TOGGLE|VTR S/S|TALLY R|TALLY G|TALLY Y|FAN MAX|CURSOR ALL OFF|FLAG|AWB|CALL|ZOOM(T)|ZOOM(W) ; Function of the VTR button on the lens. VTR S/S works only in standalone use: it adds a REC signal to the SDI output, and the tally lights red while recording. Press again to stop.
FRONT RET1 = OFF|*RETURN1 SW|RETURN2 SW|RETURN3 SW|INCOM1|INCOM2|EXTENDER|D.EXTENDER|5600K|VF DETAIL|SPIRIT LEVEL INDICATOR|FOCUS ASSIST INDICATOR|PinP|VF ASSIGN SW1|VF ASSIGN SW2|RET1 SW TOGGLE|RET2 SW TOGGLE|RET3 SW TOGGLE|VTR S/S|TALLY R|TALLY G|TALLY Y|FAN MAX|CURSOR ALL OFF|FLAG|AWB|CALL|ZOOM(T)|ZOOM(W)
FRONT RET2 = OFF|RETURN1 SW|*RETURN2 SW|RETURN3 SW|INCOM1|INCOM2|EXTENDER|D.EXTENDER|5600K|VF DETAIL|SPIRIT LEVEL INDICATOR|FOCUS ASSIST INDICATOR|PinP|VF ASSIGN SW1|VF ASSIGN SW2|RET1 SW TOGGLE|RET2 SW TOGGLE|RET3 SW TOGGLE|VTR S/S|TALLY R|TALLY G|TALLY Y|FAN MAX|CURSOR ALL OFF|FLAG|AWB|CALL|ZOOM(T)|ZOOM(W)
HANDLE SW1 = OFF|*RETURN1 SW|RETURN2 SW|RETURN3 SW|INCOM1|INCOM2|EXTENDER|D.EXTENDER|5600K|VF DETAIL|SPIRIT LEVEL INDICATOR|FOCUS ASSIST INDICATOR|PinP|VF ASSIGN SW1|VF ASSIGN SW2|RET1 SW TOGGLE|RET2 SW TOGGLE|RET3 SW TOGGLE|VTR S/S|TALLY R|TALLY G|TALLY Y|FAN MAX|CURSOR ALL OFF|FLAG|AWB|CALL|ZOOM(T)|ZOOM(W)
HANDLE SW2 = OFF|RETURN1 SW|RETURN2 SW|RETURN3 SW|*INCOM1|INCOM2|EXTENDER|D.EXTENDER|5600K|VF DETAIL|SPIRIT LEVEL INDICATOR|FOCUS ASSIST INDICATOR|PinP|VF ASSIGN SW1|VF ASSIGN SW2|RET1 SW TOGGLE|RET2 SW TOGGLE|RET3 SW TOGGLE|VTR S/S|TALLY R|TALLY G|TALLY Y|FAN MAX|CURSOR ALL OFF|FLAG|AWB|CALL|ZOOM(T)|ZOOM(W)
ZOOM SPEED = 0..99*20
@16 - 41 REAR FUNCTION ASSIGN :: Sets what happens when you press or turn RET/ASSIGNABLE A, B and C on the rear panel.
A PUSH = *RETURN1 CAM SW|RETURN1 CAM SW TOGGLE|RETURN2 CAM SW|RETURN2 CAM SW TOGGLE|RETURN3 CAM SW|RETURN3 CAM SW TOGGLE|VF DETAIL|FOCUS POSITION METER|FOCUS POSITION METER MKR1 REG|FOCUS POSITION METER MKR2 REG|FOCUS POSITION METER MKR3 REG|FOCUS ASSIST INDICATOR
B PUSH = RETURN1 CAM SW|RETURN1 CAM SW TOGGLE|*RETURN2 CAM SW|RETURN2 CAM SW TOGGLE|RETURN3 CAM SW|RETURN3 CAM SW TOGGLE|VF DETAIL|FOCUS POSITION METER|FOCUS POSITION METER MKR1 REG|FOCUS POSITION METER MKR2 REG|FOCUS POSITION METER MKR3 REG|FOCUS ASSIST INDICATOR
C PUSH = RETURN1 CAM SW|RETURN1 CAM SW TOGGLE|RETURN2 CAM SW|RETURN2 CAM SW TOGGLE|*RETURN3 CAM SW|RETURN3 CAM SW TOGGLE|VF DETAIL|FOCUS POSITION METER|FOCUS POSITION METER MKR1 REG|FOCUS POSITION METER MKR2 REG|FOCUS POSITION METER MKR3 REG|FOCUS ASSIST INDICATOR
A ROT = *RET CCU CH SEL|VF DETAIL LEVEL|VF DETAIL CRISP|FOCUS ASSIST IND GAIN ; What turning does. The choice depends on the PUSH setting: return and focus meter functions give RET CCU CH SEL, VF DETAIL gives VF DETAIL LEVEL or VF DETAIL CRISP, and FOCUS ASSIST INDICATOR gives FOCUS ASSIST IND GAIN.
B ROT = *RET CCU CH SEL|VF DETAIL LEVEL|VF DETAIL CRISP|FOCUS ASSIST IND GAIN
C ROT = *RET CCU CH SEL|VF DETAIL LEVEL|VF DETAIL CRISP|FOCUS ASSIST IND GAIN
@17 - 42 EXT SWITCH :: Sets the function of each pin on the RET CTRL connector. A function runs when its pin touches ground (pin 3).
RET1 Pin5 = OFF|*RETURN1 SW|RETURN2 SW|RETURN3 SW|INCOM1|INCOM2|EXTENDER|D.EXTENDER|5600K|VF DETAIL|SPIRIT LEVEL INDICATOR|FOCUS ASSIST INDICATOR|PinP|VF ASSIGN SW1|VF ASSIGN SW2|RET1 SW TOGGLE|RET2 SW TOGGLE|RET3 SW TOGGLE|VTR S/S|TALLY R|TALLY G|TALLY Y|FAN MAX|CURSOR ALL OFF|FLAG|AWB|CALL|ZOOM(T)|ZOOM(W) ; The TALLY choices and VTR S/S work only in standalone use, and light the tally lamp. VTR S/S is also embedded in the video.
RET2 Pin6 = OFF|RETURN1 SW|*RETURN2 SW|RETURN3 SW|INCOM1|INCOM2|EXTENDER|D.EXTENDER|5600K|VF DETAIL|SPIRIT LEVEL INDICATOR|FOCUS ASSIST INDICATOR|PinP|VF ASSIGN SW1|VF ASSIGN SW2|RET1 SW TOGGLE|RET2 SW TOGGLE|RET3 SW TOGGLE|VTR S/S|TALLY R|TALLY G|TALLY Y|FAN MAX|CURSOR ALL OFF|FLAG|AWB|CALL|ZOOM(T)|ZOOM(W)
RET3 Pin4 = OFF|RETURN1 SW|RETURN2 SW|*RETURN3 SW|INCOM1|INCOM2|EXTENDER|D.EXTENDER|5600K|VF DETAIL|SPIRIT LEVEL INDICATOR|FOCUS ASSIST INDICATOR|PinP|VF ASSIGN SW1|VF ASSIGN SW2|RET1 SW TOGGLE|RET2 SW TOGGLE|RET3 SW TOGGLE|VTR S/S|TALLY R|TALLY G|TALLY Y|FAN MAX|CURSOR ALL OFF|FLAG|AWB|CALL|ZOOM(T)|ZOOM(W)
INCOM1 Pin1 = OFF|RETURN1 SW|RETURN2 SW|RETURN3 SW|*INCOM1|INCOM2|EXTENDER|D.EXTENDER|5600K|VF DETAIL|SPIRIT LEVEL INDICATOR|FOCUS ASSIST INDICATOR|PinP|VF ASSIGN SW1|VF ASSIGN SW2|RET1 SW TOGGLE|RET2 SW TOGGLE|RET3 SW TOGGLE|VTR S/S|TALLY R|TALLY G|TALLY Y|FAN MAX|CURSOR ALL OFF|FLAG|AWB|CALL|ZOOM(T)|ZOOM(W)
INCOM2 Pin2 = OFF|RETURN1 SW|RETURN2 SW|RETURN3 SW|INCOM1|*INCOM2|EXTENDER|D.EXTENDER|5600K|VF DETAIL|SPIRIT LEVEL INDICATOR|FOCUS ASSIST INDICATOR|PinP|VF ASSIGN SW1|VF ASSIGN SW2|RET1 SW TOGGLE|RET2 SW TOGGLE|RET3 SW TOGGLE|VTR S/S|TALLY R|TALLY G|TALLY Y|FAN MAX|CURSOR ALL OFF|FLAG|AWB|CALL|ZOOM(T)|ZOOM(W)
@18 - 43 RETURN :: Chooses which return picture from the camera control unit each RET button shows.
RET1 SW SEL = CCU RET1|CCU RET2|CCU RET3|CCU RET4 ; Follows the RET1 button setting.
RET2 SW SEL = CCU RET1|CCU RET2|CCU RET3|CCU RET4 ; Follows the RET2 button setting.
RET3 SW SEL = CCU RET1|CCU RET2|*CCU RET3|CCU RET4
RET1 SW+RET2 SW = *RET1 SW|RET3 SW ; What happens when you press RET 1 and RET 2 together.
@19 U11 43 HEADSET MIC :: Matches the two intercom inputs to your headset type.
INTERCOM1 = *DYNAMIC|CARBON|MANUAL
LEVEL 1 = *-60 dBu|-50 dBu|-40 dBu|-30 dBu|-20 dBu ; Fixed when DYNAMIC or CARBON is chosen.
INPUT GAIN 1 = -6|*0|6
POWER 1 = ON|*OFF ; Fixed when DYNAMIC or CARBON is chosen.
UNBAL 1 = *ON|OFF ; Fixed when CARBON is chosen.
INTERCOM2 = *DYNAMIC|CARBON|MANUAL
LEVEL 2 = *-60 dBu|-50 dBu|-40 dBu|-30 dBu|-20 dBu ; Fixed when DYNAMIC or CARBON is chosen.
INPUT GAIN 2 = -6|*0|6
POWER 2 = ON|*OFF ; Fixed when DYNAMIC or CARBON is chosen.
UNBAL 2 = *ON|OFF ; Fixed when CARBON is chosen.
EARPHONE = ON|*OFF ; Turns on the microphone of a headset in the EARPHONE jack.
EARPHONE LEVEL = -34 dBu|*-40 dBu|-46 dBu
@20 - 43 INTERCOM1 :: Sends each intercom and program channel to the left ear, right ear or both on the INTERCOM 1 connector.
INTERCOM1 RECEIVE SELECT = *SEPARATE|MIX ; SEPARATE is mono, MIX is stereo.
INTERCOM = ---|*LEFT|RIGHT|BOTH ; Replaced by ENG and PROD when the line switch on the operation panel is at MIX.
ENG = ---|*LEFT|RIGHT|BOTH ; Shown only when the line switch on the operation panel is at MIX.
PROD = ---|*LEFT|RIGHT|BOTH ; Shown at the same time as ENG.
PGM1 = ---|LEFT|*RIGHT|BOTH
PGM2 = ---|LEFT|*RIGHT|BOTH
PGM3 = *---|LEFT|RIGHT|BOTH
TRACKER = ---|*LEFT|RIGHT|BOTH
SIDE TONE = 0..99~MUTE*50
INTERCOM1/2 = *SEPARATE|MIX ; For when MIX TALK is the same for intercom 1 and 2. SEPARATE keeps the two apart, MIX lets you hear both in stereo.
MIX TALK = *ENG|PROD ; The line you talk to when the line switch is at MIX.
@21 - 44 INTERCOM2 :: Sends each intercom and program channel to the left ear, right ear or both on the INTERCOM 2 connector.
INTERCOM2 RECEIVE SELECT = *SEPARATE|MIX ; SEPARATE is mono, MIX is stereo.
INTERCOM = ---|*LEFT|RIGHT|BOTH ; Replaced by ENG and PROD when the line switch on the operation panel is at MIX.
ENG = ---|*LEFT|RIGHT|BOTH ; Shown only when the line switch on the operation panel is at MIX.
PROD = ---|*LEFT|RIGHT|BOTH ; Shown at the same time as ENG.
PGM1 = ---|LEFT|*RIGHT|BOTH
PGM2 = ---|LEFT|*RIGHT|BOTH
PGM3 = *---|LEFT|RIGHT|BOTH
TRACKER = *---|LEFT|RIGHT|BOTH
SIDE TONE = 0..99~MUTE*50
INTERCOM1/2 = *SEPARATE|MIX ; For when MIX TALK is the same for intercom 1 and 2. SEPARATE keeps the two apart, MIX lets you hear both in stereo.
MIX TALK = *ENG|PROD ; The line you talk to when the line switch is at MIX.
@22 - 44 TRACKER :: The same routing for the TRACKER connector, plus its input and output levels.
TRACKER RECEIVE SELECT = *SEPARATE|MIX ; SEPARATE is mono, MIX is stereo.
[1-LR] INTERCOM = ---|*LEFT|RIGHT|BOTH ; Replaced by ENG and PROD when the INTERCOM 1 line switch is at MIX.
[1-LR] ENG = ---|*LEFT|RIGHT|BOTH
[1-LR] PROD = ---|*LEFT|RIGHT|BOTH
[1-LR] PGM1 = ---|LEFT|*RIGHT|BOTH
[1-LR] PGM2 = ---|LEFT|*RIGHT|BOTH
[1-LR] PGM3 = *---|LEFT|RIGHT|BOTH
[2] INTERCOM = ON|*OFF ; Replaced by ENG and PROD when the INTERCOM 1 line switch is at MIX.
[2] ENG = ON|*OFF
[2] PROD = ON|*OFF
[2] PGM1 = ON|*OFF
[2] PGM2 = ON|*OFF
[2] PGM3 = ON|*OFF
INPUT LEVEL = -20 dBu|*0 dBu & -6 dB|*0 dB|6 dB
OUTPUT LEVEL L-CH = *0 dBu|-6 dBu|-12 dBu|-18 dBu|-20 dBu|-24 dBu
OUTPUT LEVEL R-CH = *0 dBu|-6 dBu|-12 dBu|-18 dBu|-20 dBu|-24 dBu
OUTPUT LEVEL 2 = *0 dBu|-6 dBu|-12 dBu|-18 dBu|-20 dBu|-24 dBu
@23 - 45 EARPHONE :: The same routing for the EARPHONE jack.
EARPHONE RECEIVE SELECT = *SEPARATE|MIX
INTERCOM = ---|*LEFT|RIGHT|BOTH ; Replaced by ENG and PROD when the INTERCOM 1 line switch is at MIX.
ENG = ---|*LEFT|RIGHT|BOTH
PROD = ---|*LEFT|RIGHT|BOTH
PGM1 = ---|LEFT|*RIGHT|BOTH
PGM2 = ---|LEFT|*RIGHT|BOTH
PGM3 = *---|LEFT|RIGHT|BOTH
TRACKER = ---|*LEFT|RIGHT|BOTH
SIDE TONE = 0..99~MUTE*50
MIX TALK = *ENG|PROD
@24 - 45 OPERATOR FILE :: Moves your operator settings to and from a USB drive.
READ (USB>CAM) = ! ; Reads the operator file from the USB drive.
WRITE (CAM>USB) = ! ; Writes the current operator settings to the USB drive.
PRESET = ! ; Returns the operator settings to the preset stored in the camera.`,
PAINT:`
@P01 - 45 SW STATUS :: One page to switch the main picture corrections on or off.
FLARE = *ON|OFF
GAMMA = *ON|OFF
BLK GAM = ON|*OFF
KNEE = *ON|OFF
WHT CLIP = *ON|OFF
DETAIL = *ON|OFF
LVL DEP = *ON|OFF
SKIN DTL = ON|*OFF
MATRIX = ON|*OFF
@P02 - 45 VIDEO LEVEL :: Sets white, black, flare and gamma for red, green and blue separately, with a master value where there is one.
WHITE = RGB -99..99*0 ; White has no master value.
BLACK = RGBM -99..99*0
FLARE = RGBM -99..99*0
GAMMA = RGBM -99..99*0
V MOD = RGBM -99..99*0
FLARE SW = *ON|OFF
V MOD SW = *ON|OFF
TEST = *OFF|SAW|10STEP
@P03 - 45 COLOR TEMP :: Sets white balance by colour temperature or by hand, and turns on automatic tracking.
WHITE = RGB -99..99*0
AUTO WHITE BALANCE = !
COLOR TEMP = 0..65535K/100*3200
BALANCE = -99..99*0
ATW = ON|*OFF
SPEED = 1|*2|3|4|5
MASTER = -3.0..12.0 dB/0.1*0
@P04 - 46 GAMMA :: Sets the gamma curve: level, coarse value and which table is used.
LEVEL = RGBM -99..99*0
COARSE = 0.35..0.90/0.05*0.45
TABLE = *STANDARD|HYPER|USER & 1|2|3|4|*5|6|7 ; STANDARD: 1 like a camcorder, 2 gain x4.5, 3 gain x3.5, 4 like SMPTE-240M, 5 like ITU-R709, 6 gain x5.0, 7 x5.0-709. HYPER has 1 to 4: 1 is 325% to 100%, 2 is 460% to 100%, 3 is 325% to 109%, and 4, the factory choice, is 460% to 109%. USER has 1 to 5.
GAMMA = *ON|OFF
TEST = *OFF|SAW|10STEP
@P05 - 46 BLACK GAMMA :: Adjusts gamma in the dark parts of the picture.
LEVEL = RGBM -99..99*0
RANGE = LOW|L.MID|H.MID|*HIGH & ON|*OFF
TEST = *OFF|SAW|10STEP
@P06 - 46 SATURATION :: Sets colour strength, with a separate low key control.
SATURATION = -99..99*0 & ON|*OFF
LOW KEY SAT = -99..99*0
RANGE = LOW|L.MID|H.MID|*HIGH & ON|*OFF
TEST = *OFF|SAW|10STEP
@P07 - 46 KNEE :: Sets the knee: where it starts, how steep it is, and whether it works automatically.
K POINT = RGBM -99..99*0
K SLOPE = RGBM -99..99*0
KNEE = *ON|OFF
KNEE MAX = ON|*OFF
KNEE SAT = -99..99*0 & ON|*OFF
AUTO KNEE = *OFF|AUTO
POINT LIMIT = -99..99*0
SLOPE = -99..99*0
@P08 - 46 WHITE CLIP :: Sets the level where white is clipped.
W CLIP = -99..99*0 & *ON|OFF
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
@P09 - 46 DETAIL 1 :: Main sharpness settings for the camera's output.
DETAIL = *ON|OFF
LEVEL = -99..99*0
LIMITER [M] = -99..99*0
LIMITER [WHT] = -99..99*0
LIMITER [BLK] = -99..99*0
CRISP = -99..99*0
LEVEL DEPEND = -99..99*0 & *ON|OFF
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
@P10 - 47 DETAIL 2 :: Further sharpness settings: ratio, frequency and knee aperture.
H/V RATIO = -99..99*0
FREQ = -99..99*0
MIX RATIO = -99..99*0
KNEE APT = -99..99*0 & ON|*OFF
DTL H/V MODE = *H/V|V only
INDEPENDENT = ON|*OFF
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
@P11 - 47 HD DETAIL :: Sharpness settings under the name HD DETAIL.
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
@P12 - 47 4K DETAIL :: Sharpness settings under the name 4K DETAIL.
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
@P13 - 48 SKIN DETAIL :: Controls detail separately in up to three chosen colour ranges, such as skin.
SKIN DTL = ON|*OFF
SKIN GATE = *OFF|1|2|3 ; Turns on the gate for one channel. (MAT) appears when GATE is on in MULTI MATRIX.
NATURAL SKINDTL = *OFF|ON
ZOOM LINK = *OFF|ON
TELE = 0..99*99
WIDE = 0..99*0
CH SW 2 = ON|*OFF ; Channel 1 is always on. Channels 2 and 3 can be switched.
HUE = !
PHASE = 0..359*0
WIDTH = 0..90*29
SAT = -99..99*-89
LEVEL = -99..99*0
Y LIMIT = 0..99*0
@P14 - 48 USER MATRIX :: Fine colour correction using six pairs of colour signals, or a ready-made matrix.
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
@P15 - 48 MULTI MATRIX :: Changes hue and saturation in any of 16 separate colour directions.
PHASE = *0|23|45|68|90|113|135|158|180|203|225|248|270|293|315|338 ; Pick the colour direction first, then set HUE and SAT for it.
HUE = -99..99*0
SAT = -99..99*0
ALL CLEAR = !
GATE = ON|*OFF ; (SKIN) appears when SKIN GATE is on in SKIN DETAIL.
MATRIX = ON|*OFF
PRESET = *---|ON|OFF & *---|SMPTE-240M|ITU-709|SMPTE-WIDE|NTSC|EBU|ITU-601|CUSTOM1|CUSTOM2|CUSTOM3|CUSTOM4|CUSTOM5
USER = *---|ON|OFF
MULTI = *---|ON|OFF
@P16 - 49 SHUTTER :: Sets the electronic shutter in steps, or the ECS frequency.
SHUTTER = ON|*OFF & *1/100|1/125|1/250|1/500|1/1000|1/2000 ; These steps are for 59.94P. For 50P they are 1/60, 1/125 (factory), 1/250, 1/500, 1/1000 and 1/2000. The PsF formats have their own lists. ON and OFF cannot be changed here unless a remote panel or CCU is connected.
ECS FREQ = 59.96..4600 Hz/10*59.96 ; Range for 59.94P. For 50P it is 50.03 to 4600 Hz.
@P17 - 49 NOISE SUPPRESSION :: Reduces picture noise by a set amount.
SUPPRESSION = 0..100%*0 & ON|*OFF
@P18 - 49 FLICKER REDUCTION :: Reduces flicker from lighting that runs on mains power.
REDUCTION = ON|*OFF ; Turning this on or off can cause noise, which is not a fault.
POWER LINE FREQUENCY = *50|60 ; Mains frequency of the lighting.
MODE = *STANDARD|ACM ; STANDARD corrects without adding pictures together. ACM corrects by adding pictures.
GAIN = -99..99*0 ; How strong the correction is. Only for STANDARD.
OFFSET = 0..99*0 ; Brightness from which correction starts. Only for STANDARD.
ACM TYPE = *1|2|3|4 ; A higher number adds more pictures together. Only for ACM.
@P19 - 49 HDR OPERATION :: Settings for live HDR. Most work only when LIVE HDR is chosen on the CCU.
HDR MODE = ?OFF ; Shows the setting made on the CCU: OFF or LIVE HDR.
SDR GAIN = -15..0 dB/0.1*-6 ; Gain applied to the SDR output.
HDR CONTRAST = ?200% ; From 100 to 566%. HDR contrast that results from SDR GAIN.
HDR BLACK OFFSET = -99.9..99.9/0.1*0
HDR KNEE = *OFF|ON
POINT = -99..99*0
SLOPE = -99..99*0
HDR WHITE CLIP = *OFF|ON
LEVEL = -99..99*0
HDR BLACK CLIP = *OFF|ON ; Clips the HDR output at 0% and below. Stays off when OETF on the OUTPUT FORMAT page is S-Log3.
HDR BLACK COMPRESSION = *OFF|ON ; Compresses the dark parts of the HDR output.
@P20 - 50 SCENE FILE :: Stores and recalls complete picture looks. The camera holds 32.
STORE = ! ; Choose the file number first, then run STORE. To recall a file, only choose its number.
FILE No. = 1..32*1
STANDARD = ! ; Loads the standard picture settings.
READ (USB>CAM) = ! ; Loads 32 scene files from a USB drive.
WRITE (CAM>USB) = ! ; Saves the camera's 32 scene files to a USB drive.
FILE ID = ?comment ; Up to 14 characters.
CAM CODE = ?code
DATE = ?date
DISSOLVE = *OFF|ON ; Changes from one scene file to the next smoothly.
SPEED = 0.2..2.8/0.2*0.2 ; Then 3 to 10 in whole steps.`,
MAINTENANCE:`
@M01 - 51 AUTO SETUP :: Runs the automatic black, white and level adjustments.
AUTO BLACK = !
AUTO WHITE = !
AUTO LEVEL = !
TEST = *OFF|SAW|10STEP
@M02 - 51 WHITE SHADING :: Evens out white level across the picture, separately for red, green and blue.
V SAW = RGB -99..99*0
V PARA = RGB -99..99*0
H SAW = RGB -99..99*0
H PARA = RGB -99..99*0
WHITE = RGB -99..99*0
@M03 - 51 BLACK SHADING :: Evens out black level across the picture.
V SAW = RGB -99..99*0
V PARA = RGB -99..99*0
H SAW = RGB -99..99*0
H PARA = RGB -99..99*0
BLK SET = RGB -99..99*0
BLACK = RGBM -99..99*0
MASTER GAIN = -6 dB|-3 dB|*0 dB|3 dB|6 dB|9 dB|12 dB
@M04 - 51 OHB MATRIX :: Turns the optical block's own colour matrix on or off.
OHB MATRIX = *ON|OFF
MATRIX = ON|*OFF
@M05 - 51 AUTO IRIS :: Sets how the automatic iris measures the picture and how bright it aims.
AUTO IRIS = ON|*OFF ; Can be changed only when a remote panel or CCU is connected.
WINDOW = *1|2|3|4|5|6 ; Six shapes for the area where light is measured. The manual shows them as drawings.
OVERRIDE = -99..99*0 ; Temporary change of up to two stops either way. Resets when the power goes off.
IRIS LEVEL = -99..99*0 ; Up to four steps either way.
APL RATIO = -99..99*65
IRIS GAIN = -99..99*0
IRIS CLOSE = ON|*OFF
@M06 - 52 LENS1 :: Iris display and correction for light lost at long zoom.
F NO. DISP = *CONTROL|RETURN ; CONTROL shows the value the camera sends, RETURN the value the lens reports. With AUTO IRIS on, the lens value always shows.
AF DISPLAY = ON|*OFF
ALAC = *AUTO|OFF ; The status shows ACTIVE while compensating, WAIT while the lens starts up, and STOP if the lens does not support it.
F DROP COMP = *OFF|ON ; Compensates for F drop. Needs a serial lens.
MAX GAIN = 0.0..24 dB/0.1*0 ; Largest compensation.
DROP POINT = 0..99*50 ; Where compensation starts.
ROUNDNESS = 0.0..12 dB/0.1*0 ; Shape of the compensation curve.
STORE LENS FILE = ! ; Saves these settings to a lens file.
ARIA = AUTO|*OFF ; With AUTO the status shows ACTIVE while compensating, WAIT while the lens starts up, and STOP if the lens does not support it.
@M07 - 52 LENS2 :: Lets a remote panel control zoom and focus.
REMOTE CONTROL = *OFF|ON ; Allows lens control from an MSU or RCP.
CONTROL MODE = *ZOOM&FOCUS|FOCUS|FOLLOW FOCUS ; ZOOM&FOCUS: both from the panel. FOCUS: focus from the panel, zoom from the lens demand. FOLLOW FOCUS: both from the demand, with fine focus offset from the panel. While the offset is not 0, turn REMOTE CONTROL on to change this.
OFFSET ADJUST SENS = 1|2|*3|4|5
OFFSET CANCEL GAIN = 1|2|*3|4|5
@M08 - 52 MIC GAIN :: Sets microphone gain. Works only in standalone use.
MIC1 = 20 dB|30 dB|40 dB|50 dB|*60 dB
MIC2 = 20 dB|30 dB|40 dB|50 dB|*60 dB
@M09 - 53 CAMERA NUMBER :: Gives the camera its number.
CAMERA NUMBER = 0..96~---*0 ; The factory setting is ---, meaning no number.
CCU LINK = *OFF|ON ; When on, the number can be set from the CCU.
OUTSIDE CAMERA NUMBER = *OFF|ON ; OUTSIDE DISPLAY: turns the number on the side of the camera on.
X = -100..100*0 ; Sideways position of the number. 0 is the centre.
Y = -100..100*0 ; Height of the number. 0 is the centre.
SIZE = 0..150*100
BACK GROUND = BLACK|WHITE|LOGO ; Background colour. LOGO shows your own picture.
READ LOGO = ! ; Loads your logo from a USB drive. It must be a black and white picture of 200 by 200 pixels, named logo.bmp.
DELETE LOGO = ! ; Removes your logo from the camera.
@M10 - 53 CALL/TALLY :: Decides what lights the tally, and protects you from changes while on air.
CCU CALL = OFF|*ON ; Whether the tally lights for a call signal.
CAM CALL = *OFF|ON
UP TALLY = 0..100*50 ; HDLA UP TALLY: for the tally on a large lens adaptor.
UP TALLY NUMBER = 0..100*50
NUMBER DISPLAY = *AUTO|OFF|ON
OUTSIDE LED MODE = OFF|*TALLY|LIGHT ; OUTSIDE LED: the lamp next to the camera number works as a tally or as a plain light.
OUTSIDE LED BRIGHTNESS = 0..100*50
GUARD EXTENDER = *OFF|ON ; TALLY GUARD: prevents extender changes while the tally is lit.
GUARD FILTER DISC = *OFF|ON ; TALLY GUARD: prevents filter changes while the tally is lit.
@M11 U12 53 OUTPUT FORMAT :: Sets the video format, and the brightness curve and colour range the camera works in.
CURRENT = ?format ; The format in use now.
RESOLUTION = 3840x2160|*1920x1080 ; What you can choose depends on the installed option software. 4K needs HZC-UHD50.
FREQUENCY = 59.94P|50P ; The 24, 25 and 30 frame formats and the higher speeds need option software.
OETF = *SDR|S-Log3|HLG_Live|HLG_BT.2100 ; Brightness curve of the camera. Anything other than SDR gives HDR.
COLOR = *BT.709|BT.2020(WIDE-BC) ; Colour range of the camera.
BIT DEPTH = *10bit|12bit ; Can be chosen only for RGB 444.
@M12 U13 54 TEST OUT :: Sets what the TEST OUT connector carries.
OUTPUT = ?VBS ; Can read VBS, HD-SYNC or SD-SYNC. The menu table marks it as display only, while page 9 says the signal is chosen in the menu.
CHARACTER = ON|*OFF ; Adds the viewfinder text to the output. For VBS.
GAIN = -99..99*0
CHROMA = -99..99*0
SETUP = *OFF|ON ; For VBS.
DOWN CONVERTER SELECT = *MAIN|RET|VF ; Camera picture, return video or viewfinder picture. For VBS. Shared with SDI OUT.
ASPECT = *SQ|EC
V-PHASE = -999..999*0 ; For the two sync outputs.
H-PHASE = -999..999*0 ; For the two sync outputs.
@M13 U14 54 SDI OUT :: Sets what the SDI 1, SDI 2 and SDI MONI connectors carry.
SDI-1 = *OFF|HD/3G-A/SDR|HD/3G-B/SDR|HD/1.5G/SDR|UHD PROMPTER ; This is the list for 1920x1080 at 59.94P or 50P in SDR. HDR adds HD/3G-A/HDR and HD/3G-B/HDR. In 4K at 59.94P or 50P it has 4K/12G/SDR, or 4K/12G/HDR in HDR. In 4K at 24 to 30P it has 4K/6G/SDR. Pages 55 and 56 list every format.
SDI-2 = *OFF|HD/3G-A/SDR|HD/3G-B/SDR|HD/1.5G/SDR|UHD TRUNK|HD TRUNK|HD RETURN IN ; The same signals as SDI-1. UHD TRUNK needs the data rate for NETWORK TRUNK on the CCU at 100 Mbps. HD RETURN IN is only for standalone use.
SDI-3 = *HD PROMPTER ; SDI 3 has only this signal, so there is nothing to choose.
SDI-MONI OUT = MAIN|*VF|RET|SD-SDI|OFF ; Camera picture, viewfinder picture, return video or SD.
CHARACTER = ON|*OFF
EMB AUDIO = *OFF|MIC|PGM
DOWN CONVERTER SELECT = *MAIN|RET|VF ; Picture used for SD-SDI. Shared with TEST OUT.
ASPECT = *SQ|EC
@M14 - 54 TRUNK :: Settings for the trunk data line.
TRUNK = *ON|OFF
INTERFACE = *232c|422A
AUX REMOTE = ?status
NETWORK TRUNK LINK = ?status
@M15 - 54 GENLOCK :: Shows and adjusts external sync.
REFERENCE = ?status ; Whether the camera is locked to a reference.
GENLOCK = *ENABLE|DISABLE ; Shown only when no CCU is connected.
STATUS = ?status
FORMAT = ?format
PHASE V = -1024..1023*0
PHASE H = -1700..1700*0
@M16 - 54 DATE :: Sets the clock and the way the date is written.
DATE/TIME = ?2026/12/23 12:00 ; Years 2000 to 2035.
DATE FORMAT = 1 Y/Mn/D|2 Mn/D|3 D/M/Y|4 D/M|*5 M/D/Y|6 M/D
@M17 - 54 BATTERY ALARM :: Sets the two voltages that trigger a battery warning.
BEFORE END = 11.5..17.0 V/0.1*11.5
END = 11.0..11.5 V/0.1*11.0
@M18 - 54 OTHERS :: Fan, colour bars and a few general switches.
FAN MODE = OFF|*AUTO1|AUTO2|MIN|MAX ; AUTO1 turns at normal speed, AUTO2 more slowly.
CAM BARS = ON|*OFF
WHITE SETUP MODE = AWB|*A.LVL
FILTER WHT MEM = ON|*OFF ; Keeps a separate white balance memory for each CC filter position.
STANDALONE SW DISABLE = *OFF|ON ; When on, switches such as WHITE BAL do nothing even without a CCU or panel.
HD DOWNCONV FILTER = *1|2|3|4|1(V0.3)|1(V0.6)
@M19 - 55 OPTION KEY :: Installs optional software from a USB drive.
READ (USB>CAM) = ! ; Reads the install key.
EFFECTIVE FUNCTION = ?option ; Shown only when an option is installed.`,
FILE:`
@F01 - 57 OPERATOR FILE :: Saves and loads the operator's own settings, including the customised USER menu.
READ (USB>CAM) = ! ; Reads the operator file from the USB drive.
WRITE (CAM>USB) = ! ; Writes the current operator settings to the USB drive.
PRESET = ! ; Returns the operator settings to the preset stored in the camera.
STORE PRESET FILE = ! ; Makes the current operator settings the new preset.
CLEAR PRESET FILE = ! ; Returns the preset stored in the camera to its original values.
@F02 - 57 SCENE FILE :: The same scene file functions as PAINT page P20.
STORE = ! ; Choose the file number first, then run STORE.
FILE No. = 1..32*1
STANDARD = ! ; Loads the standard picture settings.
READ (USB>CAM) = ! ; Loads 32 scene files from a USB drive.
WRITE (CAM>USB) = ! ; Saves the camera's 32 scene files to a USB drive.
FILE ID = ?comment ; Up to 14 characters.
CAM CODE = ?code
DATE = ?date
DISSOLVE = *OFF|ON ; Changes from one scene file to the next smoothly.
SPEED = 0.2..2.8/0.2*0.2 ; Then 3 to 10 in whole steps.
@F03 - 57 REFERENCE :: Stores the reference file, which holds the camera's standard values.
STORE FILE = ! ; Saves the current settings as the reference.
STANDARD = ! ; Loads the standard values from the reference file.
ALL PRESET = ! ; Brings back the factory reference file.
READ (USB>CAM) = ! ; Loads a reference file from a USB drive.
WRITE (CAM>USB) = ! ; Saves the reference file to a USB drive.
FILE ID = ?comment ; Up to 14 characters.
CAM CODE = ?code
DATE = ?date
@F04 - 58 USER GAMMA :: Loads your own gamma curves from a USB drive.
READ (USB>CAM) = ! ; Reads the user gamma file from a USB drive.
PRESET = ! ; Returns the user gamma items to the preset stored in the camera.
FILE ID = ?comment ; Up to 14 characters.
CAM CODE = ?code
DATE = ?date
@F05 - 58 LENS FILE :: Stores settings for each lens, including where the centre marker sits.
STORE FILE = ! ; Does not include the centre marker.
No. = 1..17*1 ; 1 to 16 are for non-serial lenses, 17 for a serial lens.
NAME = ?name ; Can be changed only for a non-serial lens.
F NO = 1.0..3.4/0.1*1.7 ; Can be changed only for a non-serial lens.
CENTER MARKER H POS = -20..20*0 ; Higher moves the marker right.
CENTER MARKER V POS = -20..20*0 ; Higher moves the marker down.
CENTER MARKER STORE = !
@F06 - 58 OHB FILE :: Stores offset values that belong to the image sensor block.
STORE FILE = ! ; Does not need repeating, even if the sensor is taken off and refitted.
@F07 - 58 MATRIX FILE :: Stores five colour matrix presets.
STORE FILE = ! ; Choose the file number first.
FILE No. = *1|2|3|4|5
CLEAR ALL = ! ; Clears all five.
READ (USB>CAM) = ! ; Loads five presets from a USB drive.
WRITE (CAM>USB) = ! ; Saves five presets to a USB drive.
FILE ID = ?comment ; Up to 14 characters.
CAM CODE = ?code
DATE = ?date
@F08 - 58 BOX CURSOR FILE :: The same as OPERATION page 11.
1: = ?name
2: = ?name
3: = ?name
4: = ?name
5: = ?name
STORE = ! ; Stores the file name in the camera.
READ (USB>CAM) = ! ; Copies the box cursor file from a USB drive to the camera.
WRITE (CAM>USB) = ! ; Copies the box cursor file from the camera to a USB drive.`,
DIAGNOSIS:`
@D01 - 59 OPTICAL LEVEL :: Shows the light level on the fibre in both directions. Needs a CCU.
CCU>CAM = ?GREEN ; Can read GREEN, YELLOW, RED, NG or NO SIGNAL.
CAM>CCU = ?GREEN ; Can read GREEN, YELLOW, RED, NG or NO SIGNAL.
CABLE LENGTH = ?x.x km ; Length of the camera cable.
@D02 - 59 BOARD STATUS :: Shows whether each circuit board is working, and the total running time.
OHB = ?OK ; Reads OK or NG.
DPR = ?OK
SY = ?OK
PS = ?OK
TX = ?OK
HOURS METER = ?xxxx H ; Total working time.
@D03 U15 59 ROM VERSION :: Lists the software versions in the camera.
CAMERA APP = ?Vx.xx
OS = ?Vx.xx
UPDATER = ?Vx.xx
PANEL = ?Vx.xx ; Only with an HDLA large lens adaptor.
SY = ?Vx.xx
DPR = ?Vx.xx
PS = ?Vx.xx
TX = ?Vx.xx
@D04 - 59 SERIAL NO. :: Shows the model, serial number and any installed options.
MODEL = ?HDC5500
NO. = ?xxxxxxx
EFFECTIVE FUNCTION = ?option ; Shown only if an option is installed.
@D05 - 59 POWER SUPPLY STATUS :: Shows how well power reaches the camera. Use it only as a guide, because it has a margin of error.
CAM INPUT VOLTAGE = ?100% ; Voltage at the camera compared with what the CCU sends.
CAM CONSUMPTION = ?0 to 100% ; Power the camera uses.
CABLE LENGTH = ?x.x km ; Measured by the CCU. Shown only when a CCU is connected.`};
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

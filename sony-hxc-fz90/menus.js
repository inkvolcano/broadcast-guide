/* Sony HXC-FZ90 menu tree, from manual pages 38 to 71. Shared by the guide and the menu simulator.
   @page USERno manualpage TITLE :: what the page is for
   ITEM = field & field ; note      field: a|*b|c (star = factory value), 0..100%*25 (range, unit, factory value), RGB range, ! (push to run), ?text (display only) */
const FN=['OFF','RETURN1 SW','RETURN2 SW','RETURN3 SW','RETURN4 SW','INTERCOM MIC ON','ENG MIC ON','PROD MIC ON','D.EXTENDER','D.EXTENDERx2','D.EXTENDERx4','ND FILTER','ELECTRICAL CC','5600K','MIX VF','SPIRIT LEVEL','PinP','VF ASSIGN SW1','VF ASSIGN SW2','RET1 SW TOGGLE','RET2 SW TOGGLE','RET3 SW TOGGLE','RET4 SW TOGGLE','VTR S/S','TALLY R','TALLY G','FAN MAX','MARKER','CURSOR ALL OFF','AWB','ATW','TLCS','CALL','ZOOM(T)','ZOOM(W)','VF DETAIL','DYNAMIC FOCUS','DYNAMIC CONTRAST','FOCUS ASSIST','FOCUS POS METER','FOCUS POS METER MKR1','FOCUS POS METER MKR2','FOCUS POS METER MKR3'];
const fn=d=>FN.map(x=>(x==d?'*':'')+x).join('|');
const MENU_SRC={
OPERATION:`
@01 U08 44 VF DISPLAY :: Chooses which status texts appear in the viewfinder when the DISPLAY/MENU switch is at DISPLAY.
EX = *ON|OFF|3S ; Shows EX while a lens extender is in use.
ZOOM = ON|*OFF|3S ; Zoom position from 0 (wide) to 99 (telephoto).
DISP = *LEFT|RIGHT
FORM = *999|mm ; 999 shows the zoom position as a plain number, mm in millimetres.
FOCUS = ON|*OFF|3S ; Focus position. Works only with a serial lens.
FORM = *999|m|ft ; 999 shows a plain number, m metres, ft feet.
ND = *ON|OFF|3S ; Number of the ND filter in use.
CC = *ON|OFF|3S ; Letter of the electrical colour filter in use.
5600K = *ON|OFF|3S ; Shows 5600K while that mode is on.
IRIS = *ON|OFF|3S ; F value of the lens.
WHITE = ON|*OFF|3S ; White balance memory in use: W:A, W:B or W:P.
D.EXT = *ON|OFF|3S ; Shows D.EX while the digital extender is in use.
GAIN = *ON|OFF|3S ; Video gain in dB.
SHUTTER = *ON|OFF|3S ; Shutter or ECS setting. Not shown while the shutter is off.
BATT = ON|*OFF|3S ; Voltage supplied to the camera.
RETURN = *ON|OFF|3S ; Shown while you press a RET button.
TALK = *ON|OFF|3S ; Shows TALK while the intercom microphone is on.
AUDIO = *ON|OFF ; Level meters for AUDIO IN CH1 and CH2.
D.CONTRAST = ON|*OFF|3S
MESSAGE = *ALL|WRN|AT|OFF ; ALL shows every message, WRN warnings and above, AT auto setup messages and above.
REC = ON|*OFF ; Shows REC after the VTR S/S button has started recording.
FOCUS NAME = OFF|1S|3S|5S|*ON ; Shows the focus marker name, and for how long.
VOLUME = *ON|OFF ; Shows the volume setting for a moment while you change it.
@02 U09 45 '!' IND :: Decides which unusual settings raise a "!" on the status screen, and what counts as normal.
ND = *ON|OFF & *1|2|3|4|5|6|7|8|9 ; The second value is the normal filter. Any other filter raises the "!". Several can be marked as normal. The list goes up to 9, but the camera has filters 1 to 4.
CC = *ON|OFF & *B|C|D ; The second value is the normal colour filter. Several can be marked as normal.
WHITE = *ON|OFF|--- & P|*A|B ; The second value is the normal white balance memory. The factory setting accepts both A and B. With a control unit connected this reads --- and cannot be changed.
5600K = *ON|OFF|--- & ON|*OFF
GAIN = *ON|OFF|--- & *L|M|H ; The second value is the gain position that counts as normal.
SHUTTER = *ON|OFF|--- & ON|*OFF
FAN = *ON|OFF & *AUTO1|AUTO2|MIN|MAX
EXT = *ON|OFF
D.EXT = *ON|OFF
D.CONTRAST = *ON|OFF
@03 U10 45 VF MARKER :: Framing aids in the viewfinder: centre mark, safety zone and aspect ratio markers.
MARKER = *ON|OFF & *WHITE|BLACK|DOT ; Turns all markers on or off.
LEVEL = MIN|1|2|3|*4|5|6|7|8|9|10
CENTER = ON|*OFF & *1|2|3|4 ; 1 is a full cross, 2 a full cross with a hole, 3 the centre only, 4 the centre with a hole.
SAFETY ZONE = ON|*OFF & 80.0%|*90.0%|92.5%|95.0%
EFFECT = ON|*OFF
ASPECT = ON|*OFF & 16:9|15:9|14:9|13:9|*4:3
MASK = ON|*OFF & 0..15*12 ; Darkens the picture outside the aspect area.
SAFETY = ON|*OFF & 80.0%|*90.0%|92.5%|95.0% ; Safety marker for aspect mode.
@04 U02 45 VF DETAIL :: Sharpens edges in the viewfinder only, so you can see when focus is right.
VF DETAIL = *ON|OFF & 0..100%*25 ; Adds a detail signal to sharp edges. Focus is best where it is strongest. The menu table on page 45 marks 25% as the factory value, page 30 says 8%.
CRISP = -99..99*0 ; Removes the finest parts of the detail signal.
FREQUENCY = *9M|14M|18M ; Changes which band of edges is sharpened.
FLICKER = ON|*OFF ; Makes the detail signal flicker so it is easier to spot.
AREA = 10..100%*100 ; Limits where in the picture the detail signal appears.
ZOOM LINK = *ON|OFF & 0..100%*50 ; Detail level at full wide. The level then follows the zoom position. At 100% it does not change.
COLOR DETAIL = ON|*OFF ; Turns the detail signal into a colour.
COLOR = YELLOW|RED|*BLUE ; Colour of the detail signal.
PEAK COLOR = ON|*OFF ; Changes the colour where the detail signal is strongest.
CHROMA LEVEL = 100%|50%|*25%|0% ; Reduces the colour in the viewfinder picture.
RETURN DISABLE = ON|*OFF ; Chooses whether viewfinder detail is off while return video is shown.
DYNAMIC FOCUS = *OFF|ON ; Reads (OFF) when the format is not 4K.
@05 - 46 DYNAMIC FOCUS :: Marks the finest 4K detail in the viewfinder, to help you focus in 4K.
DYNAMIC FOCUS = *OFF|ON ; Reads (OFF) when the format is not 4K.
FREQUENCY = *EXTRA-LOW|LOW|MID|HIGH ; Which band of fine 4K detail is detected. Reads (AUTO) while ZOOM LINK is on.
ZOOM LINK = ON|*OFF & *MODE1|MODE2|MODE3|MODE4 & 0..100%/5*50 ; The mode sets how the marking follows the zoom position. The percentage is the level at the wide end.
CRISP = 0..99%*0 ; Removes the finest parts of the detected signal.
LEVEL = *LOW|MIDDLE|HIGH|VERY-HIGH ; Brightness of the marking.
PEAK COLOR = OFF|RED|BLUE|GREEN|BROWN|PURPLE|*YELLOW
THRESHOLD = 0..99%*0 ; Level from which the PEAK COLOR is added.
COLOR LEVEL = 0..99%*50 ; How strong the PEAK COLOR is.
@06 - 46 FOCUS POSITION METER1 :: A scale in the viewfinder that shows the current focus position and your stored focus marks.
FOCUS POSITION METER = *OFF|ON ; Shows or hides the scale.
NEAR LIMIT = 0..999*0 ; Near end of the scale.
FAR LIMIT = 0..999*999 ; Far end of the scale.
POSITION = *TOP|RIGHT|BOTTOM|LEFT ; Edge of the screen where the scale sits.
NEAR/FAR POSITION = *NORMAL|REVERSE ; REVERSE swaps the near and far ends.
SIZE = *NORMAL|HALF
RULED LINE = *OFF|ON
INDEX COLOR = BLACK|*WHITE
INDEX WIDTH = 1..5*1
MARKER WIDTH = 1..9*1
CURRENT FOCUS DIST = ?distance ; Current focus distance.
@07 - 47 FOCUS POSITION METER2 :: Stores up to three focus marks and sets what you see when focus lands on one.
SENSE = 1..5*2 ; ADJUSTED SIGN: higher is more sensitive when deciding that focus is on the mark.
NAME DISP = OFF|1S|3S|5S|*ON ; ADJUSTED SIGN: shows the mark's name, and for how long.
FRAME DISP = OFF|1S|3S|5S|*ON ; ADJUSTED SIGN: shows a frame, and for how long.
FRAME WIDTH = 1..5*2 ; ADJUSTED SIGN: width of the frame.
[REG] MKR1, 2, 3 = ! & ! & ! ; MARKER CONFIG: stores the current focus position as mark 1, 2 or 3.
[DISP] MKR1, 2, 3 = *OFF|ON & *OFF|ON & *OFF|ON ; MARKER CONFIG: shows or hides each mark.
[COLOR] MKR1, 2, 3 = *RED|GREEN|BLUE|YELLOW|ORANGE|PURPLE|GRAY|BLACK|WHITE & RED|*GREEN|BLUE|YELLOW|ORANGE|PURPLE|GRAY|BLACK|WHITE & RED|GREEN|*BLUE|YELLOW|ORANGE|PURPLE|GRAY|BLACK|WHITE ; MARKER CONFIG: colour of the triangle of each mark.
[NAME] MKR1, 2, 3 = ?MARKER 1 & ?MARKER 2 & ?MARKER 3 ; MARKER CONFIG: up to 8 characters each. The factory names are MARKER 1 to 3.
[POS] MKR1, 2, 3 = 0..999*0 & 0..999*0 & 0..999*0 ; MARKER CONFIG: moves a mark by hand.
CURRENT FOCUS DIST = ?distance ; Current focus distance.
@08 U03 47 FOCUS ASSIST :: A level indicator that shows how sharp a chosen area is.
INDICATOR = ON|*OFF ; Focus is best where the indicator reaches its highest level.
MODE = *BOX|B&W|COL & *BTM|LEFT|TOP|RIGHT ; Type of indicator and where it sits.
LEVEL = MIN|1|2|3|*4|5|6|7|8|9|10 & *QUICK|SMOOTH ; Density and response speed.
GAIN = 0..99*50 ; Sensitivity. Normally set automatically from the area size.
OFFSET = 0..99*50 ; Offset of the focus value. Normally set automatically.
AREA MARKER = ON|*OFF ; Shows the area being measured.
SIZE = SMALL|*MIDDLE|LARGE ; If the area is too large it takes in the background too, and the reading drifts from the subject.
POSITION = LEFT|*CENTER|RIGHT
POSITION H = 0..99*50 ; Fine sideways position of the area.
POSITION V = 0..99*50 ; Fine height position of the area.
@09 U12 47 ZEBRA :: Stripes over parts of the viewfinder picture that reach a set video level.
ZEBRA = ON|*OFF & *1|2|1&2
ZEBRA1 LEVEL = 50..109%*70
ZEBRA1 WIDTH = 0..30%*10
ZEBRA2 = 50..109%*100
@10 U11 47 CURSOR :: A box or cross you can place anywhere in the viewfinder.
CURSOR = *OFF|ON
LEVEL = *WHITE|BLACK|DOT & MIN|1|2|3|*4|5|6|7|8|9|10
BOX/CROSS = *BOX|CROSS
H POSITION = 0..99*50
V POSITION = 0..99*50
WIDTH = 0..99*50
HEIGHT = 0..99*50
BOX MEMORY = *OFF|ON & *OFF|ON & *OFF|ON & *OFF|ON ; The four values are boxes 1 to 4. Each has its own position and size below.
H POSI = 0..99*50 & 0..99*50 & 0..99*50 & 0..99*50 ; The four values are boxes 1 to 4.
V POSI = 0..99*50 & 0..99*50 & 0..99*50 & 0..99*50 ; The four values are boxes 1 to 4.
WIDTH = 0..99*50 & 0..99*50 & 0..99*50 & 0..99*50 ; The four values are boxes 1 to 4.
HEIGHT = 0..99*50 & 0..99*50 & 0..99*50 & 0..99*50 ; The four values are boxes 1 to 4.
@11 - 48 BOX CURSOR FILE :: Names and stores ten cursor boxes, and moves them to or from a USB drive.
${[1,2,3,4,5,6,7,8,9,10].map(i=>i+': = ?name'+(i==1?' ; Put the pointer left of the number to pick a file, right of it to enter a name.':'')).join('\n')}
STORE = ! ; Stores the file name in the camera.
IMPORT FROM USB = ! ; Copies a box cursor file from a USB drive to the camera.
EXPORT TO USB = ! ; Copies a box cursor file from the camera to a USB drive.
@12 U07 48 VF DYNAMIC CONTRAST :: Raises the contrast of the viewfinder picture in bright, dark or middle tones.
DYNAMIC CONTRAST = *OFF|ON ; Main switch for the three settings below.
HIGHLIGHT = *OFF|ON ; More contrast in bright areas.
GAIN = 0..100%*30 ; Strength for bright areas.
FILTER = *NARROW|MIDDLE|WIDE ; Filter used for bright areas.
UMBRA = *OFF|ON ; More contrast in dark areas.
GAIN = 0..100%*30 ; Strength for dark areas.
FILTER = ?WIDE ; Always WIDE.
FOGGY = *OFF|ON ; More contrast in middle tones.
GAIN = 0..100%*30 ; Strength for middle tones.
FILTER = *NARROW|MIDDLE|WIDE ; Filter used for middle tones.
@13 - 48 SPIRIT LEVEL :: An on-screen level that shows whether the camera is tilted.
INDICATOR = ON|*OFF
MODE = *1|2 ; Two styles of indicator.
REVERSE = *OFF|ON ; Flips the direction the indicator moves.
SCALE = 50..150%*100 ; Width of the indicator.
H POSITION = 0..99*50
V POSITION = 0..99*97
ANGLE = ?angle ; Current tilt.
OFFSET = -90..90*0
SET ZERO ANGLE = ! ; Makes the current angle count as level.
CLEAR = ! ; Sets OFFSET back to 0.
@14 U01 49 VF OUT :: Chooses the viewfinder picture: colour or a single signal, picture in picture, or a mix with return video.
VF OUT = *COLOR|Y|R|G|B
CHARACTER LEVEL = 1..5*4
PinP = *OFF|RETURN|HD PROMPTER ; Picture in picture with return video or the HD prompter. Not available in standalone use.
POSITION = *1|2|3|4 ; Where the small picture sits. The manual gives only the numbers.
SIZE = 1/2.5|*1/3|1/4
MODE = *---|1|2|3|4 ; Which picture is large and which is small. RETURN has four modes, HD PROMPTER has two. With PinP off it reads ---.
MIX VF = *OFF|ON ; Lays the return picture half transparent over the camera picture.
MODE = *MAIN&RET|MAIN|RET ; MIX VF: mix on the camera picture and the return picture, on the camera picture only, or on the return picture only.
LEVEL = 0..99*10 ; MIX VF: share of the return picture in percent.
@15 U04 50 SWITCH ASSIGN1 :: Sets the three GAIN switch positions, the COLOR TEMP. button and the three ASSIGN buttons.
GAIN L = -6 dB|-3 dB|*0 dB|3 dB|6 dB|9 dB|12 dB
GAIN M = -6 dB|-3 dB|0 dB|3 dB|*6 dB|9 dB|12 dB
GAIN H = -6 dB|-3 dB|0 dB|3 dB|6 dB|9 dB|*12 dB
COLOR TEMP. = ${fn('5600K')} ; Function of the COLOR TEMP. button. The lists on this page show all functions on pages 55 and 56. A choice that does not work with the current format or connection gets ":N/A" after it.
ASSIGN1 = ${fn('OFF')} ; Function of the ASSIGN 1 button.
ASSIGN2 = ${fn('OFF')} ; Function of the ASSIGN 2 button.
ASSIGN3 = ${fn('OFF')} ; Function of the ASSIGN 3 button.
@16 U05 50 SWITCH ASSIGN2 :: Sets what the front RET button and the button in the PGM LEVEL knob do.
FRONT RET = ${fn('RETURN2 SW')} ; Function of the RET button at the front.
REAR ENC SW = ${fn('OFF')} ; Function of the button in the PGM LEVEL knob at the rear.
@17 - 50 LENS SWITCH :: Sets what the VTR button on the lens and the RET buttons on a lens demand unit do.
VTR S/S = ${fn('RETURN2 SW')} ; Function of the VTR button on the lens. The letters light up while you press it.
RET1 = ${fn('RETURN1 SW')} ; RET1 button of a lens demand unit. The letters light up while you press it.
RET2 = ${fn('RETURN2 SW')}
RET3 = ${fn('RETURN3 SW')}
RET4 = ${fn('OFF')}
RET5 = ${fn('OFF')}
RET6 = ${fn('OFF')}
RET7 = ${fn('OFF')}
RET8 = ${fn('OFF')}
@18 U06 51 VOLUME ASSIGN :: Sets what the front INTERCOM LEVEL knob and the rear INTERCOM knob adjust.
FRONT VOLUME = MIC1 GAIN|MIC2 GAIN|*MIC1&2 GAIN|INTERCOM|EARPHONE|OFF ; Knob at the front. The factory choice is MIC1&2 GAIN in standalone use and INTERCOM with a control unit. With a control unit only INTERCOM, EARPHONE and OFF can be chosen.
REAR VOLUME = MIC1 GAIN|MIC2 GAIN|MIC1&2 GAIN|*INTERCOM|EARPHONE|OFF ; INTERCOM knob at the rear. With INTERCOM or EARPHONE chosen, the program sound keeps its own level, which you set with PGM LEVEL.
@19 - 52 PIN ASSIGN :: Sets what pin 2 of the DC OUT connector does.
DC OUT PIN 2 = *INPUT|OUTPUT & ${fn('OFF')} ; With INPUT, pin 2 is a switch input and the second value is what it does. With OUTPUT, the second value is R TALLY OUT (factory setting), G TALLY OUT or TALLY OUT, which is on for red or green.
@20 U13 52 HEADSET MIC :: Matches the intercom input to your headset type.
INTERCOM = *DYNAMIC|CARBON|MANUAL
LEVEL = *-60 dBu|-50 dBu|-40 dBu|-30 dBu|-20 dBu & -6 dB|*0 dB|6 dB ; The second value is the input gain. The level is fixed at -60 dBu for DYNAMIC and -20 dBu for CARBON.
POWER = ON|*OFF ; Fixed when DYNAMIC or CARBON is chosen.
UNBAL = *ON|OFF ; Fixed when CARBON is chosen.
EARPHONE = ON|*OFF
LEVEL = -34 dBu|*-40 dBu|-46 dBu ; Level for the earphone jack.
@21 U14 53 INTERCOM :: Sends each sound to the left ear, right ear or both on the INTERCOM connector, and sets its level.
RECEIVE SELECT = *SEPARATE|MIX ; SEPARATE gives left and right their own sound, MIX the same sound on both.
ENG = ---|*LEFT|RIGHT|BOTH & 0..99*99 ; Engineer line and its level. Only with a control unit and INTERCOM TYPE at CE.
PROD = ---|*LEFT|RIGHT|BOTH & 0..99*99 ; Producer line and its level. Only with a control unit and INTERCOM TYPE at CE.
ENG/PROD = ---|*LEFT|RIGHT|BOTH & 0..99*99 ; Only with a control unit and INTERCOM TYPE at UCJ.
PGM = ---|LEFT|*RIGHT|BOTH & 0..99*99 ; Program sound. Only with a control unit.
SDI I/O(CH1) = ---|LEFT|*RIGHT|BOTH & 0..99*99 ; Sound in the signal on SDI I/O. Only in standalone use.
SDI I/O(CH2) = ---|LEFT|*RIGHT|BOTH & 0..99*99 ; Sound in the signal on SDI I/O. Only in standalone use.
SIDE TONE = 0..99~MUTE*50 ; How loud you hear your own voice.
INTERCOM TYPE = UCJ|*CE ; CE lets you hear the engineer and producer lines at once. UCJ lets you hear one, chosen with the INTERCOM MIC switch.
@22 U15 54 EARPHONE :: The same routing for the earphone jack, plus the two audio inputs.
RECEIVE SELECT = *SEPARATE|MIX ; SEPARATE gives left and right their own sound, MIX the same sound on both.
ENG = ---|*LEFT|RIGHT|BOTH & 0..99*99 ; Only with a control unit and INTERCOM TYPE at CE.
PROD = ---|*LEFT|RIGHT|BOTH & 0..99*99 ; Only with a control unit and INTERCOM TYPE at CE.
ENG/PROD = ---|*LEFT|RIGHT|BOTH & 0..99*99 ; Only with a control unit and INTERCOM TYPE at UCJ.
PGM = ---|LEFT|*RIGHT|BOTH & 0..99*99 ; Program sound. Only with a control unit.
SDI I/O(CH1) = ---|LEFT|*RIGHT|BOTH & 0..99*99 ; Only in standalone use.
SDI I/O(CH2) = ---|LEFT|*RIGHT|BOTH & 0..99*99 ; Only in standalone use.
AUDIO IN CH1 = *---|LEFT|RIGHT|BOTH & 0..99*99 ; Sound on the AUDIO IN CH1 connector.
AUDIO IN CH2 = *---|LEFT|RIGHT|BOTH & 0..99*99 ; Sound on the AUDIO IN CH2 connector.
SIDE TONE = 0..99~MUTE*50 ; How loud you hear your own voice.
INTERCOM TYPE = UCJ|*CE ; CE lets you hear the engineer and producer lines at once. UCJ lets you hear one, chosen with the INTERCOM MIC switch.
@23 - 55 TLCS :: Keeps the exposure right by itself, with the iris, the gain and the shutter together.
TLCS = *OFF|ON ; You can also give this to an ASSIGN button.
MODE = BACKLIGHT|*STANDARD|SPOTLIGHT ; BACKLIGHT for light from behind, STANDARD for normal light, SPOTLIGHT for a lit subject on a dark background.
SPEED = -99..99*0 ; How fast it follows the light.
LEVEL = -99..99*0 ; How bright it aims.
AUTO GAIN = OFF|*ON ; Lets it use gain.
LIMIT = 3..48dB*12 ; Highest gain it may use.
CHANGE POINT = F5.6|F4|*F2.8 ; F value where it switches from iris to gain.
AUTO SHUTTER = OFF|*ON ; Lets it use the electronic shutter. Cannot be used together with the slow shutter.
LIMIT = 1/100|1/150|1/200|*1/250|1/500|1/1000|1/2000 ; Limit for the electronic shutter.
CHANGE POINT = *F5.6|F8|F11 ; F value where it switches from iris to shutter.
@24 - 55 OPERATOR FILE :: Moves your operator settings to and from a USB drive.
IMPORT FROM USB = ! ; Loads the operator file from the USB drive.
EXPORT TO USB = ! ; Writes the current operator settings to the USB drive.
PRESET = ! ; Brings back the operator settings stored in the camera.`,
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
MATRIX = *ON|OFF
@P02 - 57 VIDEO LEVEL :: Sets white, black, flare and gamma.
WHITE = RGB -99..99*0 ; White has no master value.
BLACK = RGBM -99..99/0.1*0.0
FLARE = RGB -99..99*0
GAMMA [M] = -99.9..99.9/0.1*0 ; Master value only.
FLARE = *ON|OFF
TEST = *OFF|SAW|10STEP
@P03 - 57 COLOR TEMP :: Sets white balance by colour temperature or by hand, and turns on automatic tracking.
WHITE = RGB -99..99*0
AUTO WHITE BALANCE = !
COLOR TEMP = 0..65535 K/100*3200
BALANCE = -99..99*0
ATW = ON|*OFF ; Auto tracing white balance.
SPEED = 1|*2|3|4|5
MASTER WHITE GAIN = -6..12 dB/0.1*0.0 ; Changes gain smoothly.
MASTER GAIN = -6 dB|-3 dB|*0 dB|3 dB|6 dB|9 dB|12 dB ; Changes gain in steps.
@P04 - 57 GAMMA :: Sets the gamma curve: level, coarse value and which table is used.
LEVEL = RGBM -99..99*0
COARSE = 0.35..0.90/0.05*0.45
TABLE = *STANDARD|HYPER & 1|2|*3|4|5|6|7 ; STANDARD: 1 like a camcorder, 2 gain x4.5, 3 gain x3.5, 4 like SMPTE-240M, 5 like ITU-R709, 6 gain x5.0, 7 x5.0-709. HYPER has 1 to 4: 325% to 100%, 460% to 100%, 325% to 109% and 460% to 109% (factory setting).
GAMMA = *ON|OFF
TEST = *OFF|SAW|10STEP
@P05 - 57 BLACK GAMMA :: Adjusts gamma in the dark parts of the picture.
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
AUTO KNEE = *OFF|AUTO ; Reads (OFF) in 4K/HDR formats.
POINT LIMIT = -99..99*0
SLOPE = -99..99*0
SOFT KNEE = ON|*OFF ; Smooths the bend at the knee point.
RADIUS = 0..99*0 ; How smooth the bend is.
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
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
DTL H/V MODE = *H/V|V Only
INDEPENDENT = ON|*OFF
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
${[['P11','HD'],['P12','4K']].map(([p,n])=>`@${p} - 59 ${n} DETAIL :: The sharpness settings for the ${n} picture.
LEVEL = -99..99*0
LIMITER [M] = -99..99*0
LIMITER [WHT] = -99..99*0
LIMITER [BLK] = -99..99*0
CRISP = -99..99*0
LEVEL DEPEND = -99..99*0
H/V RATIO = -99..99*0
FREQ = -99..99*0
MIX RATIO = -99..99*0
KNEE APT = -99..99*0 & ON|*OFF
ABS = ?mode ; Highlighted when values are shown as absolute numbers.`).join('\n')}
@P13 - 59 SD DETAIL :: The sharpness settings for the SD picture.
SD DETAIL = *OFF|ON
LEVEL = -99..99*0 ; Strength of the SD detail.
CRISP = -99..99*0 ; Keeps detail away from picture noise.
LEVEL DEPEND = -99..99*0 ; Keeps detail away from dark areas.
H/V RATIO = -99..99*0 ; Balance between horizontal and vertical detail.
FREQ = -99..99*0 ; Frequency of the filter that makes the detail signal.
@P14 - 59 SKIN DETAIL :: Controls detail separately in up to three chosen colour ranges, such as skin.
SKIN DTL = ON|*OFF
SKIN GATE = *OFF|1|2|3 ; Turns on the gate for one channel. (MAT) appears when GATE is on in MULTI MATRIX.
NATURAL SKINDTL = *OFF|ON
ZOOM LINK = *OFF|ON
TELE = 0..99*99
WIDE = 0..99*0
CH SW = ?(ON) & ON|*OFF & ON|*OFF ; Channels 1, 2 and 3. Channel 1 is always on.
HUE = ! & ! & ! ; Channels 1, 2 and 3.
PHASE = 0..359*0 & 0..359*0 & 0..359*0 ; Channels 1, 2 and 3.
WIDTH = 0..90*29 & 0..90*29 & 0..90*29 ; Channels 1, 2 and 3.
SAT = -99..99*-89 & -99..99*-89 & -99..99*-89 ; Channels 1, 2 and 3.
LEVEL = -99..99*0 & -99..99*0 & -99..99*0 ; Channels 1, 2 and 3.
Y LIMIT = 0..99*0 & 0..99*0 & 0..99*0 ; Channels 1, 2 and 3.
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
@P15 - 60 USER MATRIX :: Fine colour correction using six pairs of colour signals, or a ready-made matrix.
R-G = -99..99*0
R-B = -99..99*0
G-R = -99..99*0
G-B = -99..99*0
B-R = -99..99*0
B-G = -99..99*0
MATRIX = *ON|OFF
PRESET = *---|ON|OFF & *---|SMPTE-240M|ITU-709|SMPTE-WIDE|NTSC|EBU|ITU-601|CUSTOM1|CUSTOM2|CUSTOM3|CUSTOM4|CUSTOM5
USER = *---|ON|OFF
MULTI = *---|ON|OFF
ADAPTIVE MATRIX = *OFF|ON
LEVEL = 0..7*0
@P16 - 60 MULTI MATRIX :: Changes hue and saturation in any of 16 separate colour directions.
PHASE = *0|23|45|68|90|113|135|158|180|203|225|248|270|293|315|338 ; Pick the colour direction first, then set HUE and SAT for it.
HUE = -99..99*0
SAT = -99..99*0
ALL CLEAR = !
GATE = ON|*OFF ; (SKIN) appears when SKIN GATE is on in SKIN DETAIL.
MATRIX = *ON|OFF
PRESET = *---|ON|OFF & *---|SMPTE-240M|ITU-709|SMPTE-WIDE|NTSC|EBU|ITU-601|CUSTOM1|CUSTOM2|CUSTOM3|CUSTOM4|CUSTOM5
USER = *---|ON|OFF
MULTI = *---|ON|OFF
@P17 - 61 SHUTTER :: Sets the electronic shutter in steps, the ECS frequency, or the slow shutter.
SHUTTER = ON|*OFF & *1/100|1/125|1/250|1/500|1/1000|1/2000|ECS|SLS ; These steps are for 60 and 59.94 Hz. Other frequencies have their own list. ON and OFF cannot be changed here unless a remote panel or control unit is connected. ECS uses ECS FREQ, SLS uses SLS FRAME.
ECS FREQ = 60.07..4600 Hz/10*60.07 ; Range for 59.94 Hz. Page 61 lists the range of each frequency.
SLS FRAME = *2F|3F|4F|5F|6F|7F|8F ; Number of frames that are added together with the slow shutter.
@P18 - 61 NOISE SUPPRESSION :: Reduces picture noise.
NOISE SUPPRESSION = ON|*OFF
@P19 - 61 FLICKER REDUCTION :: Reduces flicker from lamps on mains power.
REDUCTION = *OFF|ON ; Reads (OFF) and cannot be changed while the slow shutter is on.
POWER LINE FREQUENCY = *50Hz|60Hz ; Frequency of the mains power that feeds the lamps.
@P20 - 62 HDR OPERATION :: Settings for live HDR. They work only when LIVE HDR is chosen on the control unit.
HDR MODE = ?OFF ; Shows the setting made on the control unit: OFF or LIVE HDR.
SDR GAIN = -15..0 dB/0.1*-6.0 ; Gain applied to the SDR output.
HDR CONTRAST = ?200% ; HDR percentage that equals 100% brightness in SDR. Follows from SDR GAIN, from 100 to 566%.
HDR TARGET WHITE = ?228nit ; Brightness in HDR that equals 100% in SDR. Follows from SDR GAIN and HDR LOOK, from 99 to 765 nit.
HDR BLACK OFFSET = -10..30/0.1*0.0
HDR KNEE = *OFF|ON
POINT = -99..99*0
SLOPE = -99..99*0
HDR WHITE CLIP = *OFF|ON
LEVEL = -99..99*0
HDR BLACK CLIP = *OFF|ON ; Clips the HDR output at 0% and lower. Stays OFF when the control unit uses S-Log3.
HDR BLACK COMPRESSION = *OFF|ON ; Compresses the dark parts of the HDR output.
SR LIVE LOCK = *OFF|ON ; Locks gamma, knee, SDR gain, black, white clip and the HDR black and knee settings against changes by accident.
@P21 - 62 OPTICAL FILTER :: Chooses the ND and CC filters from the menu.
ND = *1|2|3|4 ; 1 clear, 2 1/4 ND, 3 1/16 ND, 4 1/64 ND.
CC = *B|C|D ; The three positions stand for 3200K, 4300K and 6300K.
@P22 - 63 SCENE FILE :: Stores and recalls complete picture looks. The camera holds 32.
1 TO 5 = ?files ; The page shows five files at a time.
STORE = ! ; Run STORE, then choose the file number. To recall a file, only choose its number.
01 = 1..32*1 ; File number.
STANDARD = ! ; Loads the standard picture settings.
IMPORT FROM USB = ! ; Loads 32 scene files from a USB drive.
EXPORT TO USB = ! ; Saves the camera's 32 scene files to a USB drive.
FILE ID = ?comment ; Up to 14 characters.
CAM CODE = ?code
DATE = ?date
DISSOLVE = *OFF|ON ; Changes from one scene file to the next smoothly.
SPEED = 0.2..2.8/0.2*0.2 ; Then 3 to 10 in whole steps.`,
MAINTENANCE:`
@M01 - 64 AUTO SETUP :: Runs the automatic black, white and level adjustments.
AUTO BLACK = !
AUTO WHITE = !
AUTO LEVEL = !
TEST = *OFF|SAW|10STEP
@M02 - 64 WHITE SHADING :: Evens out white level across the picture, separately for red, green and blue.
V SAW = RGB -99..99*0
V PARA = RGB -99..99*0
H SAW = RGB -99..99*0
H PARA = RGB -99..99*0
WHITE = RGB -99..99*0
@M03 - 64 BLACK SHADING :: Evens out black level across the picture.
V SAW = RGB -99..99*0
V PARA = RGB -99..99*0
H SAW = RGB -99..99*0
H PARA = RGB -99..99*0
BLK SET = RGB -99..99*0
BLACK = RGBM -99..99*0 ; The master value goes from -99.9 to 99.9.
MASTER GAIN = -6 dB|-3 dB|*0 dB|3 dB|6 dB|9 dB|12 dB
@M04 - 64 OHB MATRIX :: Turns the optical block's own colour matrix on or off.
OHB MATRIX = *ON|OFF
MATRIX = *ON|OFF
@M05 - 64 AUTO IRIS :: Sets how the automatic iris measures the picture and how bright it aims.
AUTO IRIS = ON|*OFF ; Can be changed only when a remote panel or control unit is connected.
WINDOW = *1|2|3|4|5|6 ; Six shapes for the area where light is measured. The manual shows them as drawings.
OVERRIDE = -99..99*0 ; Temporary change of up to two stops either way. Reads --- when off. Goes back to --- when the power goes off.
IRIS LEVEL = -99..99*0 ; Up to two stops either way.
APL RATIO = -99..99*65
IRIS GAIN = -99..99*0
IRIS CLOSE = ON|*OFF
@M06 - 65 LENS1 :: Iris display and automatic corrections for the lens.
F NO. DISP = *CONTROL|RETURN ; CONTROL shows the value the camera sends, RETURN the value the lens reports. With AUTO IRIS on, it always shows the lens value.
AF DISPLAY = ON|*OFF
ALAC = *AUTO|OFF ; Lens aberration correction. The status shows ACTIVE while correcting, WAIT while the lens starts up, and STOP if the lens does not support it.
ARIA = *AUTO|OFF ; Makes up for light lost at long zoom. The status works as for ALAC.
GAIN LIMIT = *OFF|${Array.from({length:19},(_,i)=>i+' dB').join('|')} ; ARIA: highest gain it may use. OFF means no limit.
@M07 - 65 LENS2 :: Lets a remote panel control zoom and focus.
REMOTE CONTROL = *OFF|ON ; Allows lens control from an MSU or RCP. Reads (OFF) when the lens does not support it.
CONTROL MODE = *ZOOM&FOCUS|FOCUS ; ZOOM&FOCUS: both from the panel, the lens demand does nothing. FOCUS: focus from the panel, zoom from the lens demand.
@M08 - 65 MIC GAIN :: Sets microphone gain. Works only in standalone use.
MIC1 = 20 dB|30 dB|40 dB|50 dB|*60 dB ; Shown only when the VOLUME ASSIGN page gives it to a knob.
MIC2 = 20 dB|30 dB|40 dB|50 dB|*60 dB ; Shown only when the VOLUME ASSIGN page gives it to a knob.
@M09 - 65 CALL/TALLY :: Decides what lights the tally, and protects the filter while on air.
CCU CALL = OFF|*ON ; Whether the tally lights for a call signal.
CAM CALL = *OFF|ON
FILTER DISC = *OFF|ON ; TALLY GUARD: prevents filter changes while the tally is lit.
@M10 U16 65 OUTPUT FORMAT :: Shows and sets the video format. With a control unit you only see CURRENT.
CURRENT = ?format ; The format in use.
RESOLUTION = 3840x2160|*1920x1080|1280x720 ; 3840x2160 needs the HZC-UHD9 software option.
FREQUENCY = 60.00P|*59.94P|50P|30P|29.97P|25P|24P|23.98P|59.94i|50i|29.97PsF|25PsF|24PsF|23.98PsF
OETF = *SDR|S-Log3|HLG ; Curve of the picture: normal, S-Log3 or HLG.
LOOK = *-----|Live|Mild|Natural ; Look of the HDR output. Reads ----- with SDR.
COLOR = *BT.709|BT.2020 ; Colour range. Always BT.709 with SDR.
60.00Hz = *DISABLE|ENABLE ; Allows the formats at exactly 60 Hz.
@M11 - 66 SYNC OUT :: Sets what the SYNC OUT connector carries.
OUTPUT = *HD-SYNC|SD-SYNC
V-PHASE = -999..999*0
H-PHASE = -999..999*0
@M12 U17 66 SDI OUT :: Sets what the SDI OUT and SDI I/O connectors carry.
SDI OUT = OFF|VF|*MAIN|RET|HD PROMPTER ; Camera picture, viewfinder picture, return video or HD prompter.
FORMAT = 4K/12G/HDR|4K/12G/SDR|4K/6G/HDR|4K/6G/SDR|HD/3G-A/HDR|HD/3G-A/SDR|HD/3G-B/HDR|HD/3G-B/SDR|*HD/1.5G/HDR|HD/1.5G/SDR|SD ; The manual gives this line no name. Page 78 shows which formats work together. 4K needs the software option and standalone use.
EMB AUDIO = *OFF|MIC|PGM ; Sound in the SDI signal. MIC is AUDIO IN CH1 and CH2. PGM is the program and intercom sound, and works only with VF or RET.
ASPECT = *SQ|EC ; SD picture. SQ squeezes 16:9 to 4:3, EC cuts off the sides.
SDI I/O = *VF OUT|HD PROMPTER OUT|HD TRUNK IN|HD RETURN IN|SD RETURN IN ; The prompter output and trunk input work with a control unit, the return inputs only in standalone use.
ASPECT = *SQ|EC ; Shown only with SD RETURN IN.
@M13 - 66 METADATA :: Adds lens information to the SDI signal.
LENS METADATA = ON|*OFF
@M14 - 66 TRUNK :: Settings for the trunk data line.
TRUNK = *ON|OFF
NETWORK TRUNK LINK = ?status
@M15 - 67 GENLOCK :: Shows and adjusts external sync.
REFERENCE = ?status ; Whether the camera is locked to a reference.
GENLOCK = *ENABLE|DISABLE ; Shown only when no control unit is connected.
STATUS = ?status
FORMAT = ?format
PHASE V = -1024..1023*0
PHASE H = -1700..1700*0
@M16 - 67 DATE :: Sets the clock and the way the date is written.
DATE/TIME = ?2023/10/31 08:32 ; Years 2000 to 2037. The value here is Sony's example.
DATE FORMAT = 1 Y/Mn/D|2 Mn/D|3 D/M/Y|4 D/M|*5 M/D/Y|6 M/D
@M17 - 67 BATTERY ALARM :: Sets the two voltages that trigger a battery warning.
BEFORE END = 11.5..17.0 V/0.1*11.5
END = 11.0..11.5 V/0.1*11.0
@M18 - 67 OTHERS :: Fan, colour bars and a few general switches.
FAN MODE = OFF|*AUTO1|AUTO2|MIN|MAX ; AUTO1 turns at normal speed, AUTO2 more slowly.
CAM BARS = ON|*OFF ; Reads (OFF) in 4K/HDR formats.
WHITE SETUP MODE = AWB|*A.LVL
STANDALONE PAINT SWITCH = *ENABLE|DISABLE ; With DISABLE, switches such as WHITE BAL do nothing even without a control unit or panel.
HD DOWNCONV FILTER = *1|2|3|4|1(V:0.3)|1(V:0.6) ; Filter used in standalone use when 4K is turned into HD.
TOP MENU LOCK = *OFF|LOCK ; Hides the TOP menu after the next start. The table on page 67 calls the second choice ON, page 37 LOCK.
REC TALLY = OFF|*ON ; Lights the tally while recording. Shown only in standalone use.
@M19 - 67 OPTION KEY :: Installs optional software from a USB drive.
IMPORT FROM USB = ! ; Reads the install key.
EFFECTIVE FUNCTION = ?option ; Shown only when an option is installed.
@M20 - 67 FIRMWARE :: Shows and updates the camera's own software.
VERSION = ?version ; Version, date and comments.
UPDATE FROM USB = ! ; Needs a file named hxcfz90_vx.xx.pkg in the main folder of the USB drive. Choose EXEC when READY TO INSTALL appears, and keep the camera on until it has finished.
EXPORT OSS LICENSE TO USB = ! ; Copies the open source licence text to a USB drive.`,
FILE:`
@F01 - 68 OPERATOR FILE :: Saves and loads the operator's own settings, including the customised USER menu.
IMPORT FROM USB = ! ; Loads an operator file from a USB drive.
EXPORT TO USB = ! ; Writes the current operator settings to a USB drive.
PRESET = ! ; Brings back the operator settings stored in the camera.
STORE PRESET FILE = ! ; Makes the current operator settings the new preset.
CLEAR PRESET FILE = ! ; Brings the stored operator settings back to the factory values.
@F02 - 68 SCENE FILE :: The same scene file functions as PAINT page P22.
1 TO 5 = ?files ; The page shows five files at a time.
STORE = ! ; Run STORE, then choose the file number.
01 = 1..32*1 ; File number.
STANDARD = ! ; Loads the standard picture settings.
IMPORT FROM USB = ! ; Loads 32 scene files from a USB drive.
EXPORT TO USB = ! ; Saves the camera's 32 scene files to a USB drive.
FILE ID = ?comment ; Up to 14 characters.
CAM CODE = ?code
DATE = ?date
DISSOLVE = *OFF|ON ; Changes from one scene file to the next smoothly.
SPEED = 0.2..2.8/0.2*0.2 ; Then 3 to 10 in whole steps.
@F03 - 68 REFERENCE :: Stores the reference file, which holds the camera's standard values.
STORE FILE = ! ; Saves the current settings as the reference.
STANDARD = ! ; Loads the reference file stored in the camera.
RESET REFERENCE FILE = ! ; Brings the reference file back to the factory values.
FACTORY RESET = ! ; Brings all settings back to the factory values.
IMPORT FROM USB = ! ; Loads a reference file from a USB drive.
EXPORT TO USB = ! ; Saves the reference file to a USB drive.
FILE ID = ?comment ; Up to 14 characters.
CAM CODE = ?code
DATE = ?date
@F04 - 69 LENS FILE :: Stores settings for each lens, including where the centre marker sits.
STORE FILE = ! ; Does not include the centre marker.
No. = 1..17*1 ; 1 to 16 are for non-serial lenses, 17 for a serial lens.
NAME = ?name ; Can be changed only for a non-serial lens.
LENGTH = *SHORT|FULL ; How much of the lens name is used to find the right file. SHORT leaves out parts that do not change the optics.
F NO = 1.0..3.4/0.1*1.7 ; Can be changed only for a non-serial lens. The camera writes F before the number.
CENTER MARKER H POS = -48..48*0 ; Higher moves the marker right.
CENTER MARKER V POS = -27..27*0 ; Higher moves the marker down.
CENTER MARKER STORE = !
IMPORT FROM USB = ! ; Loads a lens file from a USB drive.
EXPORT TO USB = ! ; Saves the lens file to a USB drive.
@F05 - 69 OHB FILE :: Stores offset values that belong to the image sensor.
STORE FILE = ! ; Does not need repeating, even if the sensor is taken off and refitted.
CLEAR OHB FILE = ! ; Brings the file back to the factory values.
@F06 - 69 MATRIX FILE :: Stores five colour matrix presets.
STORE FILE = ! ; CUSTOM PRESET MATRIX: choose the file number too.
1 TO 5 = ?files ; The five presets.
CLEAR ALL = ! ; Clears all five.
IMPORT FROM USB = ! ; Loads five presets from a USB drive.
EXPORT TO USB = ! ; Saves five presets to a USB drive.
FILE ID = ?comment ; Up to 14 characters.
CAM CODE = ?code
DATE = ?date
@F07 - 70 BOX CURSOR FILE :: The same as OPERATION page 11.
${[1,2,3,4,5,6,7,8,9,10].map(i=>i+': = ?name').join('\n')}
STORE = ! ; Stores the file name in the camera.
IMPORT FROM USB = ! ; Copies a box cursor file from a USB drive to the camera.
EXPORT TO USB = ! ; Copies a box cursor file from the camera to a USB drive.`,
DIAGNOSIS:`
@D01 - 71 OPTICAL CONDITION :: Shows the state of the fibre link with the control unit.
CCU>CAM = ?GREEN ; Can read GREEN, YELLOW, RED, NG or NO SIGNAL. NO SIGNAL means that no control unit is connected.
CAM>CCU = ?GREEN ; Can read GREEN, YELLOW, RED, NG or NO SIGNAL.
REFLECTION = ?OK ; Reads OK or NG, or -- without a control unit.
CABLE LENGTH = ?x.x km ; Length of the camera cable. Only with a control unit.
@D02 - 71 BOARD STATUS :: Shows whether each circuit board is working, and the total running time.
OHB = ?OK ; Reads OK or NG.
DPR = ?OK
SY = ?OK
PS = ?OK
HOURS METER = ?xxxx H ; Total working time.
@D03 U18 71 ROM VERSION :: Lists the software versions in the camera.
CAMERA APP = ?Vx.xx
OS = ?Vx.xx
UPDATER = ?Vx.xx
SY = ?Vx.xx
DPR = ?Vx.xx
FDU = ?Vx.xx
@D04 - 71 SERIAL NO. :: Shows the model, serial number and any installed options.
MODEL = ?xxxxxxx
NO. = ?xxxxxxx
EFFECTIVE FUNCTION = ?option ; Shown only if an option is installed.
@D05 - 71 POWER SUPPLY STATUS :: Shows how well power reaches the camera. Use it only as a guide, because it has a margin of error.
CABLE LENGTH = ?x.x km ; Measured by the control unit.
CABLE MARGIN = ?x m ; How much longer the cable may be. Only when the control unit supplies the power.
CAM INPUT VOLTAGE = ?% ; Voltage at the camera compared with what the control unit sends.
CAM CONSUMPTION = ?% ; Power the camera uses.
VF,LENS,DC-OUT = ?current ; Total current for the viewfinder, lens and DC OUT, and how close that is to the limit.`};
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

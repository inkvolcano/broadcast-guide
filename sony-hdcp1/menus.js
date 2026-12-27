/* Sony HDC-P1 menu tree, from manual pages 20 to 28. Shared by the guide and the menu simulator.
   @page USERno manualpage TITLE :: what the page is for
   ITEM = field & field ; note      field: a|*b|c (star = factory value), 0..100%*25 (range, unit, factory value), RGB range, ! (push to run), ?text (display only) */
const MENU_SRC={
OPERATION:`
@01 U03 20 VF DISPLAY :: Chooses which status texts appear in the viewfinder when the DISPLAY switch is at DISPLAY.
EX = *ON|OFF ; Shows EX while a lens extender is in use.
ZOOM = ON|*OFF ; Zoom position from 0 (wide) to 99 (telephoto).
DISP = *LEFT|RIGHT
FOCUS = ON|*OFF ; Works only with a serial lens.
ND = *ON|OFF ; Number of the ND filter in use.
CC = *ON|OFF ; Letter of the colour filter in use.
5600K = *ON|OFF ; Shows 5600K while that mode is on.
IRIS = *ON|OFF ; F value of the lens.
WHITE = ON|*OFF ; White balance memory in use: W:A, W:B or W:P.
GAIN = *ON|OFF ; Video gain in dB.
SHUTTER = *ON|OFF ; Shutter or ECS status.
BATT = ON|*OFF ; Input voltage.
MESSAGE = *ALL|AT|WRN|OFF ; ALL shows every message, WRN warnings and above, AT auto setup information and above.
@02 U04 21 VF MARKER :: Framing aids in the viewfinder: centre mark, safety zone and aspect ratio markers.
MARKER = ON|*OFF & *WHITE|BLACK|DOT ; Turns all markers on or off.
CENTER = ON|*OFF & *1|2|3|4 ; 1 is a full cross, 2 a full cross with a hole, 3 the centre only, 4 the centre with a hole.
SAFETY ZONE = ON|*OFF & 80.0%|*90.0%|92.5%|95.0%
EFFECT = ON|*OFF ; Shows (FOCUS) while INDICATOR of FOCUS ASSIST is on.
ASPECT = ON|*OFF & 16:9|15:9|14:9|13:9|*4:3
MASK = ON|*OFF & 0..15*12 ; Darkens the picture outside the aspect area.
SAFETY = ON|*OFF & 80.0%|*90.0%|92.5%|95.0% ; Safety marker for aspect mode. Shows (AREA) while AREA MARKER of FOCUS ASSIST is on.
@03 U01 21 VF DETAIL :: Sharpens edges in the viewfinder only, so you can see when focus is right.
VF DETAIL = ON|*OFF & 0..100%*25
CRISP = -99..99*0 ; Removes the finest parts of the detail signal.
FREQUENCY = *9M|14M|18M ; Changes which band of edges is sharpened.
FLICKER = ON|*OFF ; Makes the detail signal flicker so it is easier to spot.
AREA = *100%|70%|60%|50%|40% ; Limits where in the picture the detail signal appears.
ZOOM LINK = 0%|25%|50%|75%|*100% ; Detail level at full wide. The level then follows the zoom position.
COLOR DETAIL = ON|*OFF & *BLUE|RED|YELLOW ; Shows the detail signal in a colour. Useful on LCD screens.
PEAK COLOR = ON|*OFF ; Changes the colour where the detail signal is strongest.
CHROMA LEVEL = 100%|50%|*25%|0% ; Reduces colour in the viewfinder picture only.
@04 U02 21 FOCUS ASSIST :: A level indicator that shows how sharp a chosen area is.
INDICATOR = ON|*OFF ; Focus is best where the indicator reaches its highest level. Shows (EFFECT) while EFFECT of VF MARKER is on.
MODE = *BOX|B&W|COL & *BOTTOM|LEFT|TOP|RIGHT ; Type of indicator and where it sits.
LEVEL = 1|2|*3|4|5 & *QUICK|SMOOTH ; Brightness of the indicator, and how fast it reacts.
GAIN = 0..99*50 ; Sensitivity. Normally set automatically from the area size.
OFFSET = 0..99*50 ; Offset of the focus value. Normally set automatically.
AREA MARKER = ON|*OFF ; Shows the area being measured. Shows (ASPECT) while the aspect safety marker of VF MARKER is on.
SIZE = SMALL|*MIDDLE|LARGE ; If the area is too large it takes in the background too, and the reading drifts from the subject.
POSITION = LEFT|*CENTER|RIGHT
POSITION H = 0..99*50
POSITION V = 0..99*50
@05 U06 21 ZEBRA :: Stripes over parts of the viewfinder picture that reach a set video level.
ZEBRA = ON|*OFF & *1|2|1&2
ZEBRA1 LEVEL = 50..109%*70
WIDTH = 0..30%*10
ZEBRA2 = 50..109%*100
@06 U05 21 CURSOR :: A box or cross you can place anywhere in the viewfinder.
CURSOR = ON|*OFF & *WHITE|BLACK|DOT
BOX/CROSS = *BOX|CROSS
H POSITION = 0..99*50
V POSITION = 0..99*50
WIDTH = 0..99*50
HEIGHT = 0..99*50
@07 - 21 OPERATOR FILE :: Moves your operator settings to and from a Memory Stick Duo.
READ (MStCAM) = ! ; Reads the operator file from a Memory Stick Duo.
WRITE (CAMtMS) = ! ; Writes the current operator settings to a Memory Stick Duo.
PRESET = ! ; Returns the operator settings to the preset stored in the camera.
FILE ID = ?comment ; Up to 16 characters.
CAM CODE = ?code
DATE = ?date
@08 U07 22 LENS FILE :: Chooses the lens file and its centre marker position.
FILE = 1..17*1 ; 1 to 16 are for non-serial lenses, 17 for a serial lens.
Lens name = ?name ; Can be changed only for a non-serial lens. The manual gives no printed name for this line.
F-stop number = ?number ; Can be changed only for a non-serial lens. The manual gives no printed name for this line.
CENTER MARKER H POS = -20..20*0 ; Higher moves the marker right.
CENTER MARKER V POS = -20..20*0 ; Higher moves the marker down.
CENTER MARKER STORE = !`,
PAINT:`
@P01 - 22 SW STATUS :: One page to switch the main picture corrections on or off.
FLARE = *ON|OFF
GAMMA = *ON|OFF
BLK GAM = ON|*OFF
KNEE = *ON|OFF
WHT CLIP = *ON|OFF
DETAIL = *ON|OFF
LVL DEP = *ON|OFF
SKIN DTL = ON|*OFF
MATRIX = ON|*OFF
@P02 - 22 VIDEO LEVEL :: Sets white, black, flare and gamma for red, green and blue separately, with a master value where there is one.
WHITE = RGB -99..99*0 ; White has no master value.
BLACK = RGBM -99..99*0
FLARE = RGB -99..99*0
GAMMA = RGBM -99..99*0
V MOD = RGBM -99..99*0
FLARE SW = *ON|OFF
V MOD SW = *ON|OFF
D. SHAD = ON|*OFF ; Can be chosen only with a lens that supports dynamic shading.
TEST = *OFF|SAW|3STEP|10STEP
@P03 - 22 COLOR TEMP :: Sets white balance by colour temperature or by hand, turns on automatic tracking and sets the master gain.
WHITE = RGB -99..99*0
AUTO WHITE BALANCE = !
COLOR TEMP = 0..65535K/100*3200
BALANCE = -99..99*0
ATW = ON|*OFF
SPEED = 1|2|3|*4|5
MASTER = -3.0..12.0 dB/0.1*0
@P04 - 22 GAMMA :: Sets the gamma curve: level, coarse value and which table is used.
LEVEL = RGBM -99..99*0
COARSE = 0.35..0.90/0.05*0.45
TABLE = *STANDARD|HYPER & 1|2|3|4|*5|6|7 ; STANDARD: 1 like a camcorder, 2 gain x4.5, 3 gain x3.5, 4 like SMPTE-240M, 5 like ITU-R709, 6 gain x5.0, 7 x5.0-709. HYPER has 1 to 4: 325% or 460% down to 100%, then the same down to 109% (factory 4).
GAMMA = *ON|OFF
TEST = *OFF|SAW|3STEP|10STEP
@P05 - 22 BLACK GAMMA :: Adjusts gamma in the dark parts of the picture.
LEVEL = RGBM -99..99*0
RANGE = LOW|L.MID|H.MID|*HIGH & ON|*OFF
TEST = *OFF|SAW|3STEP|10STEP
@P06 - 22 SATURATION :: Sets colour strength, with a separate low key control.
SATURATION = -99..99*0 & ON|*OFF
LOW KEY SAT = -99..99*0
RANGE = LOW|L.MID|H.MID|*HIGH & ON|*OFF
TEST = *OFF|SAW|3STEP|10STEP
@P07 - 23 KNEE :: Sets the knee: where it starts, how steep it is, and whether it works automatically.
K POINT = RGBM -99..99*0
K SLOPE = RGBM -99..99*0
KNEE = *ON|OFF
KNEE MAX = ON|*OFF
KNEE SAT = -99..99*0 & ON|*OFF
AUTO KNEE = *OFF|AUTO
POINT LIMIT = -99..99*0
SLOPE = -99..99*0
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
@P08 - 23 WHITE CLIP :: Sets the level where white is clipped.
W CLIP = -99..99*0 & *ON|OFF
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
@P09 - 23 DETAIL 1 :: Main sharpness settings for the camera's output.
DETAIL = *ON|OFF
LEVEL = -99..99*0
LIMITER M = -99..99*0
LIMITER WHT = -99..99*0
LIMITER BLK = -99..99*0
CRISP = -99..99*0
LVL DEP = -99..99*0 & *ON|OFF
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
@P10 - 23 DETAIL 2 :: Further sharpness settings: ratio, frequency and knee aperture.
H/V RATIO = -99..99*0
FREQ = -99..99*0
MIX RATIO = -99..99*0
KNEE APT = -99..99*0 & ON|*OFF
ABS = ?mode ; Highlighted when values are shown as absolute numbers.
@P11 - 23 SD DETAIL 1 :: Edge sharpening of the SD output pictures.
SD DETAIL = *ON|OFF
LEVEL = -99..99*0
LIMITER M = -99..99*0
LIMITER WHT = -99..99*0
LIMITER BLK = -99..99*0
CRISPENING = -99..99*0
LEVEL DEP = -99..99*0
@P12 - 23 SD DETAIL 2 :: More settings for the edge sharpening of the SD output pictures.
H/V RATIO = -99..99*0
FREQUENCY = -99..99*0
DETAIL COMB = -99..99*0
@P13 - 23 SKIN DETAIL :: Controls detail separately in up to three chosen colour ranges, such as skin.
SKIN DTL = ON|*OFF
SKIN GATE = ON|*OFF ; Shows (MAT) while GATE of MULTI MATRIX is on.
AUTO HUE = !
PHASE = 0..359*0
WIDTH = 0..90*29
SAT = -99..99*-89
LEVEL = -99..99*0
ABS = ?mode ; Highlighted when values are shown as absolute numbers. Only LEVEL has absolute values here.
@P14 - 23 SD CROSS COLOR :: Reduces cross colour on the SD outputs.
CRS COL REDUCE = ON|*OFF
LEVEL = -99..99*0
CORING = -99..99*0
@P15 - 23 USER MATRIX :: Fine colour correction using six pairs of colour signals, or a ready-made matrix.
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
@P16 - 24 MULTI MATRIX :: Changes hue and saturation in any of 16 separate colour directions.
PHASE = *0|23|45|68|90|113|135|158|180|203|225|248|270|293|315|338 ; Pick the colour direction first, then set HUE and SAT for it.
HUE = -99..99*0
SAT = -99..99*0
ALL CLEAR = !
GATE = ON|*OFF ; Shows (SKN) while SKIN GATE of SKIN DETAIL is on.
MATRIX = ON|*OFF
PRESET = *ON|OFF & SMPTE-240M|*ITU-709|SMPTE-WIDE|NTSC|EBU|ITU-601 ; Shows -- and cannot be changed while MATRIX is off.
USER = ON|*OFF ; Shows -- and cannot be changed while MATRIX is off.
MULTI = ON|*OFF ; Shows -- and cannot be changed while MATRIX is off.
@P17 - 24 SHUTTER :: Sets the electronic shutter in steps, or the ECS frequency.
SHUTTER = ON|*OFF & *1/100|1/125|1/250|1/500|1/1000|1/2000 ; These steps are for 59.94i and 59.94P. 50i and 50P start at 1/60 in place of 1/100.
ECS FREQ = 60.00..4300 Hz/10*60.00 ; Range for 59.94i. 50i: 50.00 to 4700 Hz. 59.94P: 59.96 to 4600 Hz. 50P: 50.03 to 4600 Hz.
@P18 - 24 NOISE SUP :: Reduces noise in the picture.
NOISE SUP = 0..100%*0 & ON|*OFF
@P19 - 24 SCENE FILE :: Stores and recalls complete picture looks. The camera holds five.
1 = ! ; To recall a file, only choose its number.
2 = !
3 = !
4 = !
5 = !
STORE = ! ; Choose the file number first, then run STORE.
STANDARD = ! ; Loads the standard picture settings.
READ (MStCAM) = ! ; Loads five scene files from a Memory Stick Duo.
WRITE (CAMtMS) = ! ; Writes the five scene files to a Memory Stick Duo.
FILE ID = ?comment ; Up to 16 characters.
CAM CODE = ?code
DATE = ?date`,
MAINTENANCE:`
@M01 - 24 AUTO SETUP :: Runs the automatic black, white and level adjustments.
AUTO BLACK = !
AUTO WHITE = !
AUTO LEVEL = !
AUTO WHITE SHADING = !
AUTO BLACK SHADING = !
TEST = *OFF|SAW|3STEP|10STEP
@M02 - 24 WHITE SHADING :: Evens out white level across the picture, separately for red, green and blue.
V SAW = RGB -99..99*0
V PARA = RGB -99..99*0
H SAW = RGB -99..99*0
H PARA = RGB -99..99*0
WHITE = RGB -99..99*0
AUTO WHITE SHADING = !
WHITE SHAD MODE = RGB|*RB
@M03 - 24 BLACK SHADING :: Evens out black level across the picture.
V SAW = RGB -99..99*0
V PARA = RGB -99..99*0
H SAW = RGB -99..99*0
H PARA = RGB -99..99*0
BLK SET = RGB -99..99*0
BLACK = RGBM -99..99*0
MASTER GAIN = -3 dB|*0 dB|3 dB|6 dB|9 dB|12 dB
AUTO BLACK SHADING = !
@M04 - 25 OHB MATRIX :: Adjusts hue and saturation of the optical block's own matrix in 16 colour directions.
PHASE = *0|23|45|68|90|113|135|158|180|203|225|248|270|293|315|338 ; Pick the colour direction first, then set HUE and SAT for it.
HUE = -99..99*0
SAT = -99..99*0
ALL CLEAR = ! ; Clears HUE and SAT for every direction.
OHB MATRIX = ON|*OFF
MATRIX = ON|*OFF
@M05 - 25 AUTO IRIS :: Sets how the automatic iris measures the picture and how bright it aims.
AUTO IRIS = ON|*OFF
WINDOW = *1|2|3|4|5|6 ; Six shapes for the area where light is measured. The manual shows them as drawings.
OVERRIDE = -99..99*0 ; Shifts the auto iris level by up to 2 stops either way. --- is off. It goes back to --- when the power goes off.
IRIS LEVEL = -99..99*0 ; Up to 4 stops either way.
APL RATIO = -99..99*65
IRIS GAIN = -99..99*0
IRIS CLOSE = ON|*OFF
@M06 U11 25 TALLY :: Turns the two tally lamps and the battery alarm on or off.
FRONT TALLY = *OFF|LOW|HIGH ; The front lamp stays dark while the battery alarm is working.
REAR TALLY = OFF|*ON ; OFF also turns the battery alarm off.
BATTERY ALARM = OFF|*ON ; The rear tally lamp then warns of a low battery. The front tally lamp goes out while the alarm works.
@M07 U08 25 OUTPUT FORMAT :: Chooses the video format. A change works only after you turn the camera off and on.
CURRENT = ?format ; The format in use now.
[1080] = 59.94i|50i ; Turn the camera off after a change. It starts in the new format.
[720] = 59.94P|50P ; Turn the camera off after a change. It starts in the new format.
@M08 U10 25 DOWN CONVERTER :: Settings for turning the HD picture into SD.
SD ASPECT = EC|*SQ
CENTER LOCK = *ON|OFF ; Fixed at ON while SD ASPECT is SQ.
CROP POSITION = -99..99*0 ; Fixed at 0 while SD ASPECT is SQ.
H INTERPOLATION = *A|B|C|D|E
V INTERPOLATION = *A|B|C|D|E
@M09 - 25 VBS OUT :: Level settings of the analog VBS output.
GAIN = -127..127*0
CHROMA = *ON|OFF
CHROMA LEVEL = -127..127*0
SETUP = ON|*OFF ; Shown only with a 59.94 format.
@M10 U09 25 SDI OUT :: Chooses HD or SD for both SDI connectors together.
OUTPUT = *HD-SDI|SD-SDI ; SDI 1 and SDI 2 always have the same setting.
@M11 - 25 IMAGE INVERTER :: Flips the picture.
H MIRROR = ON|*OFF
V MIRROR = ON|*OFF
DELAY MODE = ON|*OFF
@M12 - 25 GENLOCK :: Shows and adjusts external sync.
GENLOCK = DISABLE|*ENABLE
STATUS = ?status
FORMAT = ?format
PHASE V = -1024..1023*0
PHASE H = -1683..1683*0
@M13 - 26 DATE :: Sets the clock. The date style is on the OTHERS 2 page.
DATE/TIME = ?date and time
@M14 - 26 BATTERY ALARM :: Sets the two voltages that trigger a battery warning.
BEFORE END = 11.5..17.0 V/0.1*11.5
END = 11.0..11.5 V/0.1*11.0
BATTERY ALARM = *ON|OFF ; The front tally lamp goes out while the alarm works. OFF turns the alarm off.
@M15 - 26 TCP/IP SETTING :: Network address of the camera.
IP ADDRESS = ?0.0.0.0 ; Each part goes from 0 to 255. The factory value is 0.0.0.0.
SUBNET MASK = ?0.0.0.0 ; Each part goes from 0 to 255. The factory value is 0.0.0.0.
DEFAULT GATEWAY = ?0.0.0.0 ; Set it only if your network needs it. The factory value is 0.0.0.0.
SET = ! ; The camera asks SET OK? Push the knob again to save this page.
@M16 - 26 LAN SETTINGS :: How the LAN connector talks to the network.
AUTO NEGOTIATION = *ON|OFF ; ON sets speed and duplex by itself. Set it to OFF if the other device does not support this.
CONNECTION SPEED = 10M|*100M ; Set it by hand when AUTO NEGOTIATION is off.
DUPLEX MODE = HALF|*FULL ; Set it by hand when AUTO NEGOTIATION is off.
AUTO MDI/MDIX = *ON|OFF ; Finds the cable polarity by itself. Works only with AUTO NEGOTIATION on.
MDI/MDIX = *MDI|MDIX ; Cable polarity, set by hand when one of the automatic settings is off.
SET = ! ; The camera asks SET OK? Push the knob again to save this page.
@M17 - 26 CNS SETTINGS :: Chooses how a remote panel or master setup unit reaches the camera.
CNS MODE = *LEGACY|BRIDGE|MCS ; LEGACY uses the REMOTE connector. BRIDGE links one camera to one device over the LAN. MCS is for several cameras on a network. Turn every device in the system off and on after a change.
CCU NO = 0..96*0 ; Camera number, 1 to 96, for MCS mode. It must differ from every other CCU number in the system.
MASTER IP ADDRESS = ?0.0.0.0 ; Address of the master device in MCS mode. The factory value is 0.0.0.0.
SET = ! ; The camera asks SET OK? Push the knob again to save this page.
@M18 - 26 NETWORK RESET :: Returns pages M15, M16 and M17 to their first state.
NETWORK ALL RESET = ! ; The camera asks RESET OK? Push the knob again to reset.
@M19 - 26 COLOR BARS :: Turns colour bars on and chooses their type.
BARS = ON|*OFF
HD BARS = *BAR 16:9 (100%)|BAR 16:9 (75%)|MF-ARIB (75%)|MF-ARIB (100%)|MF-ARIB (+I)|MF-SMPTE (-I, Q)
SD BARS = *DISABLE|SMPTE|EIA (EBU)|FULL|95%|NTSC 100% (PAL 100%)|Y/C-RAMP|Y-RAMP
@M20 - 26 OTHERS 1 :: Fan, detail and white balance options.
FAN MODE = OFF|*AUTO1|AUTO2|MIN|MAX ; AUTO1 turns at normal speed, AUTO2 more slowly. With OFF the camera may get hotter inside.
V DTL CREATION = NAM|G|R+G|*Y
DTL H/V MODE = *H/V|V only
TEST2 MODE = *3STEP|10STEP
WHITE SETUP MODE = AWB|*A.LVL
ALAC = *AUTO|OFF ; Automatic lens aberration compensation. The status shows ACTIVE while compensating, WAIT while the lens starts up, and STOP if the lens does not support it.
@M21 - 26 OTHERS 2 :: Date style, white balance memory and iris display.
DATE TYPE = 1 Y/Mn/D|2 Mn/D|3 D/M/Y|4 D/M|*5 M/D/Y|6 M/D ; Mn is the month as a number, M as letters.
FILTER WHT MEM = ON|*OFF ; Keeps a separate white balance memory for each CC filter position.
F NO. DISP = *CONTROL|RETURN ; What the panel shows with auto iris off. CONTROL is the value the camera sends, RETURN the value the lens reports.
@M22 - 27 OPTION KEY :: Installs optional software from a Memory Stick Duo.
READ (MStCAM) = ! ; Reads the install key.
INSTALLED OPTION = ?option ; Names of the installed options.`,
FILE:`
@F01 - 27 OPERATOR FILE :: Saves and loads the operator's own settings, including the customised USER menu.
READ (MStCAM) = ! ; Reads the operator file from a Memory Stick Duo.
WRITE (CAMtMS) = ! ; Writes the current operator settings to a Memory Stick Duo.
PRESET = ! ; Returns the operator settings to the preset stored in the camera.
STORE PRESET FILE = ! ; Makes the current operator settings the new preset.
FILE ID = ?comment ; Up to 16 characters.
CAM CODE = ?code
DATE = ?date
@F02 - 27 SCENE FILE :: The same scene file functions as PAINT page P19.
1 = ! ; To recall a file, only choose its number.
2 = !
3 = !
4 = !
5 = !
STORE = ! ; Choose the file number first, then run STORE.
STANDARD = ! ; Loads the standard picture settings.
READ (MStCAM) = ! ; Loads five scene files from a Memory Stick Duo.
WRITE (CAMtMS) = ! ; Writes the five scene files to a Memory Stick Duo.
FILE ID = ?comment ; Up to 16 characters.
CAM CODE = ?code
DATE = ?date
@F03 - 27 REFERENCE :: Stores the reference file, which holds the camera's standard values.
STORE FILE = ! ; Saves the current settings as the reference.
STANDARD = ! ; Loads the standard values from the reference file.
ALL PRESET = ! ; Brings back the factory reference file.
READ (MStCAM) = ! ; Loads the reference file from a Memory Stick Duo.
WRITE (CAMtMS) = ! ; Writes the reference settings to a Memory Stick Duo.
FILE ID = ?comment ; Up to 16 characters.
CAM CODE = ?code
DATE = ?date
@F04 - 28 LENS FILE :: Chooses the lens file and sets where the centre marker sits.
STORE FILE = !
NO. = 1..17*1 ; 1 to 16 are for non-serial lenses, 17 for a serial lens.
NAME = ?name ; Can be changed only for a non-serial lens.
F NO = 1.0..3.4/0.1*1.7 ; F-stop of the lens. Can be changed only for a non-serial lens.
CENTER MARKER H POS = -20..20*0 ; Higher moves the marker right.
CENTER MARKER V POS = -20..20*0 ; Higher moves the marker down.
CENTER MARKER STORE = !
@F05 - 28 OHB FILE :: Stores offset values that belong to the image sensor block.
STORE FILE = ! ; Saves the offset values of this sensor block. You don't need to do it again after the block is refitted.
@F06 - 28 FILE CLEAR :: Clears stored settings and shading data.
PRESET OPERATOR = !
REFERENCE (ALL) = !
10 SEC CLEAR = ON|*OFF ; When on, holding the knob on an item for another 10 seconds also sets the reference file for it back to the factory value.
OHB WHITE SHADE (ALL) = !
OHB BLACK SHADE = !
OHB ND OFFSET = !
OHB MATRIX = !
M.S. FORMAT = ! ; Formats a Memory Stick Duo. This erases it.`,
DIAGNOSIS:`
@D01 - 28 BOARD STATUS :: Shows whether each circuit board is working.
OHB = ?OK or NG
DPR = ?OK or NG
AT = ?OK or NG
IF = ?OK or NG
@D02 - 28 PLD VERSION :: Lists the PLD versions in the camera.
TG = ?Vx.xx R IT
AT = ?Vx.xx
IF = ?Vx.xx
DPR1 = ?Vx.xx
DPR2 = ?Vx.xx
@D03 U12 28 ROM VERSION :: Lists the software versions in the camera.
AT = ?Vx.xx
IF = ?Vx.xx
@D04 - 28 NET STATUS 1 :: Shows the state of the network link.
NETWORK = ?OK, NG or -- ; -- means the camera is not connected to a network device.
LINK CONDITION = ?(DOWN) or (UP)
CONNECTION SPEED = ?10M or 100M
DUPLEX MODE = ?HALF or FULL
MDI/MDIX = ?MDI or MDIX
MAC ADDRESS = ?xx-xx-xx-xx-xx-xx
@D05 - 28 NET STATUS 2 :: Shows the network address in use.
IP ADDRESS = ?x.x.x.x
SUBNET MASK = ?x.x.x.x
DEFAULT GATEWAY = ?x.x.x.x
@D06 - 28 SERIAL NO. :: Shows the model and serial number.
MODEL = ?HDC-P1
NO = ?Serial No.`};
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

/* Sony HDCU3100 menu and status screens, from manual pages 9 to 30. Shared by the guide and the menu simulator.
   @page manualpage TITLE :: what the page is for
   ITEM = field & field ; note      > in front: indented under the line above.
   field: a|*b|c (star = factory value), 0..100%/1*25 (range, unit, step, factory value), ! (press to run), ?text (display only), - (heading, no value), ip (address) */
const MENU_SRC={
'SYSTEM CONFIG':`
@S01 16 CAMERA I/F :: Connection with the camera, and test pictures.
CABLE TYPE = ?FIBER CAMERA CABLE ; Type of cable to the camera.
FIBER TRANSMIT RATE = *HIGH|HD ; Speed over the fibre cable. HIGH is for the HDC2000 series, HD for the HSC300RF and HSC100RF.
OPTICAL SIGNAL = ON|*OFF ; Turns the light signal from this unit to the camera on or off.
BARS = *OFF|ON ; Colour bars.
TEST = *OFF|TEST1|TEST2 ; Test signal (TEST SAW).
START UP VIDEO SIGNAL = *BARS|GRAY ; Picture that goes out after power-on, until the camera is connected.
@S02 16 VIDEO I/O :: Chooses for each of the four SDI-I/O connectors if it is an input or an output, and its job.
SDI-I/O 1 = -
>I/O = IN|*OUT ; Makes this connector an input or an output.
>SIGNAL = sig1 ; Job of the connector. The choices follow I/O above.
SDI-I/O 2 = -
>I/O = IN|*OUT ; Makes this connector an input or an output.
>SIGNAL = sig2 ; Job of the connector. The choices follow I/O above.
SDI-I/O 3 = -
>I/O = IN|*OUT ; Makes this connector an input or an output.
>SIGNAL = sig3 ; Job of the connector. The choices follow I/O above.
SDI-I/O 4 = -
>I/O = IN|*OUT ; Makes this connector an input or an output.
>SIGNAL = sig4 ; Job of the connector. The choices follow I/O above.
@S03 17 REAR I/F :: Jobs of some connectors at the rear.
CHARACTER/AES-EBU = *CHARACTER|AES-EBU ; Job of this connector: a composite picture with text, or digital sound.
PROMPTER2/VBS-RET = *ENABLE|DISABLE ; ENABLE makes it an input for a second teleprompter or an analog return picture. DISABLE passes on the signal of PROMPTER 1. If you then leave the connector empty, put a 75-ohm terminator on it.
MIC/WF REMOTE = *MIC REMOTE|WF REMOTE ; Job of pins 36 to 43 of the 50-pin connector.
REAR PREVIEW = *MOMENTARY|TOGGLE ; How the rear preview output works.
@S04 17 GENLOCK :: Locks this unit to an external reference signal and sets the timing.
REFERENCE = ? ; Shows NOT DETECTED, EXT IN or the format of the reference signal.
LOCK STATUS = ? ; Shows LOCKED or NOT LOCKED.
GENLOCK MODE = HD|*SD ; Type of reference signal.
10F BB = *OFF|ON ; Uses the 10 Field ID of the reference signal. Only with GENLOCK MODE at SD and SYSTEM on page S05 at 1.001(525).
H-PHASE STEP = -8.29..9.48 µsec/.01*0.00 ; Horizontal timing in steps. With GENLOCK MODE at HD the range is -3.01 to 3.45 µsec.
H-PHASE COARSE = -99..99*0 ; Horizontal timing, fine adjustment.
V-PHASE = 0..7*0 ; Vertical timing in lines.
SYNC OUT SELECT = *SD SYNC|HD SYNC ; Signal of the sync output.
@S05 18 MULTI FORMAT :: Sets the video format of the whole camera system.
SYSTEM = *1.001(525)|1.000(625) ; 1.001 is for 59.94, 29.97 and 23.98. 1.000 is for 50, 25 and 24.
CAMERA FORMAT = 1080/59.94P|*1080/59.94I|1080/29.97PsF|1080/23.98PsF|720/59.94P|1080/59.94I (RGB444)|1080/29.97PsF (RGB444)|1080/23.98PsF (RGB444)|1080/59.94I(2x)|720/59.94I(2x) ; Format of the system. With FIBER TRANSMIT RATE at HD only 1080/59.94I, 1080/29.97PsF, 1080/23.98PsF and 720/59.94P work. With SYSTEM at 1.000(625) the choices are the 50, 25 and 24 formats, and the factory value is 1080/50I.
BIT DEPTH = 10BIT|12BIT ; Bit depth of the RGB 4:4:4 output. You can set it only with an RGB444 format. The manual marks no factory value.
FRAME CONVERT DELAY = 0.8|1.2|*1.6 ; Picture delay with 2-3 pulldown, in frames at 23.98PsF. Only with SYSTEM at 1.001(525).
HD-SD DELAY = *LINE|FRAME ; Timing of the SD signal made from HD. LINE is 90H and FRAME is 1 frame. With a 720 format it is 120H and 2 frames.
@S06 18 OUTPUT FORMAT1 :: Format of the four SDI OUT connectors, and text in the picture.
SDI-OUT1 = -
>MONITOR = ?C ; C means no text in the picture. This connector is always at C.
>FORMAT = fmt ; Format of the signal on this connector. The choices follow CAMERA FORMAT on page S05 and FIBER TRANSMIT RATE on page S01.
>OETF = *SDR ; Gamma curve of the picture. SDR is the only choice in the manual.
>COLOR = BT709 ; Colour space of the picture. BT709 is the only choice in the manual.
SDI-OUT2 = -
>MONITOR = ?C ; C means no text in the picture. This connector is always at C.
>FORMAT = fmt ; Format of the signal on this connector. The choices follow CAMERA FORMAT on page S05 and FIBER TRANSMIT RATE on page S01.
>OETF = *SDR ; Gamma curve of the picture. SDR is the only choice in the manual.
>COLOR = BT709 ; Colour space of the picture. BT709 is the only choice in the manual.
SDI-OUT3 = -
>MONITOR = *C|M ; C is without text, M puts text in the picture.
>FORMAT = fmt ; Format of the signal on this connector. The choices follow CAMERA FORMAT on page S05 and FIBER TRANSMIT RATE on page S01.
>OETF = *SDR ; Gamma curve of the picture. SDR is the only choice in the manual.
>COLOR = BT709 ; Colour space of the picture. BT709 is the only choice in the manual.
SDI-OUT4 = -
>MONITOR = C|M ; C is without text, M puts text in the picture. With C you do not see the menu any more. Hold the DISP/MENU lever at MENU for 3 seconds to bring it back. The manual marks no factory value.
>FORMAT = fmt ; Format of the signal on this connector. The choices follow CAMERA FORMAT on page S05 and FIBER TRANSMIT RATE on page S01.
>OETF = *SDR ; Gamma curve of the picture. SDR is the only choice in the manual.
>COLOR = BT709 ; Colour space of the picture. BT709 is the only choice in the manual.
@S07 19 OUTPUT FORMAT2 :: Format of the SDI-I/O connectors that work as outputs.
SDI-I/O1 = -
>MONITOR = ?C ; C means no text in the picture. This connector is always at C.
>FORMAT = fmt ; Format of the signal on this connector. The choices follow CAMERA FORMAT on page S05 and FIBER TRANSMIT RATE on page S01.
>OETF = *SDR ; Gamma curve of the picture. SDR is the only choice in the manual.
>COLOR = BT709 ; Colour space of the picture. BT709 is the only choice in the manual.
SDI-I/O2 = -
>MONITOR = ?C ; C means no text in the picture. This connector is always at C.
>FORMAT = fmt ; Format of the signal on this connector. The choices follow CAMERA FORMAT on page S05 and FIBER TRANSMIT RATE on page S01.
>OETF = *SDR ; Gamma curve of the picture. SDR is the only choice in the manual.
>COLOR = BT709 ; Colour space of the picture. BT709 is the only choice in the manual.
SDI-I/O3 = -
>MONITOR = ?C ; C means no text in the picture. This connector is always at C.
>FORMAT = fmt ; Format of the signal on this connector. The choices follow CAMERA FORMAT on page S05 and FIBER TRANSMIT RATE on page S01.
>OETF = *SDR ; Gamma curve of the picture. SDR is the only choice in the manual.
>COLOR = BT709 ; Colour space of the picture. BT709 is the only choice in the manual.
SDI-I/O4 = -
>MONITOR = ?C ; C means no text in the picture. This connector is always at C.
>FORMAT = fmt ; Format of the signal on this connector. The choices follow CAMERA FORMAT on page S05 and FIBER TRANSMIT RATE on page S01.
>OETF = *SDR ; Gamma curve of the picture. SDR is the only choice in the manual.
>COLOR = BT709 ; Colour space of the picture. BT709 is the only choice in the manual.
@S08 20 RETURN SETUP :: Chooses the connector for each return picture.
RETURN SELECT = -
>1 = *SDI-RET1|SDI-RET2|SDI-RET3|SDI-RET4|SDI-I/O1|SDI-I/O2|SDI-I/O3|SDI-I/O4|VBS-RET ; Connector that gives return picture 1.
>2 = SDI-RET1|*SDI-RET2|SDI-RET3|SDI-RET4|SDI-I/O1|SDI-I/O2|SDI-I/O3|SDI-I/O4|VBS-RET ; Connector that gives return picture 2.
>3 = SDI-RET1|SDI-RET2|*SDI-RET3|SDI-RET4|SDI-I/O1|SDI-I/O2|SDI-I/O3|SDI-I/O4|VBS-RET ; Connector that gives return picture 3.
>4 = SDI-RET1|SDI-RET2|SDI-RET3|*SDI-RET4|SDI-I/O1|SDI-I/O2|SDI-I/O3|SDI-I/O4|VBS-RET ; Connector that gives return picture 4.
FRAME SYNCHRONIZER = *OFF|ON ; Frame synchroniser for the return pictures.
VBS ASPECT = SQUEEZE|LETTER BOX|*EDGE CROP ; How the analog return picture fits.
@S09 20 RETURN FORMAT1 :: Tells the unit which format comes in at each SDI RET connector.
SDI-RET = -
>1 = 1080/59.94P|1080/50P|*1080/59.94I(PsF)|1080/50I(PsF)|1080/23.98PsF|1080/24PsF|720/59.94P|720/50P|525/59.94I(PsF)|625/50I(PsF) ; Format of the return picture on SDI RET 1. For an SD format you also choose SQUEEZE, LETTER BOX or EDGE CROP (factory).
>2 = 1080/59.94P|1080/50P|*1080/59.94I(PsF)|1080/50I(PsF)|1080/23.98PsF|1080/24PsF|720/59.94P|720/50P|525/59.94I(PsF)|625/50I(PsF) ; Format of the return picture on SDI RET 2. For an SD format you also choose SQUEEZE, LETTER BOX or EDGE CROP (factory).
>3 = 1080/59.94P|1080/50P|*1080/59.94I(PsF)|1080/50I(PsF)|1080/23.98PsF|1080/24PsF|720/59.94P|720/50P|525/59.94I(PsF)|625/50I(PsF) ; Format of the return picture on SDI RET 3. For an SD format you also choose SQUEEZE, LETTER BOX or EDGE CROP (factory).
>4 = 1080/59.94P|1080/50P|*1080/59.94I(PsF)|1080/50I(PsF)|1080/23.98PsF|1080/24PsF|720/59.94P|720/50P|525/59.94I(PsF)|625/50I(PsF) ; Format of the return picture on SDI RET 4. For an SD format you also choose SQUEEZE, LETTER BOX or EDGE CROP (factory).
@S10 20 RETURN FORMAT2 :: Tells the unit which format comes in at each SDI-I/O connector that works as an input.
SDI-I/O = -
>1 = 1080/59.94P|1080/50P|*1080/59.94I(PsF)|1080/50I(PsF)|1080/23.98PsF|1080/24PsF|720/59.94P|720/50P|525/59.94I(PsF)|625/50I(PsF) ; Format of the return picture on SDI I/O 1. For an SD format you also choose SQUEEZE, LETTER BOX or EDGE CROP (factory).
>2 = 1080/59.94P|1080/50P|*1080/59.94I(PsF)|1080/50I(PsF)|1080/23.98PsF|1080/24PsF|720/59.94P|720/50P|525/59.94I(PsF)|625/50I(PsF) ; Format of the return picture on SDI I/O 2. For an SD format you also choose SQUEEZE, LETTER BOX or EDGE CROP (factory).
>3 = 1080/59.94P|1080/50P|*1080/59.94I(PsF)|1080/50I(PsF)|1080/23.98PsF|1080/24PsF|720/59.94P|720/50P|525/59.94I(PsF)|625/50I(PsF) ; Format of the return picture on SDI I/O 3. For an SD format you also choose SQUEEZE, LETTER BOX or EDGE CROP (factory).
>4 = 1080/59.94P|1080/50P|*1080/59.94I(PsF)|1080/50I(PsF)|1080/23.98PsF|1080/24PsF|720/59.94P|720/50P|525/59.94I(PsF)|625/50I(PsF) ; Format of the return picture on SDI I/O 4. For an SD format you also choose SQUEEZE, LETTER BOX or EDGE CROP (factory).`,
'VIDEO/MONITOR':`
@V01 23 COLOR BAR :: Chooses the colour bars for the HD and SD outputs.
4K/HD-BAR SELECT = *BAR 16:9(100%)|BAR 16:9(75%)|SMPTE 16:9(BLACK)|SMPTE 16:9(-I/Q)|BAR 4:3(100%)|BAR 4:3(75%)|SMPTE 4:3(BLACK)|SMPTE 4:3(-I/Q)|MF-ARIB(75%)|MF-ARIB(100%)|MF-ARIB(+I)|MF-SMPTE(-I,Q)|MF-SMPTE(75%,Q)|MF-SMPTE(100%,Q)|MF-SMPTE(+I,Q)|HD-CUSTOM|SDI CHECK FIELD|Y-RAMP|Y/C-RAMP|HD-CUSTOM2 ; Type of colour bars on the HD outputs.
MF-CB = *MODIFY|EVEN ; Width of the stripes in the multi-format bars. MODIFY keeps the colours clean when the sides are cut off for 4:3. EVEN follows the standard.
SLOPE = *WIDE|NARROW ; WIDE does not limit the colour band. NARROW limits it to prevent ringing.
SD = -
>SOURCE = 4K/HD BAR|*SD BAR ; Makes the SD bars from the HD bars, or uses the SD bars below.
>SELECT = *SMPTE|EIA|FULL|95%|NTSC100%|Y/C-RAMP|Y-RAMP ; Type of SD colour bars. With SYSTEM at 1.000(625), NTSC100% becomes PAL100%.
BAR-CHARACTER = ON|*OFF ; Shows your text in the colour bars. You write it on page V02.
MOVING SYMBOL = ON|*OFF ; A moving symbol in the colour bars.
>TYPE = 0|1|2 ; Type of symbol. The manual marks no factory value.
>SIZE = *SMALL|LARGE
@V02 23 BAR CHARACTER :: Text that appears in the colour bars, such as the camera name.
BAR CHARACTER = ? ; Text lines 1 to 16. Press the knob to get a cursor and a list of letters. Turn to a letter and press. INS adds a space, DEL deletes, RET goes back, END stores the text and ESC cancels.
ALL CLEAR = ! ; Clears all the text.
@V03 23 DOWNCONVERT :: How the wide HD picture fits on the SD outputs.
SD ASPECT = SQUEEZE|*EDGE CROP|LETTER BOX ; Squeeze the picture, cut off the sides, or show all of it with black bars.
NTSC SETUP = *7.5|0 & ?IRE ; Setup level of the NTSC signal.
@V04 24 MONITOR :: Text brightness, level marks and frame markers in the monitor picture.
CHARACTER LEVEL = 1|2|3|4|*5 ; Brightness of the menu text.
LEVEL GATE = *OFF|1&2|1|2 ; Marks parts of the picture within a level range. Without a camera it shows (---).
>Y-LEVEL1 MIN = 0..108%*49 ; Lowest level of gate 1.
>MAX = 0..108%*61 ; Highest level of gate 1.
>LEVEL = -99..99*-25 ; Strength of the zebra in gate 1.
>Y-LEVEL2 MIN = 0..108%*74 ; Lowest level of gate 2.
>MAX = 0..108%*108 ; Highest level of gate 2.
>LEVEL = -99..99*-25 ; Strength of the zebra in gate 2.
GATE MARKER = *OFF|ON ; Zebra over the area that the camera detects, such as skin tones. Without a camera it shows (---).
>LEVEL = -99..99*0 ; Strength of that zebra.
ASPECT MARKER = *OFF|ON ; Frame marker.
>SELECT = *4:3|13:9|14:9|EU VISTA|VISTA|CINEMA|FOLLOW DC ; Shape of the marker.
MODULATION ON/OFF = *OFF|ON ; Changes the picture outside the marker.
MODULATION LEVEL = -99..99*0 ; Level of that area.
@V05 24 SPIRIT LEVEL :: Spirit level in the picture. The camera needs a lens with serial communication.
INDICATOR = *OFF|ON ; Without such a camera and lens it shows ---.
REVERSE = *OFF|ON ; Turning direction of the indicator.
H POSITION = 0..99*50 ; Place from left to right.
V POSITION = 0..99*50 ; Place from top to bottom.
@V06 25 DISPLAY :: Chooses which texts appear on the camera settings screen.
MESSAGE = *ALL|WARNING|OFF ; Which messages appear: all, warnings and menu messages, or menu messages only.
CAMERA = *ON|OFF ; Shows the camera model.
LENS FILE = *ON|OFF ; Shows the lens file name.
MASTER GAIN = *ON|OFF ; Shows the gain.
>MODE = *STEP GAIN|MASTER WHITE|F DROP GAIN|TOTAL GAIN ; Which gain you see. TOTAL GAIN adds the others together.
>MASTER WHITE IND = *ON|OFF ; Shows if master white gain is on.
SHUTTER = *ON|OFF ; Shows the shutter speed or ECS frequency.
ND FILTER = *ON|OFF ; Shows the ND filter.
CC FILTER = *ON|OFF ; Shows the colour filter.
IRIS = *ON|OFF ; Shows the lens opening.
EXTENDER = *ON|OFF ; Shows the lens or digital extender.
F DROP IND = *ON|OFF ; Shows when an F drop occurs.
MIC = *ON|OFF ; Shows when the camera microphone is on.`,
'AUDIO/INTERCOM':`
@A01 25 MIC GAIN :: Gain of the microphones on the camera.
CAM MIC GAIN = -
>CH1 = 20|30|40|50|*60 & ?dB ; Choose it for your microphone. Without a camera it shows (---).
>CH2 = 20|30|40|50|*60 & ?dB ; Choose it for your microphone. Without a camera it shows (---).
@A02 25 AUDIO OUT :: Sets the audio outputs that carry the camera's microphones.
DELAY = 0|5|11|16|21|27|32|37|43|48|53|59|64|69|75|80 & ?ms ; Delay of the camera's microphone sound. The manual marks no factory value.
AES/EBU OUT = *MIC1/2|AES/EBU ; Camera sound on the digital output: MIC 1 and 2, or the digital input of the camera.
ANALOG OUT = *MIC1/2|AES/EBU ; Camera sound on the analog outputs: MIC 1 and 2, or the digital input of the camera.
CH1: LEVEL = -20|*0|+4 & ?dBu ; Output level of AUDIO OUT CH1.
CH1: ADJUST = -99..99*0 ; Fine setting for CH1.
CH2: LEVEL = -20|*0|+4 & ?dBu ; Output level of AUDIO OUT CH2.
CH2: ADJUST = -99..99*0 ; Fine setting for CH2.
@A03 26 INTERCOM :: Matches this unit to the intercom system in the building or truck.
INTERCOM CH = 1CH(PROD)|*2CH(PROD&ENG) ; Number of intercom channels.
PRODUCER INTERFACE = CLEAR COM|*4WIRE|RTS ; Type of intercom system on the producer line.
>SIDETONE CANCEL = -99..99*0 ; Reduces your own voice on the producer line. For CLEAR COM or RTS only.
>TERMINATION = *OFF|ON ; ON adds 200 ohms. For CLEAR COM or RTS only.
ENGINEER INTERFACE = CLEAR COM|*4WIRE|RTS ; Type of intercom system on the engineer line.
>SIDETONE CANCEL = 0..99*0 ; Reduces your own voice on the engineer line. For CLEAR COM or RTS only.
>TERMINATION = *OFF|ON ; ON adds 200 ohms. For CLEAR COM or RTS only.
PGM1 INPUT LEVEL = -20|*0|+4 & ?dBu ; Level of program audio input 1.
PGM2 INPUT LEVEL = -20|*0|+4 & ?dBu ; Level of program audio input 2.
@A04 26 FRONT INTERCOM :: Settings for the headset on the front panel.
MIC/PGM = ? ; Shows the position of the MIC/PGM switch: (PGM ON), (MIC OFF) or (MIC ON).
I/F = ? ; Shows the position of the INTERCOM switch: (PROD), (ENG) or (PRIV).
INTERCOM MIC = *DYNAMIC|ECM|CARBON ; Type of headset microphone. CARBON gives power and 20 dB gain, ECM gives power and 40 dB, DYNAMIC gives no power and 60 dB.
INTERCOM MIC TYPE = BALANCED|*UNBALANCED ; Balanced or unbalanced microphone.
INTERCOM MIC GAIN = -6|*0|+6 & ?dB
SIDE TONE LEVEL = 0..99*50 ; How loud you hear yourself.
PGM MIX MODE = *OFF|INCOM+PGM|L-INCOM/R-PGM ; Program sound in the headset: none, mixed with the intercom, or intercom left and program right.
PGM SELECT = *PGM1|PGM2|PGM1+PGM2 ; Which program sound you hear.
PGM1 LEVEL = 0..99*50
PGM2 LEVEL = 0..99*50`,
'MAINTENANCE':`
@M01 27 TRUNK/PROMPTER :: Data lines, teleprompter and network over the camera cable.
TRUNK LINE = -
>CHANNEL MODE = *2CH(MAX 75Kbps)|1CH(MAX 150Kbps) ; Number of data channels. With FIBER TRANSMIT RATE at HD it is always 1CH(MAX 38Kbps).
>INTERFACE = *232C|422A ; Type of data line. With FIBER TRANSMIT RATE at HD it is always 422A.
PROMPTER = -
>CHANNEL MODE = *2CH|1CH ; Number of teleprompter signals.
NETWORK TRUNK = -
>MODE = *OFF|NETWORK|NETWORK+VIDEO ; NETWORK carries a network at up to 1 Gbps. NETWORK+VIDEO does that together with HD TRUNK and HD PROMPTER, at up to 100 Mbps.
>DATA RATE = ? ; Shows 100Mbps or 1Gbps.
>CAMERA = ? ; Shows (ENABLE) or (DISABLE).
HD TRUNK = ? ; Shows (ENABLE) or (DISABLE).
HD PROMPTER = ? ; Shows (ENABLE) or (DISABLE).
>FRAME SYNC = OFF|ON ; Frame synchroniser for the HD prompter signal. The manual marks no factory value.
@M02 27 MENU SETTINGS :: How the menu itself behaves.
PAGE RESUME = *ON|OFF ; Opens the menu at the page you used last.
ALARM JUMP = ON|*OFF ; Jumps to the page about an error when one occurs in the menu.
CAMERA MENU CTRL = *OFF|ON ; Shows the menu of the camera here. While it is on, you cannot use the menu of this unit. It does not appear when SD goes out.
@M03 27 DATE&TIME :: Clock of this unit. If you change it, all stored logs are deleted.
DATE (YEAR) = 15|16|17|18|19|20|21|22|23|24|25|26|27|28|29|30|31|32|33|34|35|36|37|38|39|40|41|42|43|44|45|46|47|48|49|50|51|52|53|54|55|56|57|58|59|60|61|62|63|64|65|66|67|68|69|70|71|72|73|74|75|76|77|78|79|80|81|82|83|84|85|86|87|88|89|90|91|92|93|94|95|96|97|98|99 ; The current value depends on the clock of your unit.
DATE (MONTH) = 1|2|3|4|5|6|7|8|9|10|11|12 ; The current value depends on the clock of your unit.
DATE (DAY) = 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20|21|22|23|24|25|26|27|28|29|30|31 ; The current value depends on the clock of your unit.
TIME (HOUR) = 0|1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20|21|22|23 ; The current value depends on the clock of your unit.
TIME (MINUTE) = 0|1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20|21|22|23|24|25|26|27|28|29|30|31|32|33|34|35|36|37|38|39|40|41|42|43|44|45|46|47|48|49|50|51|52|53|54|55|56|57|58|59 ; The current value depends on the clock of your unit.
TIME ZONE (HOUR) = -23..23*0
TIME ZONE (MINUTE) = 0..59*0
@M04 27 TALLY INPUT :: Matches the tally inputs to the signal from your switcher.
R-TALLY = *CONTACT|POWER(24V)|POWER(TTL) ; Red tally.
G-TALLY = *CONTACT|POWER(24V)|POWER(TTL) ; Green tally.
Y-TALLY = *CONTACT|POWER(24V)|POWER(TTL) ; Yellow tally.
@M05 28 ALARM SETTINGS :: Turns off alarms you do not want to see.
FORCE LEGACY = OFF|*ON ; Alarm for the forced LEGACY mode.
CABLE OPEN = OFF|*ON ; Alarm when the camera cable is not connected.
GENLOCK ERROR = OFF|*ON ; Alarm when the unit is not locked to the reference.
@M06 28 SDI ANCILLARY DATA :: Extra data in the SDI signal.
VIDEO PAYLOAD ID = *LATEST|2002|2010|2011|2017 ; Year of the standard for the payload ID.
EMBED AUDIO = OFF|*ON ; Puts sound in the SDI signal.
@M07 28 FRONT PANEL :: The SW button and the signal bar at the front.
ASSIGNABLE SWITCH = *NONE|BARS|CAM POWER|FORCE LEGACY|OPTICAL SIGNAL ; Job of the SW button. BARS: colour bars. CAM POWER: camera power. FORCE LEGACY: LEGACY communication. OPTICAL SIGNAL: light signal to the camera.
SIGNAL BAR = -
>DISPLAY = OFF|*ON ; Turns the signal bar on or off.
>READY COLOR = *WHITE|GREEN|BARS ; Colour of the bar while colour bars go out.
>BRIGHTNESS = LOW|MIDDLE|*HIGH
@M08 28 OPTION KEY :: Installs optional functions from a USB drive.
READ = ! ; Reads the installation key from the USB drive.
INSTALLED OPTIONS = ? ; List of the options in this unit.
@M09 28 MISC :: One setting for the light signal.
OPTICAL SIGNAL BACKUP = ENABLE|*DISABLE ; Remembers for the next start if the light signal to the camera was on or off.`,
'FILE':`
@F01 28 CCU FILE :: Stores all the settings of this unit and brings them back. There is room for five files.
FILE INDEX = 1..5*1 ; Number of the file to use.
RECALL = ! ; Loads the file from the memory of the unit.
STORE = ! ; Saves the settings in the memory of the unit.
EXPORT = ! ; Copies the file to a USB drive, in the folder /MSSONY/PRO/CAMERA/HDCU3100.
IMPORT = ! ; Copies the file from that folder on a USB drive.
FILE NAME1 = ?NO_FILE ; Name of file 1, with 1 to 32 letters.
FILE NAME2 = ?NO_FILE ; Name of file 2.
FILE NAME3 = ?NO_FILE ; Name of file 3.
FILE NAME4 = ?NO_FILE ; Name of file 4.
FILE NAME5 = ?NO_FILE ; Name of file 5.
CLEAR ALL = ! ; Deletes all five files.
@F02 29 LOG :: Log files of up to 30 days. After that, the oldest one goes first.
LOG = ENABLE|*DISABLE ; Saves log files.
EXPORT TO USB = ! ; Copies the logs to a USB drive.
CLEAR = ! ; Deletes the logs in the unit.`,
'NETWORK':`
@N01 29 IP ADDRESS :: Network address of this unit.
PORT = ?LAN-COM ; The connector for which you set the address.
DHCP = *ON|OFF ; With ON, the network gives the unit an address.
IP ADDRESS = ip ; Address of this unit.
SUBNET MASK = ip
DEFAULT GATEWAY = ip
SET = ! ; Stores the addresses. The unit asks SET OK? and you press once more.
MAC ADDRESS = ? ; Fixed hardware address of the unit.
@N02 29 CNS SETTINGS :: How this unit talks to the control panels.
CNS MODE = *LEGACY|BRIDGE|MCS ; Communication mode for the control panels.
MCS MODE = ?CLIENT ; The CCU is always a client.
CCU NO = blank|1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20|21|22|23|24|25|26|27|28|29|30|31|32|33|34|35|36|37|38|39|40|41|42|43|44|45|46|47|48|49|50|51|52|53|54|55|56|57|58|59|60|61|62|63|64|65|66|67|68|69|70|71|72|73|74|75|76|77|78|79|80|81|82|83|84|85|86|87|88|89|90|91|92|93|94|95|96|A|B|C|D|E|F|G|H|I|J|K|L|M|N|O|P|Q|R|S|T|U|V|W|X|Y|Z ; Number of this camera, shown on the front panel. With MCS you can choose blank or 1 to 96. With LEGACY and BRIDGE also A to Z. The manual marks no factory value.
MASTER IP ADDRESS = ip ; Address of the master device, for MCS mode.
SET = ! ; Stores the settings. The unit asks SET OK? and you press once more.
@N03 29 PING :: Tests if another device answers on the network.
PORT = ?LAN-COM ; The connector that sends the test.
IP ADDRESS = ip ; Address of the device you want to test.
PING = ! ; Sends the test.
STATISTICS = - ; Results of the test.
>TRANSMITTED PACKETS = ? ; Number of test messages sent, 0 to 5.
>RECEIVED PACKETS = ? ; Number of answers, 0 to 5.
>PACKET LOSS = ? ; Part that was lost, 0 to 100%.
>ROUND-TRIP MIN = ? ; Shortest time to the device and back, in ms.
>ROUND-TRIP AVERAGE = ? ; Average time to the device and back, in ms.
>ROUND-TRIP MAX = ? ; Longest time to the device and back, in ms.`,
'DIAGNOSIS':`
@D01 30 BOARD STATUS :: Test result of the VIF board, and the hours of use.
VIF = ? ; Shows OK, POWER ERROR, PLD ERROR or TEMP WARNING.
POWER ON HOUR METER = ? ; Hours since power-on.
HOUR METER = ? ; Total hours of use.
@D02 30 SERIAL NUMBER :: Model name and serial number.
MODEL NAME = ? ; Name of this unit.
SERIAL NUMBER = ? ; Serial number of this unit.
@D03 30 VERSION :: Software versions of this unit.
APPLICATION = ? ; Software version.
OS = ? ; Software version.
UPDATER = ? ; Software version.
SY = ? ; Version on the SY board.
VIF = ? ; Version on the VIF board.
@D04 30 CAMERA DIAGNOSIS :: Name and version of the camera.
NAME = ? ; Model of the connected camera.
ROM VERSION = ? ; Software version of the camera.
@D05 30 POWER UNIT STATUS :: Power for the camera and the control panel, and the state of the cable.
CAM POWER SUPPLY = ? ; Shows ON or OFF.
CABLE OPEN = ? ; Shows OK or OPEN.
CABLE SHORT = ? ; Shows OK or SHORT.
RCP POWER = ? ; Power for the control panel. Shows OK or ERROR.
@D06 30 FAN STATUS :: State of the three fans.
PS FAN = ? ; Fan of the power supply. Shows OK or STOP.
REAR FAN = ? ; Fan at the rear. Shows OK or STOP.
FRONT FAN1 = ? ; Fan at the front. Shows OK or STOP.`};
/* choices for the SDI outputs, tables on pages 21 and 22 */
const FMT={'1080/59.94P':['1080/59.94P/3G-A','1080/59.94P/3G-B','1080/59.94I','525/59.94I'],'1080/59.94I':['1080/59.94I','525/59.94I'],'1080/29.97PsF':['1080/29.97PsF','525/29.97PsF'],'1080/23.98PsF':['1080/23.98PsF','1080/59.94I','525/59.94I'],'720/59.94P':['720/59.94P','525/59.94I'],'1080/59.94I (RGB444)':['1080/59.94I (RGB444)/3G-B','1080/59.94I','525/59.94I'],'1080/29.97PsF (RGB444)':['1080/29.97PsF (RGB444)/3G-B','1080/29.97PsF','525/29.97PsF'],'1080/23.98PsF (RGB444)':['1080/23.98PsF (RGB444)/3G-B','1080/23.98PsF','1080/59.94I','525/59.94I'],'1080/59.94I(2x)':['1080/59.94I (2x)/3G-B','1080/59.94I (2x)/Link-A','1080/59.94I (2x)/Link-B','1080/59.94I','525/59.94I'],'720/59.94I(2x)':['720/59.94I (2x)/3G-B','720/59.94I (2x)/Link-A','720/59.94I (2x)/Link-B','720/59.94P','525/59.94I']};
const SIG=[['SDI-RET'],['SDI-OUT']],SIG3=[['SDI-RET'],['SDI-OUT','HD TRUNK']],SIG4=[['SDI-RET','HD PROMPTER'],['SDI-OUT']];
const MENU={};
for(const [m,src] of Object.entries(MENU_SRC)){MENU[m]=[];let par='';for(const l of src.trim().split('\n')){
 if(l[0]=='@'){const [,no,p,t,w]=l.match(/^@(\S+) (\d+) (.*?) :: (.*)$/);MENU[m].push({menu:m,no,p:+p,t,what:w,items:[]});par='';continue}
 const [,sub,n,r]=l.match(/^(>?)(.*?) = (.*)$/),i=r.indexOf(' ; '),f=i<0?r:r.slice(0,i),note=i<0?'':r.slice(i+3);if(!sub)par=n;
 const one=s=>{s=s.trim();if(s=='!')return{k:'run'};if(s=='-')return{k:'head'};if(s[0]=='?')return{k:'show',v:s.slice(1)};
  const q=s.match(/^(-?[\d.]+)\.\.(-?[\d.]+?)([^\d*\/.][^*\/]*)?(?:\/([\d.]+))?\*(-?[\d.]+)$/);if(q)return{k:'num',a:+q[1],b:+q[2],u:(q[3]||'').split('~')[0],z:(q[3]||'').split('~')[1],s:+(q[4]||1),d:+q[5],dp:Math.max(...[q[1],q[4]||'',q[5]].map(x=>(x.split('.')[1]||'').length))};
  const o=s.split('|'),d=o.findIndex(x=>x[0]=='*');return{k:'opt',o:o.map(x=>x.replace(/^\*/,'')),d}};
 const ip=f=='ip',dyn=f=='fmt'||/^sig\d$/.test(f)?f:'';MENU[m].at(-1).items.push({n,sub:!!sub,full:sub?par+' '+n:n,note,ip,dyn,f:dyn?[{k:'opt',o:dyn=='fmt'?FMT['1080/59.94I']:(dyn=='sig3'?SIG3:dyn=='sig4'?SIG4:SIG)[1],d:dyn=='sig3'?1:0}]:ip?[0,1,2,3].map(()=>one('0..255*0')):f.split(' & ').map(one)})}}
const numText=(f,v)=>f.z&&!v?f.z:v.toFixed(f.dp)+f.u;
const optText=x=>x.dyn=='fmt'?'follows CAMERA FORMAT and FIBER TRANSMIT RATE (factory 1080/59.94I)':x.dyn?{sig1:'SDI-OUT, or SDI-RET as input',sig2:'SDI-OUT, or SDI-RET as input',sig3:'SDI-OUT or HD TRUNK, or SDI-RET as input (factory HD TRUNK)',sig4:'SDI-OUT, or as input SDI-RET or HD PROMPTER'}[x.dyn]:x.n=='DATE (YEAR)'?'15 to 99':x.n=='DATE (MONTH)'?'1 to 12':x.n=='DATE (DAY)'?'1 to 31':x.n=='TIME (HOUR)'?'0 to 23':x.n=='TIME (MINUTE)'?'0 to 59':x.n=='BAR CHARACTER'?'text, lines 1 to 16':x.n=='CCU NO'?'blank, 1 to 96, A to Z':x.ip?'network address (factory 0.0.0.0)':x.f.filter(f=>f.k!='head'&&(f.k!='show'||f.v||x.f.length==1)).map(f=>f.k=='run'?'press to run':f.k=='show'?(f.v&&x.f.length>1?f.v:'display only'):f.k=='num'?`${f.z?f.z+', '+(f.a+1):f.a} to ${f.b}${f.u} (factory ${numText(f,f.d)})`:f.o.join(', ')+(f.d>=0?` (factory ${f.o[f.d]})`:'')).join('; ');


/* Status screens as drawn in the manual: 36 letters by 16 lines. ㏈ is one letter wide. [manual page, name, what it tells you, lines] */
const BAR='□□▒▒▒■■■◁',OE='   OETF:HLG_BT.2100  Color:BT.2020';
const STATUS=[
[9,'Camera settings','At the top: camera model, lens file, * when an F drop occurs, EX with the lens extender, and the lens opening. At the bottom: gain, ND and colour filter, TALK when the camera microphone is on, shutter speed, and shutter on or off. Messages from the automatic setup appear in the empty area. Without a camera each item shows a dash.',{0:'HDC2500  HJ22eX7.6B       *EX  F:4.7',15:' 6㏈ ND:1 CC:A     TALK    1/2000 OFF'}],
[9,'System status','Camera format, camera cable, power to the camera, light level at the camera (CAM) and at this unit (CCU), reference signal, CCU number and control panel.',{0:'*System Status*                01/06',2:' Camera Format :1080/59.94P',4:' Camera Cable  :Connected',5:'  Cable Type   :Fiber Camera Cable',6:'  Power Supply :On',7:'  Cable Length :~100m',9:'  CAM '+BAR+' OK',10:'  CCU '+BAR+' OK',12:' Reference     :Not Detected',13:'                Unlock',15:' CCU No.:96     RCP/MSU:Connected'}],
[10,'SDI OUT formats','Format, gamma curve (OETF) and colour space of the four SDI OUT connectors.',{0:'*Multi Format1*                02/06',2:' SDI-OUT',4:' 1:1080/59.94i(PsF)/RGB444/3G',5:OE,7:' 2:1080/59.95i(PsF)/RGB444/3G',8:OE,10:' 3:1080/59.95i(PsF)/RGB444/3G',11:OE,13:' 4:1080/59.95i(PsF)/RGB444/3G',14:OE}],
[10,'SDI I/O formats','Job and format of the four SDI I/O connectors.',{0:'*Multi Format2*                03/06',2:' SDI-I/O',4:' 1:1080/59.94i(PsF)/RGB444/3G',5:OE,7:' 2:1080/59.95i(PsF)/RGB444/3G',8:OE,10:' 3:(HD Trunk)',13:' 4:(Disable)'}],
[10,'Audio','Gain of the camera microphones, and the sound on the digital and analog outputs.',{0:'*Audio*                        04/06',2:' Camera',3:'  MIC Gain CH1 :60㏈',4:'           CH2 :60㏈',6:' CCU',7:'  AES/EBU Out  :AES/EBU',8:'  Analog Out   :AES/EBU'}],
[10,'Intercom','Microphones on the engineer and producer lines at the camera, the MIC/PGM switch at the front of this unit, and the intercom line.',{0:'*Intercom*                     05/06',2:' Camera',3:'  Engineer     :MIC On',4:'  Producer     :MIC Off',6:' CCU',7:'  MIC/PGM      :MIC Off',8:'  Line         :System'}],
[10,'Alarm','Warnings that are active now.',{0:'*Alarm*                        06/06',2:' CCU:PS FAN STOP',3:' CCU:GENLOCK ERROR'}]];

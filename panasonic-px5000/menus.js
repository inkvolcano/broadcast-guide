/* Panasonic AJ-PX5000 menu (manual p. 152-194). Names, options and factory settings follow the operating instructions VQT5E21A-10(E); explanations are in our own words.
   One line per setting:  NAME | what it does | options | factory setting | note.   # = menu, ## = group inside it ("## ." = back to lines in the menu itself), - = a level deeper, "- ." = back up, @ = manual page.
   "oo" = ON, OFF.  "ed" = ENABLE, DISABLE. */
(()=>{
const TXT=`
# PAINT|Fine adjustment of the picture, meant for use with a waveform monitor and by video engineers. Not available while the thumbnail screen is open.
## RB GAIN CONTROL|The red and blue gain at each position of the WHITE BAL switch.
R GAIN AWB PRE|Red gain at WHITE BAL PRST.|−200…200|0| With a remote control unit or extension control unit connected, the menu only shows the value.
B GAIN AWB PRE|Blue gain at WHITE BAL PRST.|−200…200|0| With a remote control unit or extension control unit connected, the menu only shows the value.
R GAIN AWB A|Red gain at WHITE BAL A.|−200…200|0| With a remote control unit or extension control unit connected, the menu only shows the value.
B GAIN AWB A|Blue gain at WHITE BAL A.|−200…200|0| With a remote control unit or extension control unit connected, the menu only shows the value.
R GAIN AWB B|Red gain at WHITE BAL B.|−200…200|0| With a remote control unit or extension control unit connected, the menu only shows the value.
B GAIN AWB B|Blue gain at WHITE BAL B.|−200…200|0| With a remote control unit or extension control unit connected, the menu only shows the value.
AWB A GAIN OFFSET|After an automatic white balance at A: ON keeps your red and blue gain, OFF puts them back to 0.|oo|OFF
AWB B GAIN OFFSET|After an automatic white balance at B: ON keeps your red and blue gain, OFF puts them back to 0.|oo|OFF
## RGB BLACK CONTROL|Black level and flare.
MASTER PED|The black level of the whole picture.|−200…200|16| With a remote control unit or extension control unit connected, the menu only shows the value.
R PEDESTAL|The black level of red.|−100…100|0| With a remote control unit or extension control unit connected, the menu only shows the value.
G PEDESTAL|The black level of green.|−100…100|0| With a remote control unit or extension control unit connected, the menu only shows the value.
B PEDESTAL|The black level of blue.|−100…100|0| With a remote control unit or extension control unit connected, the menu only shows the value.
PEDESTAL OFFSET|After an automatic black balance: ON keeps your red, green and blue black levels, OFF puts them back to 0.|oo|OFF
R FLARE|Corrects stray light in red. It is added to the value of LENS FILE ADJ. in the MAINTENANCE menu.|−100…100|0| With a remote control unit or extension control unit connected, the menu only shows the value.
G FLARE|Corrects stray light in green. It is added to the value of LENS FILE ADJ. in the MAINTENANCE menu.|−100…100|0| With a remote control unit or extension control unit connected, the menu only shows the value.
@153
B FLARE|Corrects stray light in blue. It is added to the value of LENS FILE ADJ. in the MAINTENANCE menu.|−100…100|0| With a remote control unit or extension control unit connected, the menu only shows the value.
## MATRIX|The linear matrix, which sets how the three colours mix.
[S] L MATRIX TABLE|The colour table with the GAIN switch at L.|A, B, OFF|A
[S] M MATRIX TABLE|The colour table with the GAIN switch at M.|A, B, OFF|A
[S] H MATRIX TABLE|The colour table with the GAIN switch at H.|A, B, OFF|A
[S] MATRIX TABLE|The table that the six lines below change.|A, B|A
MATRIX R-G|The matrix between red and green.|−63…63|30|This is the factory setting of table A. In table B it is 24.
MATRIX R-B|The matrix between red and blue.|−63…63|−5|This is the factory setting of table A. In table B it is 10.
MATRIX G-R|The matrix between green and red.|−63…63|−1|This is the factory setting of table A. In table B it is 4.
MATRIX G-B|The matrix between green and blue.|−63…63|3|This is the factory setting of table A. In table B it is 12.
MATRIX B-R|The matrix between blue and red.|−63…63|−1|This is the factory setting of table A. In table B it is 5.
MATRIX B-G|The matrix between blue and green.|−63…63|2|This is the factory setting of table A. In table B it is 20.
@154
## COLOR CORRECTION|Changes 15 separate colours: how strong they are (SAT) and their hue (PHASE).
[S] L COLOR CORRECT|The correction of 15 colours with the GAIN switch at L.|oo|ON
[S] M COLOR CORRECT|The correction of 15 colours with the GAIN switch at M.|oo|ON
[S] H COLOR CORRECT|The correction of 15 colours with the GAIN switch at H.|oo|ON
R (SAT)|How strong red is.|−63…63|34
R-R-Mg (SAT)|How strong the step between red and red-magenta is.|−63…63|22
R-Mg (SAT)|How strong the range between red and magenta is.|−63…63|20
Mg (SAT)|How strong magenta is.|−63…63|6
Mg-B (SAT)|How strong the range between magenta and blue is.|−63…63|5
B (SAT)|How strong blue is.|−63…63|0
B-Cy (SAT)|How strong the range between blue and cyan is.|−63…63|−3
Cy (SAT)|How strong cyan is.|−63…63|−5
Cy-G (SAT)|How strong the range between cyan and green is.|−63…63|0
G (SAT)|How strong green is.|−63…63|6
G-Yl (SAT)|How strong the range between green and yellow is.|−63…63|−2
Yl (SAT)|How strong yellow is.|−63…63|14
Yl-Yl-R (SAT)|How strong the step between yellow and yellow-red is.|−63…63|25
Yl-R (SAT)|How strong the range between yellow and red is.|−63…63|28
Yl-R-R (SAT)|How strong the step between yellow-red and red is.|−63…63|43
R (PHASE)|The hue of red.|−63…63|0
R-R-Mg (PHASE)|The hue of the step between red and red-magenta.|−63…63|10
R-Mg (PHASE)|The hue of the range between red and magenta.|−63…63|5
Mg (PHASE)|The hue of magenta.|−63…63|3
Mg-B (PHASE)|The hue of the range between magenta and blue.|−63…63|4
B (PHASE)|The hue of blue.|−63…63|0
@155
B-Cy (PHASE)|The hue of the range between blue and cyan.|−63…63|0
Cy (PHASE)|The hue of cyan.|−63…63|12
Cy-G (PHASE)|The hue of the range between cyan and green.|−63…63|15
G (PHASE)|The hue of green.|−63…63|10
G-Yl (PHASE)|The hue of the range between green and yellow.|−63…63|10
Yl (PHASE)|The hue of yellow.|−63…63|6
Yl-Yl-R (PHASE)|The hue of the step between yellow and yellow-red.|−63…63|22
Yl-R (PHASE)|The hue of the range between yellow and red.|−63…63|7
Yl-R-R (PHASE)|The hue of the step between yellow-red and red.|−63…63|13
## LOW SETTING|What the camera does with the GAIN switch at L.
[S] MASTER GAIN|The gain that belongs to this switch position.|−6dB, −3dB, 0dB, 3dB, 6dB, 9dB, 12dB, 15dB, 18dB, 21dB, 24dB, 27dB, 30dB|0dB|−6dB needs HIGH SENS. at SHOOTING MODE in [S] CAMERA SETTING.
H.DTL LEVEL|Strength of the sharpening from left to right.|0…63|12
V.DTL LEVEL|Strength of the sharpening from top to bottom.|0…31|15
DTL CORING|Keeps noise out of the sharpening.|0…60|1
H.DTL FREQ.|How fine the detail is that gets sharpened from left to right.|0…31|18
LEVEL DEPEND.|Less sharpening in the dark parts. With a high value also in the bright parts.|0…5|1
MASTER GAMMA|The gamma, in steps of 0.01.|0.30…0.75|0.45
BLACK GAMMA|The curve in the dark parts. Minus presses them together, plus opens them up.|−8, −7, −6, −5, −4, −3, −2, −1, OFF, 1, 2, 3, 4, 5, 6, 7, 8|OFF
B. GAMMA RANGE|Up to which level BLACK GAMMA works: about 20% (1), 30% (2) or 40% (3).|1, 2, 3|1
[S] MATRIX TABLE|The colour table for the linear matrix at this switch position.|A, B, OFF|A
@156
[S] COLOR CORRECT|The correction of 15 separate colours at this switch position.|oo|ON
## MID SETTING|What the camera does with the GAIN switch at M.
[S] MASTER GAIN|The gain that belongs to this switch position.|−6dB, −3dB, 0dB, 3dB, 6dB, 9dB, 12dB, 15dB, 18dB, 21dB, 24dB, 27dB, 30dB|6dB|−6dB needs HIGH SENS. at SHOOTING MODE in [S] CAMERA SETTING.
H.DTL LEVEL|Strength of the sharpening from left to right.|0…63|8
V.DTL LEVEL|Strength of the sharpening from top to bottom.|0…31|12
DTL CORING|Keeps noise out of the sharpening.|0…60|8
H.DTL FREQ.|How fine the detail is that gets sharpened from left to right.|0…31|18
LEVEL DEPEND.|Less sharpening in the dark parts. With a high value also in the bright parts.|0…5|1
MASTER GAMMA|The gamma, in steps of 0.01.|0.30…0.75|0.45
BLACK GAMMA|The curve in the dark parts. Minus presses them together, plus opens them up.|−8, −7, −6, −5, −4, −3, −2, −1, OFF, 1, 2, 3, 4, 5, 6, 7, 8|OFF
B. GAMMA RANGE|Up to which level BLACK GAMMA works: about 20% (1), 30% (2) or 40% (3).|1, 2, 3|1
[S] MATRIX TABLE|The colour table for the linear matrix at this switch position.|A, B, OFF|A
[S] COLOR CORRECT|The correction of 15 separate colours at this switch position.|oo|ON
@157
## HIGH SETTING|What the camera does with the GAIN switch at H.
[S] MASTER GAIN|The gain that belongs to this switch position.|−6dB, −3dB, 0dB, 3dB, 6dB, 9dB, 12dB, 15dB, 18dB, 21dB, 24dB, 27dB, 30dB|12dB|−6dB needs HIGH SENS. at SHOOTING MODE in [S] CAMERA SETTING.
H.DTL LEVEL|Strength of the sharpening from left to right.|0…63|6
V.DTL LEVEL|Strength of the sharpening from top to bottom.|0…31|10
DTL CORING|Keeps noise out of the sharpening.|0…60|12
H.DTL FREQ.|How fine the detail is that gets sharpened from left to right.|0…31|18
LEVEL DEPEND.|Less sharpening in the dark parts. With a high value also in the bright parts.|0…5|1
MASTER GAMMA|The gamma, in steps of 0.01.|0.30…0.75|0.55
BLACK GAMMA|The curve in the dark parts. Minus presses them together, plus opens them up.|−8, −7, −6, −5, −4, −3, −2, −1, OFF, 1, 2, 3, 4, 5, 6, 7, 8|OFF
B. GAMMA RANGE|Up to which level BLACK GAMMA works: about 20% (1), 30% (2) or 40% (3).|1, 2, 3|1
[S] MATRIX TABLE|The colour table for the linear matrix at this switch position.|A, B, OFF|A
[S] COLOR CORRECT|The correction of 15 separate colours at this switch position.|oo|ON
## ADDITIONAL DTL|More settings for the sharpening.
KNEE APE LVL|Sharpening in the bright parts.|OFF, 1, 2, 3, 4, 5|2
DTL GAIN(+)|Strength of the bright side of the outlines.|−31…31|0
DTL GAIN(−)|Strength of the dark side of the outlines.|−31…31|0
DTL CLIP|The level where the sharpening signal is cut off.|0…63|0
DTL SOURCE|From which mix of red, green and blue the sharpening is made.|(R+G)/2, (G+B)/2, (2G+R+B)/4, (3G+R)/4, R, G|(R+G)/2
MASTER DTL|The sharpening as a whole.|−31…31|0
@158
## SKIN TONE DTL|Sharpening for skin on its own, so that skin looks smoother.
[S] SKIN TONE DTL|Which of the three skin tone tables are used.|A, B, C, AB, AC, BC, ABC, OFF|OFF
[S] ZEBRA VF|Marks the skin area with stripes in the viewfinder, while this group is open.|oo|OFF
[S] ZEBRA SDI OUT1|Marks the skin area with stripes at SDI OUT1, while this group is open.|oo|OFF
[S] ZEBRA MONI|Marks the skin area with stripes at SDI OUT2, HDMI OUT and VIDEO OUT, while this group is open.|oo|OFF
DETECT TABLE|The table that you fill or change.|A, B, C|A
SKIN TONE GET|Reads the colour near the centre mark into the table chosen at DETECT TABLE.
SKIN DTL EFFECT|How strongly the skin tone sharpening works.|0…63|16
I CENTER|The middle of the skin area on the I axis.|0…255|35
I WIDTH|The width of the skin area along the I axis.|0…255|55
Q WIDTH|The width of the skin area along the Q axis.|0…90|10
Q PHASE|Turns the skin area, measured from the Q axis.|−180…179|0
@159
## KNEE/LEVEL|How bright parts, black and white are kept within limits.
MASTER PED|The black level of the whole picture.|−200…200|16
[S] MANUAL KNEE|Uses KNEE MASTER POINT and SLOPE when the AUTO KNEE switch is at OFF.|oo|ON
KNEE MASTER POINT|The level where the bright parts start to be pressed together, in steps of 0.5%.|70.0%…107.0% (0.5 step)|93.0%|Does nothing with FILM-REC or VIDEO-REC at GAMMA MODE SEL.
KNEE MASTER SLOPE|How strongly they are pressed together.|0…99|85|Does nothing with FILM-REC or VIDEO-REC at GAMMA MODE SEL.
[S] WHITE CLIP|Limits white to the level below.|oo|ON
WHITE CLIP LVL|The highest level of white.|90%…109%|109%
A.KNEE POINT|The point of the automatic knee, with the OUTPUT switch at CAM and AUTO KNEE at ON.|80%…107%|90%
A.KNEE LVL|The level that the automatic knee aims for.|100…109|107
A.KNEE RESPONSE|The speed of the automatic knee. A low number is faster.|1…8|4
CHROMA LEVEL|How strong all colours are. OFF gives a picture without colour.|OFF, −99%…40%|0%
DRS MODE|How DRS treats the colour in bright parts: natural (MODE1) or more vivid (MODE2).|MODE1, MODE2|MODE1
DRS EFFECT DEPTH|How strongly DRS presses the bright parts together.|1, 2, 3|1
[S] HI-COLOR SW|Gives strong colours more room.|oo|ON
HI-COLOR LVL|How much room HI-COLOR gives.|1…32|32
## GAMMA|The brightness curve of the picture.
@160
MASTER GAMMA|The gamma, in steps of 0.01.|0.30…0.75|0.45
R GAMMA|The gamma of red.|−15…15|0
B GAMMA|The gamma of blue.|−15…15|0
GAMMA MODE SEL|The shape of the curve. SD lifts dark parts more than HD. FILMLIKE1 to 3 keep more and more of the highlights. FILM-REC and VIDEO-REC are cine curves.|HD, SD, FILMLIKE1, FILMLIKE2, FILMLIKE3, FILM-REC, VIDEO-REC|HD|FILM-REC and VIDEO-REC switch off the auto knee. For FILMLIKE3 the manual advises MANUAL KNEE ON, KNEE MASTER POINT 85.0% and SLOPE 50.
F-REC DYNAMIC LVL|The dynamic range with FILM-REC.|200%, 300%, 400%, 500%, 600%|600%|Only works with FILM-REC.
F-REC BLACK STR LVL|How far black is opened up with FILM-REC.|0%…30%|0%|Only works with FILM-REC.
V-REC KNEE SLOPE|The knee slope with VIDEO-REC.|150%, 200%, 250%, 300%, 350%, 400%, 450%, 500%|500%|Only works with VIDEO-REC.
V-REC KNEE POINT|The knee point with VIDEO-REC.|30%…107%|30%|Only works with VIDEO-REC.
@161
## [S] CAMERA SETTING|Main switches of the picture processing.
SHOOTING MODE|NORMAL for normal light, HIGH SENS. for dark places. The viewfinder then shows H.SENS.|NORMAL, HIGH SENS.|NORMAL|Going back to NORMAL changes a master gain of −6dB to −3dB.
DETAIL|All sharpening on or off.|oo|ON
2D LPF|A filter against false colours in fine patterns.|oo|OFF|Only shown at 480/59.94i and 576/50i.
GAMMA|Gamma correction on or off.|oo|ON
TEST SAW|A test signal.|oo|OFF
FLARE|Flare correction on or off.|oo|ON
H-F COMPE.|Aperture correction on or off.|oo|ON
# VF|What the viewfinder shows. Not available while the thumbnail screen is open.
## VF DISPLAY|Picture, text and zebra in the viewfinder.
VF/LCD CHAR|Text over the picture on both screens, only on the LCD monitor (VF-OFF) or only in the viewfinder (LCD-OFF).|ON, VF-OFF, LCD-OFF|ON
VF MODE|During playback the viewfinder shows the clip (MEM) or still the camera (CAM).|MEM, CAM|MEM|Only with CAM at REC SIGNAL in the SYSTEM menu.
VF COLOR|The viewfinder picture in colour or in black and white.|oo|ON|Clips, thumbnails and menus stay in colour.
DISP CONDITION|Status always on the screen (NORMAL), or only after a push to MCK/MCL (HOLD).|NORMAL, HOLD|NORMAL
DISP MODE|How many messages the camera shows in the middle of the viewfinder. The table is on page 96.|1, 2, 3|3
@162
VF OUT|The signal for the viewfinder: brightness (Y), the strongest of the three colours (NAM), or only red, green or blue.|Y, NAM, R, G, B|Y
VF DTL|Extra sharpening in the viewfinder only.|0…10|5
ZEBRA1 DETECT|The level where zebra 1 starts.|0%…109%|70%
ZEBRA2 DETECT|The level where zebra 2 starts.|0%…109%|85%
ZEBRA2|Zebra 2 on, off, or as a spot: zebra 1 then only marks the band between both levels.|ON, SPOT, OFF|SPOT
LOW LIGHT LVL|How dark it must be before LOW LIGHT appears.|OFF, 10%, 15%, 20%, 25%, 30%, 35%|35%
RC MENU DISP.|Shows the menu in the viewfinder while a remote or extension control unit is connected.|oo|ON
MARKER/CHAR LVL|The brightness of markers and text.|50%, 60%, 70%, 80%, 90%, 100%|50%
SYNCHRO SCAN DISP|Shows synchro scan in seconds or in degrees.|sec, deg|sec
## VF MARKER|Lines over the viewfinder picture. The MKR switch goes through marker A, marker B and none.
TABLE|Which of the two sets the lines below belong to.|A, B|A
CENTER MARK|The mark in the centre: 1 large cross, 2 large with an open centre, 3 small cross, 4 small with an open centre.|1, 2, 3, 4, OFF|1
SAFETY MARK|The shape of the safety zone: 1 a box, 2 only the corners.|1, 2, OFF|2
@163
SAFETY AREA|The size of the safety zone.|80%…100%|90%
FRAME MARK|Shows a frame for another picture shape.|oo|OFF
FRAME SIG|The shape of that frame. VISTA is 16:8.65 and CNSCO is 16:6.81.|4:3, 13:9, 14:9, VISTA, CNSCO|4:3
FRAME LVL|How bright the picture stays outside the frame. 0 is black, 15 is as bright as inside.|0…15|15
## VF USER BOX|A box that you can put anywhere in the viewfinder.
USER BOX|Shows a box of your own in the viewfinder.|oo|OFF
USER BOX WIDTH|The width of the box.|1…100|13
USER BOX HEIGHT|The height of the box.|1…100|13
USER BOX H POS|The place of its centre from left to right.|−50…50|0
USER BOX V POS|The place of its centre from top to bottom.|−50…50|0
## VF INDICATOR|Which information stands in the viewfinder.
EXTENDER|Shows or hides the lens extender.|oo|ON|
SHUTTER|Shows or hides the shutter speed.|oo|ON|
FILTER|Shows or hides the filter number.|oo|ON|
WHITE|Shows or hides the white balance memory.|oo|ON|
GAIN|Shows or hides the gain.|oo|ON|
IRIS|The aperture, with (S+IRIS) or without (IRIS) the state of super iris and super black, or only that state (S).|IRIS, S+IRIS, S, OFF|S+IRIS
CAMERA ID|Records the camera ID when colour bars are recorded.|BAR, OFF|BAR
ID POSITION|The corner for the camera ID.|UPPER R, UPPER L, LOWER R, LOWER L|UPPER L|Not with CAMERA ID at OFF.
@164
DATE/TIME|Shows date and time together with the camera ID.|oo|OFF|Not with CAMERA ID at OFF.
ZOOM/FOCUS|Zoom and focus as a number from 0 to 99, or in millimetres with metres or feet.|NUMBER, mm/m, mm/feet, OFF|NUMBER|mm/m and mm/feet need a serial lens.
SYSTEM MODE|Shows or hides the system mode.|oo|OFF|
REC FORMAT|Shows or hides the recording format.|oo|ON|
CAMERA MODE|Shows or hides the camera mode.|oo|ON|
COLOR TEMP|Shows or hides the colour temperature.|oo|ON|
CAC|Shows or hides the correction of colour fringes.|oo|ON|
GAMMA MODE|Shows or hides the gamma curve.|oo|ON|
DRS|Shows or hides that DRS works.|oo|ON|
FBC|Shows or hides that flash band compensation works.|oo|ON|
FBC WARNING DISP|The warning for flash bands: when compensation is off, when the shutter is used with it, or both.|BOTH, 1[FBC OFF], 2[SHUTTER], OFF|OFF
SHOOTING MODE|Shows or hides H.SENS. while SHOOTING MODE is HIGH SENS..|oo|ON|
FOCUS BAR|Shows or hides a bar that grows as the picture gets sharper.|oo|OFF|
P2CARD REMAIN|Shows or hides the space left on the P2 card.|oo|ON|
REC MEDIA|Shows or hides which kind of card is chosen, P2 or microP2.|oo|ON|
BATTERY|Shows or hides the battery voltage.|oo|ON|
AUDIO LVL|Shows or hides the audio meter.|oo|ON|
TC ON COLOR BAR|Shows or hides the time code over colour bars.|oo|OFF|
TC|Which time code is shown: of the recording (TCG), of the clip (TCR), or both in turn.|TCG, TCR, TCG/TCR, OFF|OFF
@165
SYSTEM INFO|Shows or hides system information and warnings.|oo|ON|
COMPRESSION|Shows COMP while COMPRESSION MODE is DARK.|oo|ON|Only at 720P with DVCPRO HD.
SAVE LED|Lets the SAVE lamp of the viewfinder flash when the P2 card is almost full.|P2CARD, OFF|OFF|Only with a viewfinder that has the SAVE lamp.
REC STATUS|Shows or hides REC while the camera records.|oo|OFF|With CHAR at REC TALLY it is always shown.
PROXY DISP|Shows or hides information about the proxy recording.|oo|OFF|Errors are always shown. The same setting is in DUAL CODEC SETUP.
P-REC/i-REC|Shows or hides the state of interval, one-clip and pre-recording.|oo|ON|
SDI REC STAT|Shows or hides the state of the recording control over HD SDI.|oo|ON|
4G/LTE|Shows or hides the 4G/LTE connection.|oo|ON|
BONDING DEV.|Shows or hides the state of a bonding device.|oo|ON|
REC DURING UPLOAD|Shows or hides the state of recording during upload.|oo|ON|
STREAMING|Shows or hides the state of the stream.|oo|ON|
EXTERNAL GPS|Shows or hides the position from another device.|oo|ON|
## MODE CHECK IND|Which screens the MCK/MCL switch goes through.
STATUS|The STATUS screen.|oo|ON
!LED|The screen that tells why the ! lamp is lit.|oo|ON
FUNCTION|The FUNCTION screen.|oo|ON
@166
AUDIO|The AUDIO screen.|oo|ON
CAC|The CAC screen.|oo|ON
USER SW STATUS|The screen with the functions of the USER buttons.|oo|ON
P.ON IND|The status screen right after switching on.|oo|ON|Not shown when STATUS is OFF.
## !LED|What makes the ! lamp of the viewfinder light.
GAIN(0dB)|Lights the ! lamp of the viewfinder when the gain is not 0 dB.|oo|ON|Only with a viewfinder that has the ! lamp.
DS.GAIN|Lights the ! lamp of the viewfinder when digital super gain works.|oo|OFF|Only with a viewfinder that has the ! lamp.
SHUTTER|Lights the ! lamp of the viewfinder when the electronic shutter works.|oo|ON|Only with a viewfinder that has the ! lamp.
WHITE PRESET|Lights the ! lamp of the viewfinder with WHITE BAL at PRST.|oo|OFF|Only with a viewfinder that has the ! lamp.
EXTENDER|Lights the ! lamp of the viewfinder when the lens extender is in.|oo|ON|Only with a viewfinder that has the ! lamp.
B.GAMMA|Lights the ! lamp of the viewfinder when black gamma works.|oo|OFF|Only with a viewfinder that has the ! lamp.
MATRIX|Lights the ! lamp of the viewfinder when a matrix table is chosen.|oo|OFF|Only with a viewfinder that has the ! lamp.
COLOR CORRECTION|Lights the ! lamp of the viewfinder when the correction of 15 colours is on.|oo|OFF|Only with a viewfinder that has the ! lamp.
FILTER|Lights the ! lamp of the viewfinder with any filter other than A and 1.|oo|OFF|Only with a viewfinder that has the ! lamp.
ATW|Lights the ! lamp of the viewfinder when auto tracking white balance works.|oo|OFF|Only with a viewfinder that has the ! lamp.
# CAMERA|Settings for the scene, the switches and the buttons. Not available while the thumbnail screen is open.
## CAMERA ID|Three lines of text that are recorded with the colour bars.
ID1|Line 1, up to 10 characters.
ID2|Line 2, up to 10 characters.
ID3|Line 3, up to 10 characters.
@167
## SHUTTER SPEED|Which speeds the SHUTTER switch goes through.
SYNCHRO SCAN|Synchro scan, for computer screens.|oo|ON
POSITION1|Speed number 1, chosen in SHUTTER SELECT.|oo|ON
POSITION2|Speed number 2, chosen in SHUTTER SELECT.|oo|ON
POSITION3|Speed number 3, chosen in SHUTTER SELECT.|oo|ON
POSITION4|Speed number 4, chosen in SHUTTER SELECT.|oo|ON
POSITION5|Speed number 5, chosen in SHUTTER SELECT.|oo|ON
POSITION6|Speed number 6, chosen in SHUTTER SELECT.|oo|ON
## SHUTTER SELECT|The speed of each position.
POSITION1 SEL|The speed that belongs to POSITION1.|1/100, 1/120, 1/250, 1/500, 1/1000, 1/2000, HALF, 180.0deg, 172.8deg, 144.0deg, 120.0deg, 90.0deg, 45.0deg|1/100|The list is for 59.94 Hz. At 50 Hz it has 1/60 in place of 1/100, and that is then the factory setting.
POSITION2 SEL|The speed that belongs to POSITION2.|1/100, 1/120, 1/250, 1/500, 1/1000, 1/2000, HALF, 180.0deg, 172.8deg, 144.0deg, 120.0deg, 90.0deg, 45.0deg|1/120|The list is for 59.94 Hz. At 50 Hz it has 1/60 in place of 1/100.
POSITION3 SEL|The speed that belongs to POSITION3.|1/100, 1/120, 1/250, 1/500, 1/1000, 1/2000, HALF, 180.0deg, 172.8deg, 144.0deg, 120.0deg, 90.0deg, 45.0deg|1/250|The list is for 59.94 Hz. At 50 Hz it has 1/60 in place of 1/100.
POSITION4 SEL|The speed that belongs to POSITION4.|1/100, 1/120, 1/250, 1/500, 1/1000, 1/2000, HALF, 180.0deg, 172.8deg, 144.0deg, 120.0deg, 90.0deg, 45.0deg|1/500|The list is for 59.94 Hz. At 50 Hz it has 1/60 in place of 1/100.
POSITION5 SEL|The speed that belongs to POSITION5.|1/100, 1/120, 1/250, 1/500, 1/1000, 1/2000, HALF, 180.0deg, 172.8deg, 144.0deg, 120.0deg, 90.0deg, 45.0deg|1/1000|The list is for 59.94 Hz. At 50 Hz it has 1/60 in place of 1/100.
POSITION6 SEL|The speed that belongs to POSITION6.|1/100, 1/120, 1/250, 1/500, 1/1000, 1/2000, HALF, 180.0deg, 172.8deg, 144.0deg, 120.0deg, 90.0deg, 45.0deg|1/2000|The list is for 59.94 Hz. At 50 Hz it has 1/60 in place of 1/100.
@168
## USER SW|What the user buttons do.
USER MAIN|The function of the USER MAIN button.|INHIBIT, S.GAIN, DS.GAIN, S.IRIS, I.OVR, S.BLK, B.GAMMA, D.ZOOM, ATW, ATW LOCK, Y GET, DRS, ASSIST, C.TEMP, FBC, WFM, AUD CH1/3, AUD CH2/4, REC SW, RET SW, PRE REC, SLOT SEL, USB MODE, PLAYLIST, LCD B.L, EVF CLR, REC MEDIA, REC DURING UPLOAD, UPLOAD LIST, STREAMING START, LOAD SETUP DATA|SLOT SEL|The meaning of each function is on page 71. A second choice sets how long to press: NORMAL (at once, the factory setting) or 1sec.
USER1|The function of the USER1 button.|INHIBIT, S.GAIN, DS.GAIN, S.IRIS, I.OVR, S.BLK, B.GAMMA, D.ZOOM, ATW, ATW LOCK, Y GET, DRS, ASSIST, C.TEMP, FBC, WFM, AUD CH1/3, AUD CH2/4, REC SW, RET SW, PRE REC, SLOT SEL, USB MODE, PLAYLIST, LCD B.L, EVF CLR, REC MEDIA, REC DURING UPLOAD, UPLOAD LIST, STREAMING START, LOAD SETUP DATA|S.GAIN|The meaning of each function is on page 71. A second choice sets how long to press: NORMAL (at once, the factory setting) or 1sec.
USER2|The function of the USER2 button.|INHIBIT, S.GAIN, DS.GAIN, S.IRIS, I.OVR, S.BLK, B.GAMMA, D.ZOOM, ATW, ATW LOCK, Y GET, DRS, ASSIST, C.TEMP, FBC, WFM, AUD CH1/3, AUD CH2/4, REC SW, RET SW, PRE REC, SLOT SEL, USB MODE, PLAYLIST, LCD B.L, EVF CLR, REC MEDIA, REC DURING UPLOAD, UPLOAD LIST, STREAMING START, LOAD SETUP DATA|DS.GAIN|The meaning of each function is on page 71. A second choice sets how long to press: NORMAL (at once, the factory setting) or 1sec.
SHOT MARK (U3)|The function of the SHOT MARKER button.|INHIBIT, Y GET, ASSIST, REC SW, RET SW, PRE REC, SLOT SEL, USB MODE, PLAYLIST, LCD B.L, SHOT MARK, REC DURING UPLOAD, UPLOAD LIST, STREAMING START, LOAD SETUP DATA|SHOT MARK|The meaning of each function is on page 71. A second choice sets how long to press: NORMAL (at once, the factory setting) or 1sec.
TEXT MEMO (U4)|The function of the TEXT MEMO button.|INHIBIT, Y GET, ASSIST, REC SW, RET SW, PRE REC, SLOT SEL, USB MODE, PLAYLIST, LCD B.L, TEXT MEMO, REC DURING UPLOAD, UPLOAD LIST, STREAMING START, LOAD SETUP DATA|TEXT MEMO|The meaning of each function is on page 71. A second choice sets how long to press: NORMAL (at once, the factory setting) or 1sec.
@169
## SW MODE|How switches and helping functions behave.
RET SW|What the RET button on the lens does. REC CHECK plays the last seconds. CAM RET shows the signal at SDI IN while you press.|INHIBIT, REC CHECK, CAM RET, ASSIST, D.ZOOM, EVF CLR, TEXT MEMO, SHOT MARK|REC CHECK
S.BLK LVL|How far super black lowers the black level.|−30, −20, −10, OFF|−10
AUTO KNEE SW|What the ON position of the AUTO KNEE switch starts: DRS, the auto knee (ON) or nothing (OFF).|DRS, ON, OFF|ON
SHD,ABB SW CTL|Also adjusts the black shading when you hold the AUTO W/B BAL switch at ABB for two seconds or longer.|oo|OFF
COLOR BARS|The type of colour bars.|SMPTE, FULL BARS, SPLIT, ARIB|SMPTE
FOCUS ASSIST|The help for focusing: enlarge the centre (EXPAND) or red outlines (IN RED).|EXPAND, IN RED|EXPAND
EXPAND MODE|When the enlarged picture ends: after 10 seconds, after another press, or at the start of recording.|10SEC, HOLD, UNTIL REC|10SEC
WFM|What a button with WFM shows: the waveform, the vector, or each in turn.|WAVE, VECTOR, WAVE/VECTOR|WAVE
WFM DISP|On which screen it appears.|VF, LCD, VF/LCD|VF/LCD
S.GAIN OFF|How super gain ends: also with the GAIN switch (L/M/H), or only with its own button.|L/M/H, S.GAIN|L/M/H
DS.GAIN OFF|How digital super gain ends: also with the GAIN switch (L/M/H), or only with its own button.|L/M/H, DS.GAIN|DS.GAIN
D.ZOOM x2|Two times in the digital zoom of a USER button.|oo|ON
@170
D.ZOOM x3|Three times in the digital zoom of a USER button.|oo|ON
D.ZOOM x4|Four times in the digital zoom of a USER button.|oo|ON
FBC(SHUTTER ON)|Allows flash band compensation while the SHUTTER switch is at ON.|ed|DISABLE
RC CHECK SW|What the CHECK/5 button of the remote control unit AJ-RC10G, or the REC CHK button of the extension control unit, does.|REC CHECK, PLAY|REC CHECK
## WHITE BALANCE MODE|How the white balance works.
FILTER INH|ON: two white balance memories for all filters. OFF: two for each CC filter, eight in all.|oo|ON
SHOCKLESS AWB|How slowly the picture changes when you move the WHITE BAL switch: about 1 (FAST), 2 (NORMAL), 3, 10 or 20 seconds, or at once (OFF).|FAST, NORMAL, SLOW1, SLOW2, SLOW3, OFF|NORMAL
AWB AREA|The part of the picture that the automatic white balance looks at.|25%, 50%, 90%|25%
AWB B|Position B as a memory, or as auto tracking white balance.|MEM, ATW|MEM
ATW SPEED|How fast auto tracking white balance follows.|NORMAL, SLOW, FAST|NORMAL
TEMP PRE SEL SW|Lets you choose the preset freely, or only 3200K and 5600K.|VAR, 3.2K/5.6K|VAR
COLOR TEMP PRE|The colour temperature at PRST. With VAR it goes from below 2300K to above 15000K.|3200K, 5600K|3200K|The manual does not list the steps in between, so this copy has the two fixed values.
AWB A TEMP|The colour temperature of memory A, from below 2300K to above 15000K.||3200K
AWB B TEMP|The colour temperature of memory B, from below 2300K to above 15000K.||3200K
@171
## USER SW GAIN|Which gains the S.GAIN and DS.GAIN buttons go through. You can tick more than one.
S.GAIN|Super gain: 30dB, 36dB and 42dB, each on or off.||30dB, 36dB, 42dB
DS.GAIN|Digital super gain, on top of the gain: 6dB, 10dB, 12dB, 15dB, 20dB, 24dB, 28dB and 34dB, each on or off. The shutter is off while it works.||6dB to 20dB
## LENS/IRIS|Automatic aperture.
A.IRIS LEVEL|The brightness that the automatic aperture aims for.|0…100|50
A.IRIS PEAK/AVE|A high value looks at the brightest parts, a low value at the average.|0…100|30
A.IRIS WINDOW|Where it measures: near the centre, near the bottom, or a spot in the centre.|NORM1, NORM2, CENTER|NORM1
S.IRIS LEVEL|The brightness that super iris aims for, for a subject against the light.|0…100|70
IRIS GAIN|Sets the strength of the aperture control on the camera or on the lens.|CAM, LENS|LENS|With older lenses that have an extender, keep it at LENS.
IRIS GAIN VALUE|The strength when CAM is chosen.|1…20|10
## AGC|Automatic gain.
AGC|Lets the camera set the gain.|oo|OFF
AGC LIMIT|The highest gain it may use.|3dB, 6dB, 12dB, 18dB|12dB
AGC POINT|The aperture where automatic gain takes over from the automatic aperture.|F5.6, F4.0, F2.8|F2.8
# CLIP|Work on clips: play, copy, delete, and their data. Only available while the thumbnail screen is open.
## PROPERTY|Information about clips and cards.
CLIP PROPERTY|Shows the details of a clip. Some can be corrected.
CARD STATUS|Shows the state of the cards in the slots.
CPS PASSWORD|The password for encrypted microP2 cards: load it from an SD card, type it, or delete it.|LOAD, SET, DELETE
SD CARD|Shows information about the SD memory card.
@172
REMAIN SETUP|Shows the space that is left, or the space that is used.|REMAIN, USED|REMAIN
FREE CAP. OF PARTITION|Shows the free space in a partition.|||Only with the thumbnails of a TYPE S storage device.
## .
REPOSITION|Which clips the thumbnail screen shows. NG CLIPS are the damaged ones.|ALL CLIP, SAME FORMAT CLIPS, SELECTED CLIPS, MARKED CLIPS, TEXT MEMO CLIPS, SLOT CLIPS, NG CLIPS|ALL CLIP
DELETE|Deletes the selected clips.|||A deleted clip cannot be brought back, also not when you stop halfway.
FORMAT|Erases a card.|SLOT 1, SLOT 2, SLOT 3, SLOT 4, SD CARD||Everything on the card is lost.
FORMAT(STORAGE)|Erases a storage device at the USB3.0 connector.|TYPE S, FAT||Only in USB storage mode. Everything on it is lost.
COPY|Copies the selected clips.|SLOT 1, SLOT 2, SLOT 3, SLOT 4, SD CARD, STORAGE, FTP, FTP(PROXY)||Do not switch off or take out the card while copying.
EXPORT|Writes whole cards to a storage device, or the SD card to an FTP server.|ALL SLOT, SLOT 1, SLOT 2, SLOT 3, SLOT 4, SD CARD
IMPORT|Writes whole cards back from a storage device or FTP server.|SLOT 1, SLOT 2, SLOT 3, SLOT 4, SD CARD||Only shown in the storage or FTP explorer.
REPAIR|Tries to repair a damaged clip with a yellow sign.
@173
RE-CONNECT|Joins the parts of a clip that was recorded over more than one card.
EXCH. THUMBNAIL|Uses the picture at a text memo as the thumbnail.
EXPLORE|Opens the information screen of a storage device or FTP server.|STORAGE, FTP
AUTHENTICATE|Asks for the CPS password of a card that is marked AUTH NG CARD.
CHANGE PARTITION NAME|Gives a partition of the storage device another name.|||Only for TYPE S, in the storage explorer.
DELETE LAST PARTITION|Deletes the last partition of the storage device.|||Only in the storage explorer.
DELETE FOLDER|Deletes folders on a FAT storage device.|||Only in the storage explorer.
## THUMBNAIL SETUP|How the thumbnail screen looks.
INDICATOR|Which signs stand with a clip: shot mark (MARKER), TEXT MEMO, WIDE and PROXY, or none (ALL HIDE).||all four|Signs for damaged, unknown and incomplete clips always show.
DATA DISPLAY|What stands at the time of each clip.|TC, UB, TIME, DATE, DATE TIME, CLIP NAME, USER CLIP NAME, SLOT, THUMBNAIL TC|TC
THUMBNAIL SIZE|Small with details (4 × 3), medium (4 × 3) or large (3 × 2).|SMALL, MEDIUM, LARGE|MEDIUM
@174
PB POSITION|Where playback starts: where it stopped, at the thumbnail, or at the start of the clip.|RESUME, THUMBNAIL TC, START TC|START TC
PROPERTY DISP.|Which details stand next to a small thumbnail, up to six of the 28 in the list on page 174.||USER CLIP NAME, START TC, REC DATE, NUM. OF AUDIO CH, AUDIO BIT
INFORMATION SEL.|Shows information about the clips or about a bonding device.|THUMBNAIL INFO., BONDING DEV. INFO.|THUMBNAIL INFO.
THUMBNAIL INFO.|The number of selected clips, their length, or the length of all clips shown.|NUM. OF CLIPS, DUR. OF SEL CLIPS, TOTAL DURATION|NUM. OF CLIPS
TEXT MEMO IND|Shows the text memo sign on all clips, or not on clips that only carry the card number as a memo.|ALL, HIDE CARD SERIAL|ALL
## STORAGE COPY SETUP|Writing to a storage device.
VERIFY|Checks the data after writing.|oo|ON|Only for TYPE S.
# REC/PB|Recording and playback.
@175
## REC FUNCTION|Special ways of recording.
RECORDING|Normal, one short cut at a time with pauses (INTERVAL), one short cut per press (ONE SHOT), or round and round over two cards (LOOP).|NORMAL, INTERVAL, ONE SHOT, LOOP|NORMAL|Only NORMAL with SDI at REC SIGNAL, or with AVC-G50 or AVC-G25.
HOLD|Remembers RECORDING after switching off.|oo|OFF
REC TIME|The length of one cut for INTERVAL and ONE SHOT, up to 59 seconds and 29 frames (24 frames at 50 Hz).||00s01frm
PAUSE TIME|The pause between two cuts for INTERVAL, up to almost 24 hours.||00h04min59s29frm|In a PAL region the factory setting is 00h04min59s24frm.
START DELAY|The wait after a press on REC for INTERVAL.|0s…10s|0s
ONE CLIP REC|Joins several recordings into one clip.|oo|OFF| Fixed when RECORDING is not NORMAL or REC SIGNAL is SDI. Not with SIMUL REC.
PRE REC|Also keeps the seconds before you press REC.|oo|OFF| Fixed when RECORDING is not NORMAL or REC SIGNAL is SDI.
PRE REC TIME|How many seconds before the press.|0s…8s|8s|With DV and DVCPRO it goes up to 15s.
SIMUL REC|Records the same on two cards.|oo|OFF|Not with ONE CLIP REC, with a proxy recording, or when RECORDING is not NORMAL.
@176
## REC/PB SETUP|Cards, files and lamps.
REC MEDIA|Records on P2 cards (slots 1 and 2) or on microP2 cards (slots 3 and 4).|P2, microP2|microP2|A card in the other slots is not used for recording.
FILE SPLIT|Cuts a long recording into files of 4 GB (SPLIT) or 128 seconds (SHORT SPLIT), or keeps one file (ONE FILE, for AVC-LongG on microP2 cards above 32 GB).|ONE FILE, SPLIT, SHORT SPLIT|SPLIT|A clip in one file cannot be copied to a P2 card, a 32 GB microP2 card or a storage device.
START TEXT MEMO|Adds a text memo at the start of each recording.|oo|OFF|Only with NORMAL at RECORDING.
P.ON REC SLOT SEL|After switching on: the slot that was used last, or slot 1 (or 3).|HOLD, SLOT 1/3|HOLD
REC START|Lets REC start during playback too (ALL).|ALL, NORMAL|NORMAL
REC TALLY|How the camera shows that it records: red lamps, a green lamp, or the word REC in the viewfinder.|RED, GREEN, CHAR|RED|With GREEN and CHAR the front, back and rear tally lamps stay dark.
ACCESS LED|The lamps at the P2 cards.|oo|ON
SEEK POS SEL|Where the FF and REW buttons jump to during a pause: the start of a clip, or also a text memo.|CLIP, CLIP&TEXT MEMO|CLIP
## DUAL CODEC SETUP|A small proxy file next to the main recording, or a stream.
CODEC USAGE|Makes a small proxy file next to the main recording, on the P2 card or also on the SD card, or a stream.|PROXY REC(P2), PROXY REC(P2&SD), STREAMING, OFF|OFF|Fixed at OFF with ONE FILE at FILE SPLIT.
@177
PROXY REC MODE|The quality of the proxy file.|STD 2CH MP4, LOW 2CH MOV, HQ 2CH MOV, HQ 4CH MOV, SHQ 2CH MOV, AVC-G6 2CH MOV|STD 2CH MP4|This is the list for 1080. 720 has HQ 2CH MOV (the factory setting there), SHQ 2CH MOV and AVC-G6 2CH MOV. SD has STD 2CH MP4 and LOW 2CH MOV.
STREAMING MODE|The quality of the stream.|LOW, HQ, AVC-G6, SHQ (QoS), AVC-G (QoS)|HQ
TC SUPER|Puts the time code into the proxy picture, at the top or at the bottom.|UPPER, LOWER, OFF|OFF|Not with 720P and not with AVC-G6 2CH MOV.
PROXY DISP|Shows information about the proxy recording. With OFF, warnings appear for three seconds.|oo|OFF|The same setting is in VF INDICATOR.
QoS MAX RATE|The highest data rate of the stream.|256Kbps, 512Kbps, 1Mbps, 1.5Mbps, 2.5Mbps, 3.5Mbps, 6Mbps, 9Mbps|9Mbps|Used when the camera starts the stream (START TRIGGER at CAMERA). 9Mbps is not possible with SHQ (QoS).
QoS MIN RATE|The lowest data rate of the stream.|256Kbps, 512Kbps, 1Mbps, 1.5Mbps, 2.5Mbps, 3.5Mbps, 6Mbps, 9Mbps|256Kbps|Used when the camera starts the stream (START TRIGGER at CAMERA).
STREAMING LATENCY|NORMAL for a steady stream, SHORT for less delay.|NORMAL, SHORT|NORMAL|Used when the camera starts the stream (START TRIGGER at CAMERA).
## TC/UB|Time code and user bits.
UBG MODE|What goes into the user bits: your own value, the time, the date, the value at TC IN (EXT), the time code, camera data, or the value that goes on from the card (REGEN).|USER, TIME, DATE, EXT, TCG, FRAME RATE, REGEN|USER
VITC UBG MODE|The same for the user bits in the VITC.|USER/EXT, TIME, DATE, TCG, FRAME RATE, REGEN|USER/EXT|Not shown at 720P. FRAME RATE is used there.
@178
DF MODE|Drop frame or non-drop frame.|DF, NDF|DF|Not shown at 50 Hz.
TCG SET HOLD|After switching on, starts again from the time code that you set.|oo|OFF
FIRST REC TC|The first time code after switching on or changing cards: from the camera (PRESET), or on from the last clip on the card (REGEN).|PRESET, REGEN|REGEN|REGEN needs the right date and time.
TC OUT|At TC OUT: always the generator, or during playback the time code of the clip.|TCG, TCG/TCR|TCG
TC OUTPUT REF|Times TC OUT to the incoming time code, or to the outgoing picture.|TC IN, VIDEO OUT|TC IN
REC CHECK REGEN|After REC CHECK, goes on from the last time code on the card.|oo|OFF
## REC META DATA|Data that is stored with each clip.
LOAD|Reads a metadata file from the SD card.
RECORD|Adds the loaded data to each recording.|oo|OFF
USER CLIP NAME|The clip name. With RECORD at ON: the loaded name (TYPE1), or that name with a counter (TYPE2). With OFF: the same as GLOBAL CLIP ID (TYPE1) or as CLIP NAME (TYPE2).|TYPE1, TYPE2|TYPE1
CARD SERIAL|Stores the serial number and type of the card in a text memo.|oo|OFF
INITIALIZE|Clears all loaded data.
PROPERTY|Shows the loaded data, so that you can correct it.|||Only while the thumbnail screen is open.
LANGUAGE|The language for these data.|ENGLISH, JAPANESE|JAPANESE|Only shown with NTSC (J) at AREA SELECT.
@179
# I/F SETUP|Outputs, inputs, audio, network, LCD monitor and battery.
## OUTPUT SEL|What comes out of the connectors.
OUTPUT ITEM|The text over the outgoing picture: only the menu, the time code, or everything from the viewfinder.|MENU ONLY, TC, STATUS|MENU ONLY
SDI OUT1|Output at SDI OUT1.|oo|ON
SDI OUT1 MODE|During playback, SDI OUT1 gives the clip (MEM) or still the camera (CAM).|MEM, CAM|MEM
SDI OUT1 CHAR|Text over the picture at SDI OUT1.|oo|OFF
SDI OUT2|Output at SDI OUT2.|oo|OFF
VIDEO OUT|Output at VIDEO OUT.|oo|OFF
SDI2/HDMI OUT|The same format as the camera, or a smaller SD picture.|SYSTEM MODE, DOWNCON|SYSTEM MODE
1080P SDI2/HDMI OUT|At 1080P: leaves the output progressive, or turns it into 1080i.|1080P, 1080i|1080P|Not used with DOWNCON at SDI2/HDMI OUT.
3G-SDI OUT|The type of 3G-SDI at 1080P.|LEVEL-A, LEVEL-B|LEVEL-B
MONITOR OUT MODE|During playback, the monitor outputs give the clip (MEM) or still the camera (CAM).|MEM, CAM|MEM
MONITOR OUT ZEBRA|Zebra at SDI OUT2, HDMI OUT and VIDEO OUT.|oo|OFF
SDI EDH|Adds an error check to SD SDI.|oo|ON
@180
HDSDI REMOTE|Lets REC on the camera also start a recorder at SDI OUT1 or SDI OUT2.|oo|OFF|Not with interval, one-shot and loop recording.
THUMBNAIL OUT|Sends the thumbnail screen to the outputs too.|oo|OFF
## SDI OUT1 MARKER|Markers in the picture at SDI OUT1.
MARKER SW|All these markers on or off.|oo|OFF
CENTER MARK|The mark in the centre: 1 large cross, 2 large with an open centre, 3 small cross, 4 small with an open centre.|1, 2, 3, 4, OFF|1
SAFETY MARK|The shape of the safety zone: 1 a box, 2 only the corners.|1, 2, OFF|2
SAFETY AREA|The size of the safety zone.|80%…100%|90%
FRAME MARK|Shows a frame for another picture shape.|oo|OFF
FRAME SIG|The shape of that frame. VISTA is 16:8.65 and CNSCO is 16:6.81.|4:3, 13:9, 14:9, VISTA, CNSCO|4:3
USER BOX|Shows a box of your own at SDI OUT1.|oo|OFF
USER BOX WIDTH|The width of the box.|1…100|13
USER BOX HEIGHT|The height of the box.|1…100|13
USER BOX H POS|The place of its centre from left to right.|−50…50|0
USER BOX V POS|The place of its centre from top to bottom.|−50…50|0
## MONI OUT MARKER|Markers in the picture at SDI OUT2, HDMI OUT and VIDEO OUT.
CENTER MARK|The mark in the centre: 1 large cross, 2 large with an open centre, 3 small cross, 4 small with an open centre.|1, 2, 3, 4, OFF|1
SAFETY MARK|The shape of the safety zone: 1 a box, 2 only the corners.|1, 2, OFF|2
SAFETY AREA|The size of the safety zone.|80%…100%|90%
FRAME MARK|Shows a frame for another picture shape.|oo|OFF
FRAME SIG|The shape of that frame. VISTA is 16:8.65 and CNSCO is 16:6.81.|4:3, 13:9, 14:9, VISTA, CNSCO|4:3
USER BOX|Shows a box of your own at the monitor outputs.|oo|OFF
USER BOX WIDTH|The width of the box.|1…100|13
USER BOX HEIGHT|The height of the box.|1…100|13
USER BOX H POS|The place of its centre from left to right.|−50…50|0
USER BOX V POS|The place of its centre from top to bottom.|−50…50|0
@181
## DOWNCON SETTING|The smaller SD picture.
DOWNCON MODE|Fits a wide picture into 4:3: cut the sides, bars above and below, or squeeze.|SIDE CROP, LETTER BOX, SQUEEZE|SQUEEZE
DETAIL|Extra sharpening for this picture.|oo|ON
H.DTL LEVEL|Strength of that sharpening from left to right.|0…31|8
V.DTL LEVEL|Strength of that sharpening from top to bottom.|0…31|4
DTL CORING|Keeps noise out of that sharpening.|0…15|1
H.DTL FREQ.|How fine the detail is that gets sharpened.|2.5MHz, 3MHz, 3.5MHz, 4MHz, 4.5MHz|3.5MHz
2D LPF|A filter against false colours in fine patterns.|oo|OFF
@182
## GENLOCK|Running in step with other equipment.
GENLOCK|The clock of the camera itself, the signal at GENLOCK IN, or the signal at SDI IN.|INT, GL IN, SDI IN|INT|With SDI at REC SIGNAL the camera always follows SDI IN.
GL PHASE|Which output runs in step with GENLOCK IN: HD SDI, or the smaller SD picture. The two are about 90 lines apart.|HD SDI, COMPOSITE|HD SDI|Not shown in SD mode.
H PHASE COARSE|Large horizontal timing steps.|−100…100|0
H PHASE FINE|Small horizontal timing steps.|−100…100|0
## MIC/AUDIO|Microphones, levels and monitoring.
VR SELECT|Which pair of channels the audio dials work on. The other pair is automatic, or set in this menu.|CH1/2, CH3/4|CH1/2
FRONT VR CH1(CH3)|For which input the F.AUDIO LEVEL dial at the front works on channel 1.|FRONT, W.L., REAR, ALL, OFF|OFF| With CH3/4 at VR SELECT this line belongs to the channel in brackets.
FRONT VR CH2(CH4)|For which input the F.AUDIO LEVEL dial at the front works on channel 2.|FRONT, W.L., REAR, ALL, OFF|OFF| With CH3/4 at VR SELECT this line belongs to the channel in brackets.
AUTO LVL CH3(CH1)|Automatic level for channel 3.|oo|ON| With CH3/4 at VR SELECT this line belongs to the channel in brackets.
AUTO LVL CH4(CH2)|Automatic level for channel 4.|oo|ON| With CH3/4 at VR SELECT this line belongs to the channel in brackets.
LVL CONTROL CH3(CH1)|The level of channel 3, when its automatic level is off.|0…100|70| With CH3/4 at VR SELECT this line belongs to the channel in brackets.
LVL CONTROL CH4(CH2)|The level of channel 4, when its automatic level is off.|0…100|70| With CH3/4 at VR SELECT this line belongs to the channel in brackets.
@183
MIC LOWCUT CH1|Cuts rumble and wind on channel 1, for one kind of input.|FRONT, W.L., REAR, OFF|OFF|Set for each input: FRONT for the microphone on the camera, W.L. for the wireless receiver, REAR for the connectors at the back.
MIC LOWCUT CH2|Cuts rumble and wind on channel 2, for one kind of input.|FRONT, W.L., REAR, OFF|OFF|Set for each input: FRONT for the microphone on the camera, W.L. for the wireless receiver, REAR for the connectors at the back.
MIC LOWCUT CH3|Cuts rumble and wind on channel 3, for one kind of input.|FRONT, W.L., REAR, OFF|OFF|Set for each input: FRONT for the microphone on the camera, W.L. for the wireless receiver, REAR for the connectors at the back.
MIC LOWCUT CH4|Cuts rumble and wind on channel 4, for one kind of input.|FRONT, W.L., REAR, OFF|OFF|Set for each input: FRONT for the microphone on the camera, W.L. for the wireless receiver, REAR for the connectors at the back.
LIMITER CH1|Limits loud peaks on channel 1.|oo|OFF|Not while the level is automatic.
LIMITER CH2|Limits loud peaks on channel 2.|oo|OFF|Not while the level is automatic.
LIMITER CH3|Limits loud peaks on channel 3.|oo|OFF|Not while the level is automatic.
LIMITER CH4|Limits loud peaks on channel 4.|oo|OFF|Not while the level is automatic.
TEST TONE|A tone with the colour bars: on all channels if CH1 is at FRONT (NORMAL), always, or on each of channels 1 and 2 that is at FRONT (CHSEL).|NORMAL, ALWAYS, CHSEL, OFF|NORMAL
FRONT MIC POWER|Phantom power for the microphone at MIC IN.|oo|ON
REAR MIC POWER|Phantom power for the microphones at the back.|oo|ON|With OFF there is no power, also not with the switch at +48V.
MONITOR SELECT|What ST on the MONITOR SELECT switch gives: stereo, or both channels mixed.|STEREO, MIX|STEREO
FRONT MIC LEVEL|The input level of MIC IN.|−40dB, −50dB|−40dB
REAR MIC CH1/3 LVL|The input level of a microphone at AUDIO IN CH1/3.|−50dB, −60dB|−60dB
@184
REAR MIC CH2/4 LVL|The input level of a microphone at AUDIO IN CH2/4.|−50dB, −60dB|−60dB
REAR LINE IN LVL|The line level of the inputs at the back.|−3dB, 0dB, 4dB|4dB|In a PAL region the factory setting is 0dB.
AUDIO OUT LVL|The level at AUDIO OUT.|−3dB, 0dB, 4dB|4dB|In a PAL region the factory setting is 0dB.
HEADROOM|The room above the standard level.|18dB, 20dB|20dB|In a PAL region the factory setting is 18dB.
WIRELESS WARN|Warns when the wireless microphone has bad reception.|oo|OFF
WIRELESS TYPE|A wireless receiver with one or two channels.|SINGLE, DUAL|SINGLE
## USB/LAN|USB, network, upload and streaming.
USB MODE SELECT|What USB is for: a storage device at the camera, or the camera as a card reader on a computer.|STORAGE, DEVICE|STORAGE|Fixed while USB MODE is ON.
USB MODE|Starts the chosen USB mode.|oo|OFF|Always OFF after switching on. As a card reader the menu does not open: press EXIT to leave.
NETWORK SEL|The way to the network: wireless, a 4G/LTE modem, or the LAN connector.|WLAN, 4G/LTE, LAN, OFF|OFF|The camera must restart after a change.
- NETWORK FUNC|What a computer or tablet on the network may do.
HTTP SERVER|Shows clips in a web browser, with or without control of recording and time code.|BROWSE, BROWSE (+CTRL), DISABLE|DISABLE
PLAYLIST|The playlist edit mode.|oo|OFF
IP REMOTE|Lets the remote operation panel AK-HRP200G work over the network.|ed|DISABLE|The REMOTE connector then does not work.
USER ACCOUNT|The name of the user account.
ACCOUNT LIST|Shows the accounts. Here you add and delete them, or change a password.
- FTP CLIENT SERVICE|Sending clips to a server.
SETTING DATA|Takes the settings from the camera, or straight from the SD card.|INTERNAL, SD CARD|INTERNAL|With SD CARD, put the card in before you switch the camera on.
SERVER URL|The name or address of the server.
LOGIN USER|The user name for the server.
@185
LOGIN PASSWORD|The password for the server.
SSH|Sends files through SSH.|ed|DISABLE
SSH PORT|The port for SSH, the same as on the server.||22
LOAD (SD CARD)|Reads these settings from the SD card.
SAVE (SD CARD)|Writes these settings to the SD card.
REC DURING UPLOAD|Lets you record while clips are being sent.|ed|DISABLE
AUTO COPY|Puts every new clip on the upload list by itself: only the proxy, or the full clip with its proxy.|REC CLIP(PROXY), REC CLIP, DISABLE|DISABLE
UPLOAD LIST|Shows the clips that are waiting to be sent.
SAVE LOG (SD CARD)|Writes the last 1000 lines of the upload list to the SD card.
- STREAMING SETTING|Live video over the network.
START TRIGGER|Who starts the stream: the camera, or a receiver on the network.|CAMERA, RECEIVER|RECEIVER
SETTING DATA|Takes the settings from the camera, or straight from the SD card.|INTERNAL, SD CARD|INTERNAL|With SD CARD, put the card in before you switch the camera on.
SERVER ADDR.|The address of the device that receives the stream.|||Used when the camera starts the stream (START TRIGGER at CAMERA).
RTSP PORT|The RTSP port of the receiver.||554|Used when the camera starts the stream (START TRIGGER at CAMERA).
LOAD (SD CARD)|Reads the settings for the stream from the SD card.
SAVE (SD CARD)|Writes the settings for the stream to the SD card.
START|Starts or stops the stream from the camera.|oo||Used when the camera starts the stream (START TRIGGER at CAMERA).
- LAN PROPERTY|The LAN connector.
MAC ADDRESS|Shows the hardware address of the LAN connector.
DHCP|Gets an address by itself.|ed|ENABLE|Cannot be on together with DHCP SERVER.
IP ADDRESS|The address of the camera, when DHCP is off.||192.168.0.1
SUBNET MASK|The subnet mask, when DHCP is off.||255.255.255.0
DEFAULT GATEWAY|The gateway, when DHCP is off.||192.168.0.254
PRIMARY DNS|The first DNS server, when DHCP is off.||0.0.0.0
SECONDARY DNS|The second DNS server, when DHCP is off.||0.0.0.0
DHCP SERVER|Lets the camera hand out addresses to other devices on the wired network.|ed|DISABLE
- WIRELESS PROPERTY|The wireless module.
MAC ADDRESS|Shows the hardware address of the wireless LAN.
@186
TYPE|Connects straight to a phone, tablet or computer (DIRECT), or through an access point (INFRA).|DIRECT, INFRA|DIRECT
SSID INPUT MODE|Choose the access point from a list, or type its name.|SELECT, MANUAL|SELECT|Only with INFRA at TYPE.
SSID|The name of the network.||AJ-PX5000
BAND|The radio band.|2.4GHz, 5GHz|2.4GHz
CHANNEL (2.4GHz)|The channel for DIRECT at 2.4GHz.|AUTO, CH1, CH6, CH11|AUTO
CHANNEL (5GHz)|The channel for DIRECT at 5GHz.|AUTO, CH36, CH40, CH44, CH48, CH149, CH153, CH157, CH161, CH165|AUTO|The list depends on the wireless module.
ENCRYPTION|The type of encryption.|WPA-TKIP, WPA-AES, WPA2-TKIP, WPA2-AES, NONE|WPA2-AES
ENCRYPT KEY|The key: 8 to 63 characters, or 64 hexadecimal digits.|||The factory key is printed in the manual, so set your own.
DHCP|Gets an address by itself, with INFRA at TYPE.|ed|ENABLE
IP ADDRESS|The address of the camera, when DHCP is off.||192.168.0.1
SUBNET MASK|The subnet mask, when DHCP is off.||255.255.255.0
DEFAULT GATEWAY|The gateway, when DHCP is off.||192.168.0.254
PRIMARY DNS|The first DNS server, when DHCP is off.||0.0.0.0
SECONDARY DNS|The second DNS server, when DHCP is off.||0.0.0.0
DHCP SERVER|Lets the camera hand out addresses to other devices, with DIRECT at TYPE.|ed|ENABLE
- 4G/LTE PROPERTY|A 4G/LTE modem.
APN|The access point name from your provider.
USER ID|The user name from your provider.
PASSWORD|The password from your provider.
DIAL NO.|The number to dial, from your provider.
- NETWORK TOOLS|Checks for the connection.
LOG DISPLAY|Shows the log of the connection.
STATUS DISPLAY|Shows the state of the network.
INITIALIZE|Puts the network settings back to the factory settings.
PING|Tests the connection to an address.
- .
## LCD MONITOR|The screen on the side of the camera.
BACKLIGHT|The brightness of the light behind the screen.|−3, −2, −1, 0, 1|0
BRIGHTNESS|The brightness of the picture.|−15…15|0
COLOR LEVEL|The colour of the picture.|−15…15|0
@187
CONTRAST|The contrast of the picture.|−30…30|0
SELF SHOOT|Mirrors the picture when you film yourself.|NORMAL, MIRROR|MIRROR
VF/LCD CHAR|Text over the picture on both screens, only on the LCD monitor (VF-OFF) or only in the viewfinder (LCD-OFF).|ON, VF-OFF, LCD-OFF|ON
## BATTERY/P2CARD|Batteries, cards and their warnings.
BATTERY SELECT|The type of battery on the camera. TYPE A, B and C are for other batteries. BATT STAT and ENDURA STAT use the percentage that the battery sends.|HYTRON140, DIONIC90, ENDURA10, PAG L96e, TYPE A, TYPE B, TYPE C, BATT STAT, ENDURA STAT|DIONIC90
EXT DC IN SELECT|What is connected to DC IN.|DC PWR SUPPLY, HYTRON140, DIONIC90, ENDURA10, PAG L96e, TYPE A, TYPE B, TYPE C|DC PWR SUPPLY
BATT NEAR END ALARM|A sound when the battery is almost empty.|oo|OFF
BATT NEAR END CANCEL|Lets you stop that sound and warning with the MCK/MCL switch.|oo|ON
BATT END ALARM|A sound for the battery end warning.|oo|ON
BATT REMAIN FULL|The percentage at which the battery bar is full.|70%, 100%|70%
CARD NEAR END ALARM|A sound when the P2 card is almost full.|oo|OFF
CARD NEAR END TIME|How long before the end the card warning comes.|2min, 3min|2min
CARD END ALARM|A sound when the P2 card is full.|oo|ON
CARD REMAIN/Seg|How much time one block of the card bar stands for.|3min/Seg, 5min/Seg|3min/Seg
## BATTERY SETTING|The voltages that count as full, almost empty and empty.
@188
BATTERY MODE|Automatic, or your own values below.|AUTO, MANUAL|AUTO
HYTRON140 NEAR END|The voltage that counts as almost empty for HYTRON140.|12.0V…15.0V|13.1V|Only with MANUAL at BATTERY MODE.
DIONIC 90 NEAR END|The voltage that counts as almost empty for DIONIC90.|12.0V…15.0V|13.7V|Only with MANUAL at BATTERY MODE.
ENDURA10 NEAR END|The voltage that counts as almost empty for ENDURA10.|12.0V…15.0V|13.4V|Only with MANUAL at BATTERY MODE.
PAG L96e NEAR END|The voltage that counts as almost empty for PAG L96e.|12.0V…15.0V|13.0V|Only with MANUAL at BATTERY MODE.
TYPE A FULL|The voltage that counts as full for a TYPE A battery.|13.0V…17.0V|15.6V|From the factory it fits the IDX ENDURA ELITE.
TYPE A NEAR END|The voltage that counts as almost empty for a TYPE A battery.|11.0V…15.0V|13.2V|From the factory it fits the IDX ENDURA ELITE.
TYPE A END|The voltage that counts as empty for a TYPE A battery.|11.0V…15.0V|12.5V|From the factory it fits the IDX ENDURA ELITE.
TYPE B FULL|The voltage that counts as full for a TYPE B battery.|13.0V…17.0V|15.9V|From the factory it fits the Anton/Bauer DIONIC HC.
TYPE B NEAR END|The voltage that counts as almost empty for a TYPE B battery.|11.0V…15.0V|12.9V|From the factory it fits the Anton/Bauer DIONIC HC.
TYPE B END|The voltage that counts as empty for a TYPE B battery.|11.0V…15.0V|12.5V|From the factory it fits the Anton/Bauer DIONIC HC.
TYPE C FULL|The voltage that counts as full for a TYPE C battery.|13.0V…17.0V|15.9V|
TYPE C NEAR END|The voltage that counts as almost empty for a TYPE C battery.|11.0V…15.0V|13.2V|
TYPE C END|The voltage that counts as empty for a TYPE C battery.|11.0V…15.0V|12.5V|
BATT STAT NEAR END|The percentage that counts as almost empty for a battery that sends its charge.|4%, 5%, 6%, 7%, 8%, 9%, 10%, 12%, 14%, 16%, 18%, 20%|5%|Without a percentage from the battery, the camera uses the voltage of TYPE A.
@189
BATT STAT END|The percentage that counts as empty for a battery that sends its charge.|1%…10%|1%|Without a percentage from the battery, the camera uses the voltage of TYPE A.
ENDURA STAT NEAR END|The percentage that counts as almost empty for an IDX ENDURA battery that sends its charge.|4%, 5%, 6%, 7%, 8%, 9%, 10%, 12%, 14%, 16%, 18%, 20%|5%|Without a percentage from the battery, the camera uses the voltage of TYPE A.
ENDURA STAT END|The percentage that counts as empty for an IDX ENDURA battery that sends its charge.|1%…10%|1%|Without a percentage from the battery, the camera uses the voltage of TYPE A.
# FILE|Saving and loading settings. Not available while the thumbnail screen is open or during playback.
## SETUP DATA (SD CARD)|Menu settings on an SD card.
LOAD|Reads a settings file from the card.
SAVE|Writes over a file that is already on the card.
SAVE AS|Writes a new file with its own name and title.
## SETUP DATA SELECT|Which parts of the menu go into a settings file.
SYSTEM|Takes the SYSTEM menu along.|✔, no ✔|no ✔
CAMERA ID|Takes the camera ID along.|✔, no ✔|no ✔
USER MENU SEL|Takes the choice for the USER MENU along.|✔, no ✔|✔
PAINT(LEVEL)|Takes the values in the PAINT menu along.|✔, no ✔|✔
PAINT([S]SELECT)|Takes the lines with [S] in the PAINT menu along.|✔, no ✔|✔
VF|Takes the VF menu along.|✔, no ✔|✔
CAMERA|Takes the CAMERA menu along.|✔, no ✔|✔
REC/PB|Takes the REC/PB menu along.|✔, no ✔|✔
CLIP|Takes the CLIP menu along.|✔, no ✔|✔
I/F SETUP|Takes the I/F SETUP menu along.|✔, no ✔|✔
MAINTENANCE|Takes the MAINTENANCE menu along.|✔, no ✔|✔
OPTION MENU|Takes the OPTION MENU along.|✔, no ✔|no ✔
@190
## CAC FILE (SD CARD)|Files that correct the colour fringes of a lens.
LOAD|Reads a correction file from the SD card into the number that you choose.
DELETE|Deletes a correction file from the SD card.
## LENS FILE|Lens files in the camera.
LOAD|Loads a lens file and uses it.
SAVE|Saves the current lens settings with a title and number.
CLEAR ALL FILE|Clears all lens files.
## LENS FILE (SD CARD)|Lens files on an SD card, in sets of eight.
LOAD|Reads a set of eight into the camera.
SAVE|Writes the set of eight to the card.
## SCENE|Scene files in the camera.
LOAD|Loads a scene file.
SAVE|Saves the current settings as a scene file with a title and number.
CLEAR|Puts a scene file back to the factory settings.
## SD CARD PROPERTY|Information about the SD card.
SD STANDARD|Shows if the card is formatted to the SD, SDHC or SDXC standard.
USED|Shows the space that is used.
BLANK|Shows the space that is free.
TOTAL|Shows the size of the card.
PROXY REM|Shows how much proxy recording still fits.
NUMBER OF CLIPS|Shows the number of clips.
PROTECT|Shows the write protection.
## .
FORMAT SD CARD|Erases the SD card.
LOAD USER DATA|Loads the settings that you kept with SAVE USER DATA.
## INITIALIZE|Back to a known set of settings.
LOAD FACTORY DATA|Puts all menus back to the factory settings.|||Scene files, user data, lens files and black shading data stay.
SAVE USER DATA|Keeps the current settings in the camera as your own set.
@191
# MAINTENANCE|Checks and corrections. Not available while the thumbnail screen is open.
## SYSTEM CHECK|A test of the whole path from sensor to output.
COLOR CHECK|Shows the red, green and blue level near the centre in the viewfinder.
## LENS ADJ.|Setting up the aperture of the lens.
F2.8 ADJ.|Sets the aperture to F2.8, so that you can adjust the lens to it.|oo|OFF
F16 ADJ.|Sets the aperture to F16, so that you can adjust the lens to it.|oo|OFF
## BLACK SHADING|Evens out black over the picture.
CORRECT|This correction on or off.|oo|ON
DETECTION(DIG)|Measures and corrects now.
## WHITE SHADING|Evens out white over the picture.
CORRECT|This correction on or off.|oo|ON
R H SAW|White shading of red: the sawtooth shape across the picture.|−255…255|0
R H PARA|White shading of red: the parabola shape across the picture.|−255…255|0
R V SAW|White shading of red: the sawtooth shape up and down the picture.|−255…255|0
R V PARA|White shading of red: the parabola shape up and down the picture.|−255…255|0
G H SAW|White shading of green: the sawtooth shape across the picture.|−255…255|0
G H PARA|White shading of green: the parabola shape across the picture.|−255…255|0
G V SAW|White shading of green: the sawtooth shape up and down the picture.|−255…255|0
G V PARA|White shading of green: the parabola shape up and down the picture.|−255…255|0
B H SAW|White shading of blue: the sawtooth shape across the picture.|−255…255|0
B H PARA|White shading of blue: the parabola shape across the picture.|−255…255|0
B V SAW|White shading of blue: the sawtooth shape up and down the picture.|−255…255|0
B V PARA|White shading of blue: the parabola shape up and down the picture.|−255…255|0
## LENS FILE ADJ.|Corrections for one lens, saved in a lens file.
LENS FILE ADJ. MODE|While you adjust a lens, switches off the gain and flare of the PAINT menu.|oo|OFF
LENS R GAIN OFFSET|Corrects red for this lens.|−200…200|0
LENS B GAIN OFFSET|Corrects blue for this lens.|−200…200|0
LENS R FLARE|Corrects stray light in red for this lens.|0…100||The manual gives no factory setting.
LENS G FLARE|Corrects stray light in green for this lens.|0…100||The manual gives no factory setting.
LENS B FLARE|Corrects stray light in blue for this lens.|0…100||The manual gives no factory setting.
@192
## CAC ADJ.|Correction of colour fringes.
CAC CONTROL|This correction on or off.|oo|ON
LIST/DELETE|Shows the 32 places for correction files, and deletes one.|No1, No2, No3, No4, No5, No6, No7, No8, No9, No10, No11, No12, No13, No14, No15, No16, No17, No18, No19, No20, No21, No22, No23, No24, No25, No26, No27, No28, No29, No30, No31, No32|No1
# SYSTEM|Recording format, region, GPS and version.
## SYSTEM MODE|What the camera records.
LINE&FREQ|The number of lines and the frequency.|1080-59.94P, 1080-50P, 1080-59.94i, 1080-50i, 1080-23.98PsF, 720-59.94P, 720-50P, 480-59.94i, 576-50i|1080-59.94i|Another frequency needs a restart. In a PAL region the factory setting is 1080-50i.
REC FORMAT|The codec and frame rate of the recording. The table on page 57 shows what belongs to each choice at LINE&FREQ.|AVC-I200/60P, AVC-I200/60i, AVC-I200/50P, AVC-I200/50i, AVC-I200/30PN, AVC-I200/24PN, AVC-I200/25PN, AVC-I100/60P, AVC-I100/60i, AVC-I100/50P, AVC-I100/50i, AVC-I100/30PN, AVC-I100/24PN, AVC-I100/25PN, AVC-I50/60i, AVC-I50/50P, AVC-I50/50i, AVC-G50/60P, AVC-G50/60i, AVC-G50/50P, AVC-G50/50i, AVC-G50/30PN, AVC-G50/24PN, AVC-G50/25PN, AVC-G25/60P, AVC-G25/60i, AVC-G25/50P, AVC-G25/50i, AVC-G25/30PN, AVC-G25/24PN, AVC-G25/25PN, AVC-G12/60P, AVC-G12/60i, AVC-G12/50P, AVC-G12/50i, AVC-G12/30PN, AVC-G12/24PN, AVC-G12/25PN, DVCPRO HD/60P, DVCPRO HD/60i, DVCPRO HD/50P, DVCPRO HD/50i, DVCPRO50/60i, DVCPRO50/50i, DVCPRO/60i, DVCPRO/50i, DV/60i, DV/50i||This list holds every format of the manual. The camera only shows those that fit LINE&FREQ.
AUDIO SMPL RES|The depth of the sound.|16BIT, 24BIT|16BIT|A choice with AVC-Intra 100 and 50. AVC-LongG 50 and 25 need 24BIT, DVCPRO and DV need 16BIT.
REC SIGNAL|Records the camera, or the signal at SDI IN.|CAM, SDI|CAM|Always CAM after switching on.
@193
ASPECT|The picture shape in SD.|16:9, 4:3|16:9|Only in SD.
SCAN REVERSE|Turns the picture upside down and left to right, for anamorphic and film lenses.|oo|OFF
COMPRESSION MODE|DARK gives fewer compression errors in very dark parts.|NORMAL, DARK|NORMAL|Only with DVCPRO HD at 720P.
## SYSTEM SETUP|Setup level and GPS.
SETUP(7.5%)|The black step of 7.5% in the analogue picture.|oo|ON|From the factory OFF in Japan and in PAL regions.
GPS|Stores the place with each clip, from the built-in receiver or from another device on the network.|INTERNAL, EXTERNAL, OFF|OFF
P.OFF GPS DATA|After switching on, uses the last known place until there is a new one, or no place.|HOLD, CLEAR|CLEAR
P.OFF LCD DISPLAY|Keeps the time code on the display window working while the camera is off. OFF saves the battery.|oo|ON
## HOURS METER|Hours of use.
OPERATION|Shows how long the camera has been on in total.
P.ON TIMES|Shows how often it was switched on.
## VERSION|Names and numbers of this camera.
VERSION|Shows the version, model name, serial number, network ID and unique ID.
## .
UPDATE|Installs new camera software from the SD card.|||Only with an update file on the card.
@151
# USER MENU SEL|Chooses what the USER MENU shows. That is the short menu that opens with one press on MENU. Tick lines or whole pages, up to 64.
@194
# OPTION MENU|A separate menu. Hold LIGHT and press MENU to open it.
## OPTION|Lock and fan.
ENG SECURITY|Keeps every menu closed except the USER MENU.|oo|OFF|Ask your dealer to undo it.
FAN MODE|Lets the fan run when the camera gets warm, or keeps it still.|AUTO, OFF|AUTO|With OFF the camera can get too warm to work. It is AUTO again after switching on.
## AREA SETTING|The region.
AREA SELECT|The region where you use the camera. NTSC (J) is Japan.|NTSC, NTSC (J), PAL|NTSC|The camera asks for it at the first start.
`;
/* ---- turn the text into menus: [{n,what,p,scr:[{n,what,p,items:[{n,what,opts,def,warn,p}|{h,what}]}]}] ; {h} opens a deeper level, {h:''} closes it. A › in {h} stands for one more level ---- */
const M=[];let p=152,m,s;
for(const raw of TXT.split('\n')){const l=raw.trim();if(!l)continue;
 if(l[0]=='@'){p=+l.slice(1);continue}
 if(l.startsWith('# ')){const [n,w]=l.slice(2).split('|');M.push(m={n,what:w,p,scr:[]});s=null;continue}
 if(l.startsWith('## ')){const [n,w]=l.slice(3).split('|');m.scr.push(s={n:n=='.'?'':n,what:w||'',p,items:[]});continue}
 if(l.startsWith('- ')){const [n,w]=l.slice(2).split('|');s.items.push({h:n=='.'?'':n,what:w||'',p});continue}
 let [n,what,o='',d,warn]=l.split('|');o=o=='oo'?'ON, OFF':o=='ed'?'ENABLE, DISABLE':o;
 s.items.push({n,what,opts:o,def:d||'',warn:(warn||'').trim(),p})}
window.PX50_MENUS=M;
})();

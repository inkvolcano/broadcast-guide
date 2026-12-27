/* Panasonic AJ-HPX3100 menu (manual p. 157-198, thumbnail menu p. 118-135). Names, options and factory settings follow the operating instructions VQT3A79-5(E); explanations are in our own words.
   One line per setting:  NAME | what it does | options | factory setting | note.   # = menu, ## = screen inside it, @ = manual page.  "oo" = ON, OFF. */
(()=>{
const TXT=`
@162
# SYSTEM SETTING|Format, recording functions, outputs, LCD monitor and synchronisation.
## SYSTEM MODE|The recording format and what is recorded.
SYSTEM MODE|The frequency and the recording format of the camera.|1080-59.94i, 1080-50i, 480-59.94i, 576-50i|1080-59.94i|Switch the camera off and on again after a change. Not shown with a remote control unit or extension control unit connected.
REC SIGNAL|What is recorded: the camera picture or the signal on SDI IN.|CAM, SDI|CAM|It is CAM again after switching on.
REC FORMAT|The codec. PN formats store only the real frames. The list depends on SYSTEM MODE. This is the one for 1080-59.94i.|DVCPROHD/60i, AVC-I100/60i, AVC-I100/30PN, AVC-I100/24PN, AVC-I50/60i, AVC-I50/30PN, AVC-I50/24PN|AVC-I100/60i|At 1080-50i: DVCPROHD/50i, AVC-I100/50i (factory setting), AVC-I100/25PN, AVC-I50/50i, AVC-I50/25PN. At 480-59.94i: DVCPRO50/60i (factory setting), DVCPRO/60i, DV/60i. At 576-50i the same three with 50i.
CAMERA MODE|The frame rate of the camera picture.|60i, 30P, 24P, 24PA|60i|At 50 Hz: 50i and 25P. 24PA cannot be chosen with AVC-Intra.
ASPECT|The shape of the picture in SD mode.|16:9, 4:3|16:9|Only for SD.
SCAN REVERSE|Turns the picture over, for lenses that turn it upside down.|oo|OFF
SETUP|The black level setup.|0%, 7.5%A|7.5%A|Only at 480-59.94i. 7.5%A works on the camera output, not on the recording.
AUDIO SMPL RES|The number of bits of the recorded sound.|16BIT, 24BIT|16BIT|Only with AVC-Intra. A device without 24-bit support cannot play 24-bit clips.
PC MODE SELECT|What the USB connectors do when PC MODE is on.|USB HOST, USB DEV.|USB HOST|USB HOST is for a hard disk, USB DEV. for a computer.
PC MODE|Switches the USB mode on.|oo|OFF|It is OFF again after switching on.
## OPTION MODE|Lamps, metadata and start signals.
REC TALLY|How the camera shows that it records.|RED, GREEN, CHAR|RED|With GREEN and CHAR the front, back and rear tally lamps stay off.
ACCESS LED|The lamps of the P2 cards.|oo|ON
P.OFF GPS DATA|Keeps the last GPS position while the camera is off, or clears it.|HOLD, CLEAR|CLEAR
SDI METADATA|Adds metadata (UMID) to the SDI signal.|oo|ON
SDI EDH|Adds an error detection flag to the SD-SDI signal.|oo|ON
HDSDI REMOTE|Starts and stops a recorder on SDI OUT or MON OUT together with the camera.|oo|OFF|Not in interval recording and loop recording.
AUTO REC|Starts and stops the camera by marks in the signal on SDI IN. TYPE1 reads the LTC, TYPE2 the VITC.|OFF, TYPE1, TYPE2|OFF|Set REC SIGNAL to SDI.
START TEXT MEMO|Adds a text memo at the start of every recording.|oo|OFF
SEEK SELECT|Where FF and REW go in a playback pause: the start of a clip, or also its text memos.|CLIP, CLIP&T|CLIP
## REC FUNCTION|Interval, pre, loop and one-clip recording.
INTERVAL REC MODE|Records at intervals, or a short piece with every press on REC.|OFF, ON, ONE SHOT|OFF|Not in Native mode, 24P or 24PA, or with loop or one-clip recording.
INTERVAL REC HOLD|Keeps interval recording on after switching the camera off and on.|oo|OFF
REC TIME|The length of one piece.|00s01f to 59s29f|00s01f|At 50 Hz up to frame 24.
PAUSE TIME|The pause between two pieces.|00h00m00s01f to 23h59m59s29f|00h04m59s29f|At 50 Hz up to frame 24.
TAKE TOTAL TIME|How long the whole interval recording runs. NONE goes on until you stop it.|NONE to 5day|NONE
TOTAL REC TIME|Shows the recording time that is needed on the card.||NONE|Display only.
START DELAY|The wait between REC and the start of interval recording.|0SEC, 1SEC, 2SEC, 3SEC, 4SEC, 5SEC, 6SEC, 7SEC, 8SEC, 9SEC, 10SEC|0SEC
PRE REC MODE|Also records the seconds before you press REC.|oo|OFF
PRE REC TIME|How many seconds before REC are recorded.|1SEC, 2SEC, 3SEC, 4SEC, 5SEC, 6SEC, 7SEC, 8SEC, 9SEC, 10SEC, 11SEC, 12SEC, 13SEC, 14SEC, 15SEC|8SEC|At most 8 seconds in HD and with DVCPRO50.
LOOP REC MODE|Goes on recording on two cards in turn and erases the oldest pictures.|oo|OFF|It is OFF again after switching on. Not in Native mode, 24P or 24PA.
REC START|ALL also lets you start recording during playback.|ALL, NORMAL|NORMAL
P.ON REC SLOT SEL|The card used first after switching on: the last one chosen, or the one in slot 1.|HOLD, SLOT1|HOLD
ONE CLIP REC MODE|Joins up to 99 recordings in one clip.|oo|OFF|Not with interval or loop recording.
## OUTPUT SEL|What the outputs and the viewfinder show.
OUTPUT ITEM|The text on SDI OUT and MON OUT: only the menu, the time code, or everything in the viewfinder.|MENU ONLY, TC, STATUS|MENU ONLY
SDI OUT MODE|SDI OUT shows playback too (MEM), or always the camera picture.|MEM, CAM|MEM
SDI OUT CHAR|Puts the text in the picture of SDI OUT.|oo|OFF
MONITOR OUT|The signal of MON OUT.|HD SDI, SD SDI, VBS|HD SDI|In SD mode only SD SDI (factory setting) and VBS. VBS is composite video.
MONITOR OUT MODE|MON OUT shows playback too (MEM), or always the camera picture.|MEM, CAM|MEM
VF/LCD CHAR|Where the text is shown: in the viewfinder and on the LCD monitor, or not on one of them.|VF-OFF, LCD-OFF, ON|ON
VF MODE|The viewfinder shows playback too (MEM), or always the camera picture.|MEM, CAM|MEM
THUMBNAIL OUT|Sends the thumbnails to SDI OUT and MON OUT.|oo|OFF|Not while the output gives HD-SDI.
@165
## SDI OUT MARKER|Markers in the picture of SDI OUT.
MARKER SW|Shows the markers.|oo|OFF
CENTER MARK|The centre mark: 1 large cross, 2 large open cross, 3 small cross, 4 small open cross.|OFF, 1, 2, 3, 4|1
SAFETY MARK|The safety zone: 1 box, 2 corners.|OFF, 1, 2|2
SAFETY AREA|The size of the safety zone.|80%…100%|90%
FRAME MARK|Shows a frame for another picture shape.|oo|OFF
FRAME SIG|The shape of that frame. VISTA is 16:8.65, CNSCO is 16:6.81.|4:3, 13:9, 14:9, VISTA, CNSCO|4:3
USER BOX|Shows a box that you can place yourself.|oo|OFF
USER BOX WIDTH|The width of the box.|001…100|013
USER BOX HEIGHT|The height of the box.|001…100|013
USER BOX H POS|The place of the box from left to right.|−50…+50|+00
USER BOX V POS|The place of the box from top to bottom.|−50…+50|+00
@166
## MON OUT MARKER|Markers in the picture of MON OUT.
CENTER MARK|The centre mark: 1 large cross, 2 large open cross, 3 small cross, 4 small open cross.|OFF, 1, 2, 3, 4|1
SAFETY MARK|The safety zone: 1 box, 2 corners.|OFF, 1, 2|2
SAFETY AREA|The size of the safety zone.|80%…100%|90%
FRAME MARK|Shows a frame for another picture shape.|oo|OFF
FRAME SIG|The shape of that frame. VISTA is 16:8.65, CNSCO is 16:6.81.|4:3, 13:9, 14:9, VISTA, CNSCO|4:3
USER BOX|Shows a box that you can place yourself.|oo|OFF
USER BOX WIDTH|The width of the box.|001…100|013
USER BOX HEIGHT|The height of the box.|001…100|013
USER BOX H POS|The place of the box from left to right.|−50…+50|+00
USER BOX V POS|The place of the box from top to bottom.|−50…+50|+00
@167
## DOWNCON SETTING|How the SD picture is made from HD. Only shown in HD mode.
DOWNCON MODE|Fits the wide picture in 4:3: squeezed, with black bars, or with the sides cut off.|SQUEEZE, LT-BOX, S-CROP|SQUEEZE
DETAIL|Sharpens the SD picture.|oo|ON
H.DTL LEVEL|How much it is sharpened horizontally.|00…31|08
V.DTL LEVEL|How much it is sharpened vertically.|00…31|04
DTL CORING|How much noise is kept out of the sharpening.|00…15|01
H.DTL FREQ.|The frequency that is sharpened: 2.5, 3, 3.5, 4 or 4.5 MHz.|1, 2, 3, 4, 5|3
2D LPF|A filter against false colours in fine patterns.|oo|OFF
SETUP|The black level setup of the SD picture.|0%, 7.5%|7.5%|Only at 1080-59.94i. At 50 Hz it is always 0%.
## LCD MONITOR|The picture on the folding screen.
BRIGHTNESS|Lighter or darker.|−7…+7|+0
COLOR LEVEL|More or less colour.|−7…+7|+0
CONTRAST|More or less contrast.|−7…+7|+0
BACKLIGHT|The light behind the screen.|OFF, LOW, NORMAL, HIGH|NORMAL
SELF SHOOT|Shows yourself as in a mirror when the screen is turned to the front.|NORMAL, MIRROR|MIRROR
@168
## GENLOCK|Running in step with other equipment.
GENLOCK|What the camera follows: itself, the signal on GENLOCK IN, or the one on SDI IN.|INT, GL IN, SDI IN|INT|With REC SIGNAL at SDI it always follows SDI IN.
GL PHASE|Which output is in step with GENLOCK IN: HD-SDI or the SD picture.|HD SDI, COMPOSIT|HD SDI|Only for HD. The other output is about 90 lines earlier or later.
H PHASE COARSE|Shifts the horizontal timing in large steps.|−100…+100|+000
H PHASE FINE|Shifts the horizontal timing in small steps.|−100…+100|+000
RETURN SIGNAL|The return picture in HD: from SDI IN, or an HD-Y signal on GENLOCK IN.|HD SDI, HD-Y|HD SDI|Not shown in SD mode.
@169
# PAINT|Colour, sharpness and contrast.
## RB GAIN CONTROL|The red and blue gain at each position of the WHITE BAL switch.
R GAIN AWB PRE|Red gain at WHITE BAL PRST.|−200…+200|+000| With a remote control unit or extension control unit connected, the menu only shows the value.
B GAIN AWB PRE|Blue gain at WHITE BAL PRST.|−200…+200|+000| With a remote control unit or extension control unit connected, the menu only shows the value.
R GAIN AWB A|Red gain at WHITE BAL A.|−200…+200|+000| With a remote control unit or extension control unit connected, the menu only shows the value.
B GAIN AWB A|Blue gain at WHITE BAL A.|−200…+200|+000| With a remote control unit or extension control unit connected, the menu only shows the value.
R GAIN AWB B|Red gain at WHITE BAL B.|−200…+200|+000| With a remote control unit or extension control unit connected, the menu only shows the value.
B GAIN AWB B|Blue gain at WHITE BAL B.|−200…+200|+000| With a remote control unit or extension control unit connected, the menu only shows the value.
AWB A GAIN OFFSET|After an automatic white balance at A: ON keeps your red and blue gain, OFF puts them back to 0.|oo|OFF| With a remote control unit or extension control unit connected, the menu only shows the value.
AWB B GAIN OFFSET|After an automatic white balance at B: ON keeps your red and blue gain, OFF puts them back to 0.|oo|OFF| With a remote control unit or extension control unit connected, the menu only shows the value.
## RGB BLACK CONTROL|Black level and flare.
MASTER PED|The black level of the whole picture.|−200…+200|+015| With a remote control unit or extension control unit connected, the menu only shows the value.
R PEDESTAL|The black level of red.|−100…+100|+000| With a remote control unit or extension control unit connected, the menu only shows the value.
G PEDESTAL|The black level of green.|−100…+100|+000| With a remote control unit or extension control unit connected, the menu only shows the value.
B PEDESTAL|The black level of blue.|−100…+100|+000| With a remote control unit or extension control unit connected, the menu only shows the value.
PEDESTAL OFFSET|After an automatic black balance: ON keeps the red, green and blue level above, OFF puts them back to 0.|oo|OFF| With a remote control unit or extension control unit connected, the menu only shows the value.
R FLARE|Takes away stray light in red. It is added to the value of LENS FILE ADJ.|−100…+100|+000| With a remote control unit or extension control unit connected, the menu only shows the value.
G FLARE|Takes away stray light in green. It is added to the value of LENS FILE ADJ.|−100…+100|+000| With a remote control unit or extension control unit connected, the menu only shows the value.
B FLARE|Takes away stray light in blue. It is added to the value of LENS FILE ADJ.|−100…+100|+000| With a remote control unit or extension control unit connected, the menu only shows the value.
@170
## MATRIX|Colour correction with two tables, A and B.
MATRIX TABLE|The table that you change below.|A, B|A
MATRIX R-G|Correction between red and green.|−63…+63|+31|In table B the factory setting is +24. The practice menu shows table A.
MATRIX R-B|Correction between red and blue.|−63…+63|−04|In table B the factory setting is +09. The practice menu shows table A.
MATRIX G-R|Correction between green and red.|−63…+63|−01|In table B the factory setting is +03. The practice menu shows table A.
MATRIX G-B|Correction between green and blue.|−63…+63|+04|In table B the factory setting is +14. The practice menu shows table A.
MATRIX B-R|Correction between blue and red.|−63…+63|+01|In table B the factory setting is +05. The practice menu shows table A.
MATRIX B-G|Correction between blue and green.|−63…+63|−01|In table B the factory setting is +18. The practice menu shows table A.
L MATRIX TABLE|The table that is used with the GAIN switch at L.|OFF, A, B|A
M MATRIX TABLE|The table that is used with the GAIN switch at M.|OFF, A, B|A
H MATRIX TABLE|The table that is used with the GAIN switch at H.|OFF, A, B|A
## COLOR CORRECTION|Correction of twelve separate colours.
R (SAT)|How strong red is.|−63…+63|+50
R-Mg (SAT)|How strong red to magenta is.|−63…+63|+25
Mg (SAT)|How strong magenta is.|−63…+63|+08
Mg-B (SAT)|How strong magenta to blue is.|−63…+63|+00
B (SAT)|How strong blue is.|−63…+63|+00
B-Cy (SAT)|How strong blue to cyan is.|−63…+63|+00
Cy (SAT)|How strong cyan is.|−63…+63|−10
Cy-G (SAT)|How strong cyan to green is.|−63…+63|−10
G (SAT)|How strong green is.|−63…+63|+00
G-Yl (SAT)|How strong green to yellow is.|−63…+63|+00
Yl (SAT)|How strong yellow is.|−63…+63|+19
Yl-R (SAT)|How strong yellow to red is.|−63…+63|+34
@171
R (PHASE)|The hue of red.|−63…+63|−01
R-Mg (PHASE)|The hue of red to magenta.|−63…+63|+00
Mg (PHASE)|The hue of magenta.|−63…+63|−06
Mg-B (PHASE)|The hue of magenta to blue.|−63…+63|+00
B (PHASE)|The hue of blue.|−63…+63|+00
B-Cy (PHASE)|The hue of blue to cyan.|−63…+63|+00
Cy (PHASE)|The hue of cyan.|−63…+63|+06
Cy-G (PHASE)|The hue of cyan to green.|−63…+63|+06
G (PHASE)|The hue of green.|−63…+63|+09
G-Yl (PHASE)|The hue of green to yellow.|−63…+63|+13
Yl (PHASE)|The hue of yellow.|−63…+63|+09
Yl-R (PHASE)|The hue of yellow to red.|−63…+63|+13
COLOR CORRECT|Switches this correction at the position of the GAIN switch that is in use.|oo|OFF
@171
## LOW SETTING|Picture settings with the GAIN switch at L.
MASTER GAIN|The gain at L.|-6dB, -3dB, 0dB, 3dB, 6dB, 9dB, 12dB, 15dB, 18dB, 21dB, 24dB, 27dB, 30dB|0dB| At -6 and -3 dB very bright parts can get a colour. MANUAL KNEE at ON with a lower KNEE MASTER SLOPE helps.
H.DTL LEVEL|Horizontal sharpness.|00…63|10
V.DTL LEVEL|Vertical sharpness.|00…31|15
DTL CORING|How much noise is kept out of the sharpening.|00…60|04
H.DTL FREQ.|How fine the details are that get sharper.|00…31|18
LEVEL DEPEND.|Less sharpening in dark parts. A higher number also works on lighter parts.|0, 1, 2, 3, 4, 5|1
MASTER GAMMA|The brightness of the middle tones.|0.30…0.75(0.01 step)|0.45
BLACK GAMMA|Dark parts darker (minus) or lighter (plus).|−8, −7, −6, −5, −4, −3, −2, −1, OFF, +1, +2, +3, +4, +5, +6, +7, +8|OFF
B.GAMMA RANGE|How far up BLACK GAMMA works: up to about 20, 30 or 40%.|1, 2, 3|1
MATRIX TABLE|The colour correction table.|OFF, A, B|A
COLOR CORRECT|The correction of twelve colours.|oo|OFF
@172
## MID SETTING|Picture settings with the GAIN switch at M.
MASTER GAIN|The gain at M.|-6dB, -3dB, 0dB, 3dB, 6dB, 9dB, 12dB, 15dB, 18dB, 21dB, 24dB, 27dB, 30dB|6dB| At -6 and -3 dB very bright parts can get a colour. MANUAL KNEE at ON with a lower KNEE MASTER SLOPE helps.
H.DTL LEVEL|Horizontal sharpness.|00…63|08
V.DTL LEVEL|Vertical sharpness.|00…31|12
DTL CORING|How much noise is kept out of the sharpening.|00…60|08
H.DTL FREQ.|How fine the details are that get sharper.|00…31|18
LEVEL DEPEND.|Less sharpening in dark parts. A higher number also works on lighter parts.|0, 1, 2, 3, 4, 5|1
MASTER GAMMA|The brightness of the middle tones.|0.30…0.75(0.01 step)|0.45
BLACK GAMMA|Dark parts darker (minus) or lighter (plus).|−8, −7, −6, −5, −4, −3, −2, −1, OFF, +1, +2, +3, +4, +5, +6, +7, +8|OFF
B.GAMMA RANGE|How far up BLACK GAMMA works: up to about 20, 30 or 40%.|1, 2, 3|1
MATRIX TABLE|The colour correction table.|OFF, A, B|A
COLOR CORRECT|The correction of twelve colours.|oo|OFF
@173
## HIGH SETTING|Picture settings with the GAIN switch at H.
MASTER GAIN|The gain at H.|-6dB, -3dB, 0dB, 3dB, 6dB, 9dB, 12dB, 15dB, 18dB, 21dB, 24dB, 27dB, 30dB|12dB| At -6 and -3 dB very bright parts can get a colour. MANUAL KNEE at ON with a lower KNEE MASTER SLOPE helps.
H.DTL LEVEL|Horizontal sharpness.|00…63|06
V.DTL LEVEL|Vertical sharpness.|00…31|10
DTL CORING|How much noise is kept out of the sharpening.|00…60|12
H.DTL FREQ.|How fine the details are that get sharper.|00…31|18
LEVEL DEPEND.|Less sharpening in dark parts. A higher number also works on lighter parts.|0, 1, 2, 3, 4, 5|3
MASTER GAMMA|The brightness of the middle tones.|0.30…0.75(0.01 step)|0.55
BLACK GAMMA|Dark parts darker (minus) or lighter (plus).|−8, −7, −6, −5, −4, −3, −2, −1, OFF, +1, +2, +3, +4, +5, +6, +7, +8|OFF
B.GAMMA RANGE|How far up BLACK GAMMA works: up to about 20, 30 or 40%.|1, 2, 3|1
MATRIX TABLE|The colour correction table.|OFF, A, B|A
COLOR CORRECT|The correction of twelve colours.|oo|OFF
## ADDITIONAL DTL|More sharpness settings.
KNEE APE LVL|Sharpness in very bright parts.|OFF, 1, 2, 3, 4, 5|OFF
DTL GAIN(+)|The strength of light edges.|−31…+31|+00
DTL GAIN(−)|The strength of dark edges.|−31…+31|+00
DTL CLIP|Limits the edges.|00…63|00
DTL SOURCE|From which colours the sharpening is made.|(R+G)/2, (G+B)/2, (2G+R+B)/4, (3G+R)/4, R, G|(R+G)/2
MASTER DTL|The sharpness as a whole.|−31…+31|+00
@174
## SKIN TONE DTL|Softer or sharper skin, apart from the rest of the picture.
SKIN TONE DTL|The table with the skin colour, or both tables.|OFF, A, B, AB|OFF
ZEBRA VF|Shows the chosen skin area as stripes in the viewfinder while this screen is open.|oo|OFF
ZEBRA SDI OUT|Shows the stripes on SDI OUT while this screen is open.|oo|OFF
ZEBRA MONI|Shows the stripes on MON OUT while this screen is open.|oo|OFF
DETECT TABLE|The table that you set below.|A, B|A
SKIN TONE GET|Takes the colour near the centre mark and fills in I CENTER to Q PHASE with it.|||Not for A and B at the same time.
SKIN DTL EFFECT|The strength of the effect.|0…31|16
Y MAX|The highest brightness that still counts as skin.|000…255|190
Y MIN|The lowest brightness that still counts as skin.|000…255|010
I CENTER|The middle of the skin area on the I axis.|000…255|035
I WIDTH|The width of the skin area on the I axis.|000…255|055
Q WIDTH|The width of the skin area on the Q axis.|00…90|10
Q PHASE|Turns the skin area, measured from the Q axis.|−180…+179|+000
## KNEE/LEVEL|Black level and very bright parts.
MASTER PED|The black level of the whole picture.|−200…+200|+015
MANUAL KNEE|Uses the two knee settings below when AUTO KNEE is off.|oo|ON
KNEE MASTER POINT|The brightness from which the picture is compressed.|70.0…107.0%(0.5 step)|93.0%|Does nothing with the gamma FILM-REC or VIDEO-REC.
KNEE MASTER SLOPE|How strongly it is compressed.|00…99|85|Does nothing with the gamma FILM-REC or VIDEO-REC.
WHITE CLIP|Cuts the picture off at a highest level.|oo|ON
WHITE CLIP LVL|That highest level.|90%…109%|109%
@175
A.KNEE POINT|The brightness from which auto knee works.|80%…107%|93%|Auto knee does nothing with the gamma FILM-REC or VIDEO-REC.
A.KNEE LVL|The highest level that auto knee allows.|100…109|107
A.KNEE RESPONSE|How fast auto knee reacts. A lower number is faster.|1…8|4
CHROMA LEVEL|The strength of all colours. OFF gives black and white.|OFF, −99%…+40%|+00%
DRS MODE|How the dynamic range stretcher treats bright colours: MODE1 more natural, MODE2 stronger.|MODE1, MODE2|MODE1
DRS EFFECT DEPTH|How strongly it compresses bright parts.|1, 2, 3|1
HI-COLOR SW|Allows a wider range of colours.|oo|OFF
HI-COLOR LVL|How much wider.|1…32|32
## GAMMA|The brightness curve.
MASTER GAMMA|The brightness of the middle tones.|0.30…0.75(0.01 step)|0.45
R GAMMA|The same for red.|−15…+15|+00
B GAMMA|The same for blue.|−15…+15|+00
GAMMA MODE SEL|The kind of curve: video in HD or SD, three film-like curves, and two cinema curves.|HD, SD, FILMLIKE1, FILMLIKE2, FILMLIKE3, FILM-REC, VIDEO-REC|HD|Auto knee does nothing with FILM-REC and VIDEO-REC. For FILMLIKE3 the manual advises MANUAL KNEE ON, point 85.0% and slope 50.
@176
F-REC DYNAMIC LVL|The dynamic range with FILM-REC.|200%, 300%, 400%, 500%, 600%|600%|Only with FILM-REC.
F-REC BLACK STR LVL|How much dark parts are lifted with FILM-REC.|00%…30%|00%|Only with FILM-REC.
V-REC KNEE SLOPE|How strongly bright parts are compressed with VIDEO-REC.|150%, 200%, 250%, 300%, 350%, 400%, 450%, 500%|500%|Only with VIDEO-REC.
V-REC KNEE POINT|From which brightness, with VIDEO-REC.|30%…107%|30%|Only with VIDEO-REC.
## CAMERA SETTING|Switches the corrections on or off.
DETAIL|Sharpening.|oo|ON
2D LPF|A filter against false colours in fine patterns.|oo|OFF|Always on at 480-59.94i.
GAMMA|The brightness curve.|oo|ON
TEST SAW|A test signal.|oo|OFF
FLARE|The correction of stray light.|oo|ON
H-F COMPE.|The aperture correction.|oo|ON
DNR|Noise reduction.|oo|ON
@177
# VF|What you see in the viewfinder.
## VF DISPLAY|Text, zebra and brightness.
DISP CONDITION|Shows the information always, or only while you pull the MARKER SEL/MODE CHECK switch.|NORMAL, HOLD|NORMAL
DISP MODE|How many messages about changes you get: 1 none, 2 some, 3 all.|1, 2, 3|3
VF OUT|The picture in the viewfinder: brightness, the strongest colour at each point, or only red, green or blue.|Y, NAM, R, G, B|Y
VF DTL|Extra sharpness in the viewfinder only.|00…10|05
ZEBRA1 DETECT|The brightness from which the first stripes appear.|0%…109%|70%
ZEBRA2 DETECT|The brightness from which the second stripes appear.|0%…109%|85%
ZEBRA2|How the second stripes work.|ON, SPOT, OFF|SPOT
LOW LIGHT LVL|From which level the camera warns for too little light.|OFF, 10%, 15%, 20%, 25%, 30%, 35%|35%
RC MENU DISP.|Shows the menu in the viewfinder while a remote control unit or extension control unit is connected.|oo|ON|On an example picture on page 85 of the manual it is OFF.
MARKER/CHAR LVL|The brightness of markers and text.|50%, 60%, 70%, 80%, 90%, 100%|50%
SYNCHRO SCAN DISP.|Shows the synchro scan speed as a time or as an angle.|sec, deg|sec
@178
## VF MARKER|Two sets of markers, A and B. The MARKER SEL/MODE CHECK switch changes between them.
TABLE|The set that you change below.|A, B|A
CENTER MARK|The centre mark: 1 large cross, 2 large open cross, 3 small cross, 4 small open cross.|OFF, 1, 2, 3, 4|1
SAFETY MARK|The safety zone: 1 box, 2 corners.|OFF, 1, 2|2
SAFETY AREA|The size of the safety zone.|80%…100%|90%
FRAME MARK|Shows a frame for another picture shape.|oo|OFF
FRAME SIG|The shape of that frame. VISTA is 16:8.65, CNSCO is 16:6.81.|4:3, 13:9, 14:9, VISTA, CNSCO|4:3
FRAME LVL|The brightness outside the frame. 0 is black, 15 as bright as inside.|0…15|15
## VF USER BOX|A box that you can place yourself.
USER BOX|Shows the box.|oo|OFF
USER BOX WIDTH|The width of the box.|001…100|013
USER BOX HEIGHT|The height of the box.|001…100|013
USER BOX H POS|The place of the box from left to right.|−50…+50|+00
USER BOX V POS|The place of the box from top to bottom.|−50…+50|+00
@179
## VF INDICATOR 1/3|Which information is shown, first page.
EXTENDER|The extender of the lens.|oo|ON
SHUTTER|The shutter speed.|oo|ON
FILTER|The filter numbers.|oo|ON
WHITE|The position of the white balance.|oo|ON
GAIN|The gain, S.GAIN and DS.GAIN.|oo|ON
IRIS|The aperture value, the marks for super iris and super black, or both.|OFF, IRIS, S+IRIS, S|S+IRIS
CAMERA ID|Records the camera name in the colour bars.|BAR, OFF|BAR
ID POSITION|The corner for the camera name.|UPPER R, UPPER L, LOWER R, LOWER L|UPPER L
DATE/TIME|Shows the date and time with the camera name.|oo|OFF
ZOOM LVL|The zoom position.|oo|ON
SYSTEM MODE|The setting of SYSTEM MODE.|oo|OFF|On the example picture on page 76 of the manual it is ON.
REC FORMAT|The recording format.|oo|ON
CAMERA MODE|The frame rate.|oo|ON
## VF INDICATOR 2/3|Which information is shown, second page.
COLOR TEMP|The colour temperature.|oo|ON
CAC|The mark for the correction of chromatic aberration.|oo|ON
GAMMA MODE|The gamma mode.|oo|ON
DRS|The dynamic range stretcher.|oo|ON
## VF INDICATOR 3/3|Which information is shown, third page.
P2CARD REMAIN|The space on the card in use, or on all cards together.|OFF, ONE-CARD, TOTAL|TOTAL
BATTERY|The battery voltage.|oo|ON
AUDIO LVL|The sound level meter.|oo|ON
TC ON COLOR BAR|The time code on the colour bars. It is not recorded.|oo|OFF
TC|The time code: of the generator, of playback, or each at its own time.|OFF, TCG, TCR, TCG/TCR|OFF
SYSTEM INFO|Warnings: hardly any, always, or for three seconds.|OFF, ALWAYS, NORMAL|NORMAL
@180
SAVE LED|The SAVE lamp flashes when the P2 card is almost full.|OFF, P2CARD|OFF
REC STATUS|Shows REC in the viewfinder and on the LCD monitor during recording.|oo|OFF
P-REC/i-REC|Shows the marks for pre-recording, interval and one-clip recording.|oo|ON
## MODE CHECK IND|Which screens come when you pull the MARKER SEL/MODE CHECK switch.
STATUS|The STATUS screen.|oo|ON
!LED|The screen with the reasons why the ! lamp is lit.|oo|ON
FUNCTION|The FUNCTION screen.|oo|ON
AUDIO|The AUDIO screen.|oo|ON
CAC|The CAC screen.|oo|ON
USER SW STATUS|The functions of the USER buttons.|oo|ON
P.ON IND|Shows the status screen after switching on.|oo|ON|Not shown with STATUS at OFF.
## !LED|What makes the ! lamp in the viewfinder light.
GAIN(0dB)|Gain at another value than 0 dB.|oo|ON
DS.GAIN|Digital super gain in use.|oo|OFF
SHUTTER|Electronic shutter in use.|oo|ON
WHITE PRESET|WHITE BAL at PRST.|oo|OFF
EXTENDER|Extender of the lens in use.|oo|ON
B.GAMMA|Black gamma in use.|oo|OFF
MATRIX|A colour correction table in use.|oo|OFF
COLOR CORRECTION|Correction of twelve colours in use.|oo|OFF
FILTER|Another filter than 3200K with CLEAR.|oo|OFF
ATW|Automatic tracking white balance in use.|oo|OFF
@181
# CAM OPERATION|Buttons, shutter, white balance and iris.
## CAMERA ID|The name of the camera on the colour bars.
ID1|First line.|up to 10 characters
ID2|Second line.|up to 10 characters
ID3|Third line.|up to 10 characters
## SHUTTER SPEED|Which steps the SHUTTER switch offers.
SYNCHRO SCAN|Offers synchro scan.|oo|ON
POSITION1|Offers the speed of POSITION1 SEL.|oo|ON
POSITION2|Offers the speed of POSITION2 SEL.|oo|ON
POSITION3|Offers the speed of POSITION3 SEL.|oo|ON
POSITION4|Offers the speed of POSITION4 SEL.|oo|ON
POSITION5|Offers the speed of POSITION5 SEL.|oo|ON
POSITION6|Offers the speed of POSITION6 SEL.|oo|ON
@182
## SHUTTER SELECT|The speeds of the six positions.
POSITION1 SEL|The speed of position 1. HALF is half a frame.|1/100, 1/120, 1/250, 1/500, 1/1000, 1/2000, HALF, 180.0deg, 172.8deg, 144.0deg, 120.0deg, 90.0deg, 45.0deg|1/100|At 50 Hz, 1/60 takes the place of 1/100.
POSITION2 SEL|The speed of position 2. HALF is half a frame.|1/100, 1/120, 1/250, 1/500, 1/1000, 1/2000, HALF, 180.0deg, 172.8deg, 144.0deg, 120.0deg, 90.0deg, 45.0deg|1/120|At 50 Hz, 1/60 takes the place of 1/100.
POSITION3 SEL|The speed of position 3. HALF is half a frame.|1/100, 1/120, 1/250, 1/500, 1/1000, 1/2000, HALF, 180.0deg, 172.8deg, 144.0deg, 120.0deg, 90.0deg, 45.0deg|1/250|At 50 Hz, 1/60 takes the place of 1/100.
POSITION4 SEL|The speed of position 4. HALF is half a frame.|1/100, 1/120, 1/250, 1/500, 1/1000, 1/2000, HALF, 180.0deg, 172.8deg, 144.0deg, 120.0deg, 90.0deg, 45.0deg|1/500|At 50 Hz, 1/60 takes the place of 1/100.
POSITION5 SEL|The speed of position 5. HALF is half a frame.|1/100, 1/120, 1/250, 1/500, 1/1000, 1/2000, HALF, 180.0deg, 172.8deg, 144.0deg, 120.0deg, 90.0deg, 45.0deg|1/1000|At 50 Hz, 1/60 takes the place of 1/100.
POSITION6 SEL|The speed of position 6. HALF is half a frame.|1/100, 1/120, 1/250, 1/500, 1/1000, 1/2000, HALF, 180.0deg, 172.8deg, 144.0deg, 120.0deg, 90.0deg, 45.0deg|1/2000|At 50 Hz, 1/60 takes the place of 1/100.
@183
## USER SW|The functions of the USER buttons. INH means no function.
USER MAIN SW|The USER MAIN button.|INH, S.GAIN, DS.GAIN, S.IRIS, I.OVR, S.BLK, B.GAMMA, D.ZOOM, ATW, ATW LOCK, Y GET, DRS, ASSIST, C.TEMP, AUD CH1/3, AUD CH2/4, REC SW, RET SW, PRE REC, SLOT SEL, PC MODE, LCD B.L|SLOT SEL
USER1 SW|The USER 1 button.|INH, S.GAIN, DS.GAIN, S.IRIS, I.OVR, S.BLK, B.GAMMA, D.ZOOM, ATW, ATW LOCK, Y GET, DRS, ASSIST, C.TEMP, AUD CH1/3, AUD CH2/4, REC SW, RET SW, PRE REC, SLOT SEL, PC MODE, LCD B.L|S.GAIN
USER2 SW|The USER 2 button.|INH, S.GAIN, DS.GAIN, S.IRIS, I.OVR, S.BLK, B.GAMMA, D.ZOOM, ATW, ATW LOCK, Y GET, DRS, ASSIST, C.TEMP, AUD CH1/3, AUD CH2/4, REC SW, RET SW, PRE REC, SLOT SEL, PC MODE, LCD B.L|DS.GAIN
SHOT MARK SW (USER3 SW)|The SHOT MARKER button.|INH, Y GET, ASSIST, REC SW, RET SW, PRE REC, SLOT SEL, PC MODE, LCD B.L, SHOT MARK|SHOT MARK
TEXT MEMO SW (USER4 SW)|The TEXT MEMO button.|INH, Y GET, ASSIST, REC SW, RET SW, PRE REC, SLOT SEL, PC MODE, LCD B.L, TEXT MEMO|TEXT MEMO
## SW MODE|How switches and buttons behave.
RET SW|What the RET button of the lens does: nothing, play the last seconds, show the return picture, or another function.|INH, R.REVIEW, CAM RET, D.ZOOM, TEXT MEMO, SHOT MARK|R.REVIEW
@184
S.BLK LVL|How far super black lowers the black level.|OFF, -10, -20, -30|-10
AUTO KNEE SW|What the switch does at AUTO KNEE ON.|OFF, ON, DRS|ON
SHD.ABB SW CTL|Holding AUTO W/B BAL at ABB for eight seconds also corrects the black shading.|oo|OFF
COLOR BARS|The kind of colour bars. SPLIT is meant for satellite news, ARIB follows that standard.|SMPTE, FULL BARS, SPLIT, ARIB|SMPTE
S.GAIN OFF|What ends super gain: the GAIN switch too, or only the USER button.|L/M/H, S.GAIN|L/M/H
DS.GAIN OFF|What ends digital super gain: the GAIN switch too, or only the USER button.|L/M/H, DS.GAIN|DS.GAIN
D.ZOOM x2|Offers two times digital zoom.|oo|ON
D.ZOOM x3|Offers three times digital zoom.|oo|ON
D.ZOOM x4|Offers four times digital zoom.|oo|ON
RC CHECK SW|What the REC check button of a remote control does: play the last seconds or the clip.|R.REVIEW, PLAY|R.REVIEW
## WHITE BALANCE MODE|How the white balance works.
FILTER INH|ON keeps one value for A and one for B. OFF keeps one for each CC filter.|oo|ON
SHOCKLESS AWB|How gradually the colour changes when you move the WHITE BAL switch: at once, or in about 1, 2, 3, 10 or 20 seconds.|OFF, FAST, NORMAL, SLOW1, SLOW2, SLOW3|NORMAL
AWB AREA|The part of the picture that is measured.|25%, 50%, 90%|25%
AWB B|What position B does: use the stored value or follow the light.|MEM, ATW|MEM
ATW SPEED|How fast it follows the light.|NORMAL, SLOW, FAST|NORMAL
TEMP PRE SEL SW|PRST at any value, or only at 3200K and 5600K.|VAR, 3.2K/5.6K|VAR
@185
COLOR TEMP PRE|The colour temperature at PRST.|2300K to 15000K|3200K|With TEMP PRE SEL SW at 3.2K/5.6K, only 3200K and 5600K. The range depends on the CC filter.
AWB A TEMP|The colour temperature at A.|2300K to 15000K|3200K|An automatic white balance at A puts its value here.
AWB B TEMP|The colour temperature at B.|2300K to 15000K|3200K|An automatic white balance at B puts its value here.
## USER SW GAIN|Which steps the buttons with S.GAIN and DS.GAIN offer.
S.GAIN 30 dB|Offers 30 dB super gain.|Enable, Disable|Enable
S.GAIN 36 dB|Offers 36 dB super gain.|Enable, Disable|Enable
S.GAIN 42 dB|Offers 42 dB super gain.|Enable, Disable|Enable
DS.GAIN 6 dB|Offers 6 dB digital super gain.|Enable, Disable|Enable| The shutter is off while digital super gain works.
DS.GAIN 10 dB|Offers 10 dB digital super gain.|Enable, Disable|Enable| The shutter is off while digital super gain works.
DS.GAIN 12 dB|Offers 12 dB digital super gain.|Enable, Disable|Enable| The shutter is off while digital super gain works.
DS.GAIN 15 dB|Offers 15 dB digital super gain.|Enable, Disable|Enable| The shutter is off while digital super gain works.
DS.GAIN 20 dB|Offers 20 dB digital super gain.|Enable, Disable|Enable| The shutter is off while digital super gain works.
DS.GAIN 24 dB|Offers 24 dB digital super gain.|Enable, Disable|Disable| The shutter is off while digital super gain works.
DS.GAIN 28 dB|Offers 28 dB digital super gain.|Enable, Disable|Disable| The shutter is off while digital super gain works.
DS.GAIN 34 dB|Offers 34 dB digital super gain.|Enable, Disable|Disable| The shutter is off while digital super gain works.
@186
## LENS/IRIS|The automatic iris.
A.IRIS LEVEL|How bright the automatic iris makes the picture.|000…100|045
A.IRIS PEAK/AVE|Looks more at the brightest point (high) or at the average (low).|000…100|030
A.IRIS WINDOW|The part that is measured: around the centre, more towards the bottom, or a spot in the centre.|NORM1, NORM2, CENTR|NORM1
S.IRIS LEVEL|How bright super iris makes the picture, against backlight.|000…100|080
IRIS GAIN|Who sets how strongly the iris reacts.|CAM, LENS|LENS|With some lenses with an extender, CAM does not work well.
IRIS GAIN VALUE|That strength, with IRIS GAIN at CAM.|01…20|10
@187
# MAIN OPERATION|Battery, cards, sound and time code.
## BATTERY/P2CARD|Battery type and alarms.
BATTERY SELECT|The battery on the camera.|HYTRON140, DIONIC90, DIONIC160, ENDURA10, PAG L95, TYPE A, TYPE B, TYPE C, BAT STAT|DIONIC90|TYPE A, B and C are for other batteries. BAT STAT uses the percentage that the battery reports.
EXT DC IN SELECT|What is connected to DC IN.|AC_ADPT, HYTRON140, DIONIC90, DIONIC160, ENDURA10, PAG L95, TYPE A, TYPE B, TYPE C|AC_ADPT
BATT NEAR END ALARM|A sound when the battery is almost empty.|oo|OFF
BATT NEAR END CANCEL|Lets you stop that warning by pulling the MARKER SEL/MODE CHECK switch.|oo|ON
BATT END ALARM|A sound when the battery is empty.|oo|ON
BATT REMAIN FULL|The display window shows a full battery at 70% or at 100%.|70%, 100%|70%
CARD NEAR END ALARM|A sound when the P2 card is almost full.|oo|OFF
CARD NEAR END TIME|How much time is then left.|2min, 3min|2min
CARD END ALARM|A sound when the P2 card is full.|oo|ON
CARD REMAIN/▮|The minutes for one block on the display window.|3min/▮, 5min/▮|3min/▮
## BATTERY SETTING 1/2|Which batteries can be chosen, and when they count as almost empty.
@187
HYTRON140|Offers this battery in BATTERY SELECT.|Enable, Disable|Enable
HYTRON140 NEAR END|Sets the warning voltage by itself or by hand.|AUTO, MANUAL|AUTO
HYTRON140 NEAR END voltage|The warning voltage with MANUAL.|11.0…15.0(0.1 step)|13.5
@187
DIONIC90|Offers this battery in BATTERY SELECT.|Enable, Disable|Enable
DIONIC90 NEAR END|Sets the warning voltage by itself or by hand.|AUTO, MANUAL|AUTO
DIONIC90 NEAR END voltage|The warning voltage with MANUAL.|11.0…15.0(0.1 step)|13.4
@188
DIONIC160|Offers this battery in BATTERY SELECT.|Enable, Disable|Enable
DIONIC160 NEAR END|Sets the warning voltage by itself or by hand.|AUTO, MANUAL|AUTO
DIONIC160 NEAR END voltage|The warning voltage with MANUAL.|11.0…15.0(0.1 step)|13.6
@188
ENDURA10|Offers this battery in BATTERY SELECT.|Enable, Disable|Enable
ENDURA10 NEAR END|Sets the warning voltage by itself or by hand.|AUTO, MANUAL|AUTO
ENDURA10 NEAR END voltage|The warning voltage with MANUAL.|11.0…15.0(0.1 step)|13.4
@188
PAG L95|Offers this battery in BATTERY SELECT.|Enable, Disable|Enable
PAG L95 NEAR END|Sets the warning voltage by itself or by hand.|AUTO, MANUAL|AUTO
PAG L95 NEAR END voltage|The warning voltage with MANUAL.|11.0…15.0(0.1 step)|13.6
## BATTERY SETTING 2/2|The voltages of the other battery types.
TYPE A|Offers type A in BATTERY SELECT.|Enable, Disable|Enable
TYPE A FULL|The voltage of a full battery.|12.0…17.0(0.1 step)|15.3
TYPE A NEAR END|The voltage of an almost empty battery.|11.0…15.0(0.1 step)|13.6
TYPE A END|The voltage of an empty battery.|11.0…15.0(0.1 step)|13.2
TYPE B|Offers type B in BATTERY SELECT.|Enable, Disable|Enable
TYPE B FULL|The voltage of a full battery.|12.0…17.0(0.1 step)|15.5
TYPE B NEAR END|The voltage of an almost empty battery.|11.0…15.0(0.1 step)|13.5
TYPE B END|The voltage of an empty battery.|11.0…15.0(0.1 step)|13.1
TYPE C|Offers type C in BATTERY SELECT.|Enable, Disable|Enable
TYPE C FULL|The voltage of a full battery.|12.0…17.0(0.1 step)|15.6
TYPE C NEAR END|The voltage of an almost empty battery.|11.0…15.0(0.1 step)|13.9
TYPE C END|The voltage of an empty battery.|11.0…15.0(0.1 step)|13.6
BAT STAT|Offers BAT STAT in BATTERY SELECT.|Enable, Disable|Enable
BAT STAT NEAR END|The percentage of an almost empty battery.|5%, 6%, 7%, 8%, 9%, 10%, 12%, 14%, 16%, 18%, 20%|5%
BAT STAT END|The percentage of an empty battery.|1%…10%|1%
@189
## MIC/AUDIO 1/3|Levels and automatic input choice.
VR SELECT|The channels that the AUDIO LEVEL and F.AUDIO LEVEL dials work on.|CH1/2, CH3/4|CH1/2
FRONT VR CH1 (CH3)|For which input of that channel the F.AUDIO LEVEL dial works.|OFF, FRONT, W.L., REAR, ALL|OFF
FRONT VR CH2 (CH4)|For which input of that channel the F.AUDIO LEVEL dial works.|OFF, FRONT, W.L., REAR, ALL|OFF
AUTO LVL CH3 (CH1)|Automatic level of the channel without a dial.|oo|ON
AUTO LVL CH4 (CH2)|Automatic level of the channel without a dial.|oo|ON
LVL CONTROL CH3 (CH1)|The level of that channel when it is not automatic.|000…100|070
LVL CONTROL CH4 (CH2)|The level of that channel when it is not automatic.|000…100|070
REAR XLR AUTO CH1/2|Switches channels 1 and 2 to REAR as soon as a plug is in the connector.|oo|OFF|The AUDIO IN switch of the channel then does nothing.
REAR XLR AUTO CH3/4|Switches channels 3 and 4 to REAR as soon as a plug is in the connector.|oo|OFF|The AUDIO IN switch of the channel then does nothing.
@190
## MIC/AUDIO 2/3|Filters, limiters and test tone.
MIC LOWCUT CH1|Takes low rumble out of a microphone on channel 1, for the input chosen here.|OFF, FRONT, W.L., REAR|OFF| The filter passes 200 Hz to 10 kHz.
MIC LOWCUT CH2|Takes low rumble out of a microphone on channel 2, for the input chosen here.|OFF, FRONT, W.L., REAR|OFF| The filter passes 200 Hz to 10 kHz.
MIC LOWCUT CH3|Takes low rumble out of a microphone on channel 3, for the input chosen here.|OFF, FRONT, W.L., REAR|OFF| The filter passes 200 Hz to 10 kHz.
MIC LOWCUT CH4|Takes low rumble out of a microphone on channel 4, for the input chosen here.|OFF, FRONT, W.L., REAR|OFF| The filter passes 200 Hz to 10 kHz.
LIMITER CH1|Holds back sound that is too loud on channel 1.|oo|OFF|Does nothing with automatic level.
LIMITER CH2|Holds back sound that is too loud on channel 2.|oo|OFF|Does nothing with automatic level.
LIMITER CH3|Holds back sound that is too loud on channel 3.|oo|OFF|Does nothing with automatic level.
LIMITER CH4|Holds back sound that is too loud on channel 4.|oo|OFF|Does nothing with automatic level.
25M REC CH SEL|How many audio channels DVCPRO and DV record.|2CH, 4CH|2CH
TEST TONE|When colour bars also give a tone.|OFF, NORMAL, ALWAYS, CHSEL|NORMAL|NORMAL: all channels, if AUDIO IN CH1 is at FRONT. ALWAYS: all channels. CHSEL: channels 1 and 2, each if its switch is at FRONT.
@191
## MIC/AUDIO 3/3|Input and output levels.
FRONT MIC POWER|48 V for the microphone on MIC IN.|oo|ON
REAR MIC POWER|48 V for microphones at the rear.|oo|ON|The switch at the connector must be at +48V too.
MONITOR SELECT|What you hear with MONITOR SELECT at ST: stereo or both channels mixed.|STEREO, MIX|STEREO
FRONT MIC LEVEL|The level of the microphone on MIC IN.|-40dB, -50dB|-40dB
REAR MIC CH1/3 LVL|The level of a microphone on AUDIO IN CH1/3.|-50dB, -60dB|-60dB
REAR MIC CH2/4 LVL|The level of a microphone on AUDIO IN CH2/4.|-50dB, -60dB|-60dB
REAR LINE IN LVL|The line level at the rear.|+4dB, 0dB, -3dB|+4dB
AUDIO OUT LVL|The level on AUDIO OUT.|+4dB, 0dB, -3dB|+4dB
HEADROOM|The room above the standard level.|18dB, 20dB|20dB
WIRELESS WARN|Warns when the wireless signal is weak.|oo|OFF
WIRELESS TYPE|A receiver with one or two channels.|SINGLE, DUAL|SINGLE
## TC/UB|Time code and user bits.
TC MODE|Drop frame (DF) or non-drop frame.|DF, NDF|DF|At 50 Hz, 24P and 24PA always non-drop frame.
UB MODE|What the user bits in the LTC hold.|USER, TIME, DATE, EXT, TCG, FRM RATE, REGEN|USER|USER is your own value, EXT comes from TC IN, REGEN goes on from the card.
@192
VITC UB MODE|What the user bits in the VITC hold.|USER/EXT, TIME, DATE, TCG, FRM RATE, REGEN|FRM RATE|Always FRM RATE at 24P and 24PA, and at 30P and 25P with AVC-Intra.
TCG SET HOLD|Starts the first recording after switching on with the time code that was set before.|oo|OFF
FIRST REC TC|The first time code on a card: from the camera, or going on from the last clip on that card.|PRESET, REGEN|REGEN
P.OFF LCD DISPLAY|Keeps the display window on while the camera is off.|oo|ON
TC OUT|What TC OUT gives: always the generator, or the time code of the clip during playback.|TCG, TCG/TCR|TCG
TC DISP SEL|Counts frames up to 30 or up to 24.|30F, 24F|30F|Only at 59.94 Hz.
TC VIDEO SYNCHRO|Makes up for the picture delay at 24P, 30P and 25P: 0 no, 1 on TC IN, 2 on TC OUT, 3 on both.|0, 1, 2, 3|0
REC REVIEW REGEN|Goes on from the time code on the card after a recording review.|oo|OFF|Set RET SW to R.REVIEW.
## UMID SET/INFO|Your details for the clip identification.
COUNTRY|Your country.||NO-INFO
ORGANIZATION|Your organisation or company.||NO-INFO
USER|Your name.||NO-INFO
DEVICE NODE|Shows the number of the camera.|||Display only.
@193
# FILE|Saving and reading settings.
## SD CARD READ/WRITE|Camera settings on an SD card.
R.SELECT|The file to read.|1, 2, 3, 4, 5, 6, 7, 8|1
READ|Reads the settings from the card.
W.SELECT|The file to write.|1, 2, 3, 4, 5, 6, 7, 8|1
WRITE|Writes the settings to the card.
CARD CONFIG|Formats the SD card.|||This erases the card.
TITLE READ|Reads the titles on the card.
TITLE1 - 8|A name for each file.|up to 8 letters
## SD CARD R/W SELECT|Which settings are read and written with the SD card.
SYSTEM MODE R/W|The SYSTEM MODE screen.|oo|OFF
ID READ/WRITE|The CAMERA ID.|oo|OFF
USER MENU SELECT R/W|The choice for the USER MENU.|oo|ON
SYSTEM MENU R/W|The other screens of SYSTEM SETTING, and the OPTION MENU.|oo|ON
PAINT MENU LEVEL R/W|The values on the PAINT page.|oo|ON
PAINT MENU SW() R/W|The switches on the PAINT page.|oo|ON
VF MENU R/W|The VF page.|oo|ON
CAM OPE MENU R/W|The CAM OPERATION page.|oo|ON
MAINTE MENU R/W|The MAINTENANCE page.|oo|ON
MAIN OPE MENU R/W|The MAIN OPERATION page.|oo|ON
@194
## CAC FILE CARD READ|Files that correct coloured edges of a lens, on an SD card.
CARD FILE SELECT|The file to read or delete.|1…32|1
READ|Reads the file. A FILE READ screen then asks where to keep it in the camera.
DELETE|Deletes the file on the card.
TITLE READ|Reads the names on the card.
TITLE SCROLL|Scrolls through the names of files 01 to 32.|1…25|1
## LENS FILE|Settings for a lens, in the camera.
FILE NO.|The number of the lens file.|1, 2, 3, 4, 5, 6, 7, 8|1
READ|Reads the lens file.
WRITE|Writes the lens file.
RESET ALL|Puts all data of the lens file back.
TITLE1 - 8|A name for each lens file.|up to 12 letters
## LENS FILE CARD R/W|Lens files on an SD card.
CARD FILE SELECT|The number of the file on the card.||1
READ|Reads the lens files from the card.
WRITE|Writes the lens files to the card.
TITLE READ|Reads the names on the card.
TITLE1 - 8|A name for each file.|up to 12 letters
@195
## SCENE|Four sets of picture settings, and your own settings.
READ USER DATA|Goes back to the settings that you saved with WRITE USER DATA.
SCENE SEL|The scene file.|1, 2, 3, 4|1
READ|Reads the scene file.
WRITE|Writes the scene file.
RESET|Puts the scene file back to its first values.
TITLE 1-4|A name for each scene file.
## INITIALIZE|Back to the factory settings.
READ FACTORY DATA|Puts the MAIN MENU and the OPTION MENU back to the factory settings.|||Scene files, user data, lens files and black shading stay as they are.
WRITE USER DATA|Saves the present settings as your own settings.
@196
# MAINTENANCE|Checks and adjustments.
## SYSTEM CHECK|A test of the camera.
COLOR CHECK|Shows the red, green and blue level in the centre of the picture.|oo|OFF
## LENS ADJ|For setting up a lens.
F2.8 ADJ|Puts the iris at F2.8.|oo|OFF
F16 ADJ|Puts the iris at F16.|oo|OFF
## BLACK SHADING|Uneven black.
CORRECT|Uses the correction.|oo|ON
DETECTION (DIG)|Measures and corrects it.|||Close the lens first.
## WHITE SHADING|Uneven brightness of a lens.
CORRECT|Uses the correction.|oo|ON
R H SAW|Correction of red with a slope, horizontal.|−255…+255|+000
R H PARA|Correction of red with a curve, horizontal.|−255…+255|+000
R V SAW|Correction of red with a slope, vertical.|−255…+255|+000
R V PARA|Correction of red with a curve, vertical.|−255…+255|+000
G H SAW|Correction of green with a slope, horizontal.|−255…+255|+000
G H PARA|Correction of green with a curve, horizontal.|−255…+255|+000
G V SAW|Correction of green with a slope, vertical.|−255…+255|+000
G V PARA|Correction of green with a curve, vertical.|−255…+255|+000
B H SAW|Correction of blue with a slope, horizontal.|−255…+255|+000
B H PARA|Correction of blue with a curve, horizontal.|−255…+255|+000
B V SAW|Correction of blue with a slope, vertical.|−255…+255|+000
B V PARA|Correction of blue with a curve, vertical.|−255…+255|+000
## LENS FILE ADJ|The values of a lens file.
LENS FILE ADJ MODE|ON sets your own red and blue gain and flare aside, to adjust the lens file.|oo|OFF
LENS R GAIN OFFSET|Red gain for this lens.|−200…+200|+000
LENS B GAIN OFFSET|Blue gain for this lens.|−200…+200|+000
LENS R FLARE|Stray light in red.|000…100
LENS G FLARE|Stray light in green.|000…100
LENS B FLARE|Stray light in blue.|000…100
@197
## CAC ADJ|Correction of coloured edges.
CAC CONTROL|Uses the correction.|oo|ON
CAC FILE DELETE|Deletes the file chosen below from the camera.
CAC FILE NO.|The file to delete.|1…32|1
TITLE SCROLL|Scrolls through the names of files 01 to 32.|1…25|1
## DIAGNOSTIC 1/3|Versions.
VERSION|The version of all software in the camera.
MODEL NAME|The name of the camera.
## DIAGNOSTIC 2/3|Versions of the camera part.
CAM SOFT|Camera software.
CAM TABLE|Table.
PULSE FPGA|Program that drives the sensors.
FMUC FPGA|Program for the frame memory.
CHAR FPGA|Program for the text in the picture.
## DIAGNOSTIC 3/3|Versions of the recording part.
SYSCON SOFT|System control.
LCD SOFT|Display window.
P2CS BL2-1|P2 control, start program 1.
P2CS BL2-2|P2 control, start program 2.
P2CS KR|P2 control, kernel.
P2CS AP|P2 control, application.
VUP|Update system.
VUP FS|File system for updates.
## HOURS METER|How much the camera was used.
OPERATION|The hours that it was on.
P.ON TIMES|How many times it was switched on.
@161
# USER MENU SELECT|What the USER MENU shows. That is the short menu that opens with one press on MENU. It holds up to 42 camera lines and 14 memory lines.
@198
# OPTION MENU|A separate menu. Hold LIGHT and press MENU to open it.
## OPTION|Lock, user bits and fan.
ENG SECURITY|Keeps the menu closed.|oo|OFF|Ask your dealer to undo it.
FRAME RATE UB|The user bits at 24P and 24PA: the frame rate, or what the menu TC/UB says.|FRM RATE, MENU|FRM RATE
FAN MODE|Lets the fan run when the camera gets warm, or keeps it still.|OFF, AUTO|AUTO|With OFF the camera can get too warm to work. It is AUTO again after switching on.
## AREA SETTING|The region.
AREA SELECT|The television system of the region. NTSC (J) is Japan.|NTSC, NTSC (J), PAL|NTSC
AREA SET|Puts the choice above into use.
@118
# THUMBNAIL MENU|The menu of the clips. Press THUMBNAIL, then the MENU button behind the rear door. This menu is not in the practice copy.
## THUMBNAIL|Which clips you see.
ALL CLIP|All clips.
@122
SAME FORMAT CLIPS|Clips in the format that the camera is set to.
SELECTED CLIPS|Clips that you selected with SET.
MARKED CLIPS|Clips with a shot mark.
TEXT MEMO CLIPS|Clips with a text memo.
SLOT CLIPS|Clips on the card in one slot.|SLOT1, SLOT2
@132
SETUP, INDICATOR|Which marks appear on the thumbnails: MARKER, TEXT MEMO, WIDE and PROXY. ALL HIDE hides them all.|oo|ON for the four marks, OFF for ALL HIDE
SETUP, DATA DISPLAY|What is written under a thumbnail.|TC, UB, TIME, DATE, DATE TIME, USER CLIP NAME|TC
SETUP, DATE FORMAT|The order of the date.|Y-M-D, M-D-Y, D-M-Y|M-D-Y
SETUP, THUMBNAIL SIZE|LARGE shows 3 × 2 clips, NORMAL 4 × 3.|LARGE, NORMAL|NORMAL
SETUP, PLAYBACK RESUME|Goes on where you stopped, or starts again at the beginning of the clip.|oo
SETUP, THUMBNAIL INIT|Puts these settings back to the factory settings.
@118
## OPERATION|What you can do with clips.
DELETE|Deletes the selected clips.
@131
FORMAT|Formats a P2 card or the SD card.|||This erases the card.
@118
REPAIR CLIP|Repairs clips with a yellow defect mark.
RE-CONNECTION|Joins the parts of a clip that is spread over cards.
COPY|Copies the selected clips.
EXCH. THUMBNAIL|Chooses another picture for the thumbnail, at a text memo.
## PROPERTY|Details.
CLIP PROPERTY|All details of a clip.
CARD STATUS|The space on the cards.
DEVICES|Information about devices.
PROPERTY SETUP|What CARD STATUS shows.
## META DATA|Texts that are recorded with the clips.
@129
LOAD|Reads a file with texts from the SD card.
RECORD|Records these texts with new clips.|oo|OFF
@130
USER CLIP NAME|How clips are named: TYPE2 adds a number.|TYPE1, TYPE2|TYPE1
INITIALIZE|Clears the texts that were read.
@129
PROPERTY|Shows and changes the texts that were read.
@118
LANGUAGE|The language of this menu.
## HDD|Copying to a hard disk, in USB HOST mode.
EXPORT|Copies cards to the hard disk.
EXPLORE|Shows what is on the hard disk.
SETUP|Settings for the hard disk.
`;
/* ---- turn the text into menus: [{n,what,p,scr:[{n,what,p,items:[{n,what,opts,def,warn,p}|{h,what}]}]}] ; {h} opens a deeper level, {h:''} closes it. A › in {h} stands for one more level ---- */
const M=[];let p=162,m,s;
for(const raw of TXT.split('\n')){const l=raw.trim();if(!l)continue;
 if(l[0]=='@'){p=+l.slice(1);continue}
 if(l.startsWith('# ')){const [n,w]=l.slice(2).split('|');M.push(m={n,what:w,p,scr:[]});s=null;continue}
 if(l.startsWith('## ')){const [n,w]=l.slice(3).split('|');m.scr.push(s={n:n=='.'?'':n,what:w||'',p,items:[]});continue}
 if(l.startsWith('- ')){const [n,w]=l.slice(2).split('|');s.items.push({h:n=='.'?'':n,what:w||'',p});continue}
 let [n,what,o='',d,warn]=l.split('|');o=o=='oo'?'ON, OFF':o=='ed'?'ENABLE, DISABLE':o;
 s.items.push({n,what,opts:o,def:d||'',warn:(warn||'').trim(),p})}
window.PX50_MENUS=M;
})();

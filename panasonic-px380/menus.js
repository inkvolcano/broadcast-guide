/* Panasonic AJ-PX380 menu (manual p. 129-155). Names, options and factory settings follow the operating instructions VQT5L72A-8(E); explanations are in our own words.
   One line per setting:  NAME | what it does | options | factory setting | note.   # = menu, ## = group inside it ("## ." = back to lines in the menu itself), @ = manual page.
   "oo" = ON, OFF.  "ed" = ENABLE, DISABLE. */
(()=>{
const TXT=`
@131
# SCENE FILE|The look of the picture, kept in six scene files. Not available while the thumbnail screen is open.
NAME EDIT|The name of the scene file, up to six characters.
LOAD/SAVE/INITIALIZE|Loads a scene file, saves the current settings as scene file 1 to 6 with a title, or puts it back to the factory settings.|LOAD, SAVE, INITIALIZE
SYNC SCAN TYPE|Shows the synchro scan speed as a time or as the opening angle of the shutter.|sec, deg|sec
SYNCHRO SCAN|The speed of synchro scan, for filming a television and other screens.||1/60.0
MASTER DTL|The sharpening as a whole.|−31…31|0
DTL CORING|Keeps noise out of the sharpening.|0…60|1
## DETAIL SETTING|More settings for the sharpening.
DETAIL|All sharpening on or off.|oo|ON
V.DTL LEVEL|Strength of the sharpening from top to bottom.|−7…7|0
H.DTL FREQ.|How fine the detail is that gets sharpened from left to right.|−7…7|0
V. DTL FREQ.|How fine the detail is that gets sharpened from top to bottom.|0…2|1
LEVEL DEPEND.|Less sharpening in the dark parts. With a high value also in the bright parts.|−7…7|0
KNEE APE LVL|Sharpening in the bright parts.|OFF, 1, 2, 3, 4, 5|2
DTL GAIN(+)|Strength of the bright side of the outlines.|−31…31|0
DTL GAIN(−)|Strength of the dark side of the outlines.|−31…31|0
## .
SKIN TONE DTL A|Uses the sharpening for skin with table A, alone or together with B and C.|oo|OFF
SKIN TONE DTL B|Uses the sharpening for skin with table B, alone or together with A and C.|oo|OFF
@132
SKIN TONE DTL C|Uses the sharpening for skin with table C, alone or together with A and B.|oo|OFF
SKIN TONE ZEBRA|Marks the skin area with stripes in the viewfinder.|oo|ON|Only when table A, B or C is on.
## SKIN TONE DTL SETTING|Which skin colour belongs to each table.
DETECT TABLE|The table that you fill or change.|A, B, C|A
SKIN TONE GET|Reads the colour near the centre mark into the table chosen at DETECT TABLE.
SKIN DTL EFFECT|How strongly the skin tone sharpening works.|0…31|16
I CENTER|The middle of the skin area on the I axis.|0…255|35
I WIDTH|The width of the skin area along the I axis.|0…255|55
Q WIDTH|The width of the skin area along the Q axis.|0…90|10
Q PHASE|Turns the skin area, measured from the Q axis.|−180…179|0
## RB GAIN CONTROL SETTING|The red and blue gain at each position of the WHITE BAL switch.
R GAIN AWB PRE|Red gain at WHITE BAL PRST.|−200…200|0
B GAIN AWB PRE|Blue gain at WHITE BAL PRST.|−200…200|0
R GAIN AWB A|Red gain at WHITE BAL A.|−200…200|0
B GAIN AWB A|Blue gain at WHITE BAL A.|−200…200|0
R GAIN AWB B|Red gain at WHITE BAL B.|−200…200|0
B GAIN AWB B|Blue gain at WHITE BAL B.|−200…200|0
AWB A GAIN OFFSET|After an automatic white balance at A: ON keeps your red and blue gain, OFF puts them back to 0.|oo|OFF
AWB B GAIN OFFSET|After an automatic white balance at B: ON keeps your red and blue gain, OFF puts them back to 0.|oo|OFF
## COLOR TEMP Ach SETTING|The colour temperature of white balance memory A.
COLOR TEMP|The colour temperature at WHITE BAL A. After an automatic white balance you can change it here.||3200K|From 2000K to 15000K. The manual does not list the steps.
R Gain|The red output at WHITE BAL A.|−400…400|0
@133
B Gain|The blue output at WHITE BAL A.|−400…400|0
G AXIS|The green axis at WHITE BAL A. It changes red and blue together.|−400…400|0
## COLOR TEMP Bch SETTING|The colour temperature of white balance memory B.
COLOR TEMP|The colour temperature at WHITE BAL B. After an automatic white balance you can change it here.||3200K|From 2000K to 15000K. The manual does not list the steps.
R Gain|The red output at WHITE BAL B.|−400…400|0
B Gain|The blue output at WHITE BAL B.|−400…400|0
G AXIS|The green axis at WHITE BAL B. It changes red and blue together.|−400…400|0
## .
CHROMA LEVEL|How strong all colours are. OFF gives a picture without colour.|−99%…40%, OFF|0%
CHROMA PHASE|A fine change of the hue of all colours.|−31…31|0
MATRIX|The set of colours: for outdoors and halogen lamps (NORM1), more vivid (NORM2), for fluorescent lamps (FLUO.) or for a cinema look (CINELIKE).|NORM1, NORM2, FLUO., CINELIKE|NORM1
## MATRIX SETTING|Changes the linear matrix colour by colour.
MATRIX R-G|The matrix between red and green.|−63…63|0
MATRIX R-B|The matrix between red and blue.|−63…63|0
MATRIX G-R|The matrix between green and red.|−63…63|0
MATRIX G-B|The matrix between green and blue.|−63…63|0
MATRIX B-R|The matrix between blue and red.|−63…63|0
MATRIX B-G|The matrix between blue and green.|−63…63|0
## COLOR CORRECTION SETTING|Changes separate colours: how strong they are (SAT) and their hue (PHASE).
R (SAT)|How strong red is.|−63…63|0
R (PHASE)|The hue of red.|−63…63|0
R-R-Mg (SAT)|How strong the step between red and red-magenta is.|−63…63|0
R-R-Mg (PHASE)|The hue of the step between red and red-magenta.|−63…63|0
R-Mg (SAT)|How strong the range between red and magenta is.|−63…63|0
@134
R-Mg (PHASE)|The hue of the range between red and magenta.|−63…63|0
Mg (SAT)|How strong magenta is.|−63…63|0
Mg (PHASE)|The hue of magenta.|−63…63|0
Mg-B (SAT)|How strong the range between magenta and blue is.|−63…63|0
Mg-B (PHASE)|The hue of the range between magenta and blue.|−63…63|0
B (SAT)|How strong blue is.|−63…63|0
B (PHASE)|The hue of blue.|−63…63|0
B-Cy (SAT)|How strong the range between blue and cyan is.|−63…63|0
B-Cy (PHASE)|The hue of the range between blue and cyan.|−63…63|0
Cy (SAT)|How strong cyan is.|−63…63|0
Cy (PHASE)|The hue of cyan.|−63…63|0
Cy-G (SAT)|How strong the range between cyan and green is.|−63…63|0
Cy-G (PHASE)|The hue of the range between cyan and green.|−63…63|0
G (SAT)|How strong green is.|−63…63|0
G (PHASE)|The hue of green.|−63…63|0
G-Yl (SAT)|How strong the range between green and yellow is.|−63…63|0
G-Yl (PHASE)|The hue of the range between green and yellow.|−63…63|0
Yl (SAT)|How strong yellow is.|−63…63|0
Yl (PHASE)|The hue of yellow.|−63…63|0
Yl-Yl-R (SAT)|How strong the step between yellow and yellow-red is.|−63…63|0
Yl-Yl-R (PHASE)|The hue of the step between yellow and yellow-red.|−63…63|0
Yl-R (SAT)|How strong the range between yellow and red is.|−63…63|0
Yl-R (PHASE)|The hue of the range between yellow and red.|−63…63|0
Yl-R-R (SAT)|How strong the step between yellow-red and red is.|−63…63|0
@135
Yl-R-R (PHASE)|The hue of the step between yellow-red and red.|−63…63|0
## .
MASTER PED|The black level of the whole picture.|−200…200|16
## RGB BLACK CONTROL SETTING|The black level of each colour.
R PED|The black level of red.|−100…100|0
G PED|The black level of green.|−100…100|0
B PED|The black level of blue.|−100…100|0
PEDESTAL OFFSET|After an automatic black balance: ON keeps your red, green and blue black levels, OFF puts them back to 0.|oo|OFF
## .
GAMMA MODE SEL|The shape of the curve. SD lifts dark parts more than HD. FILMLIKE1 to 3 keep more and more of the highlights. FILM-REC and VIDEO-REC are cine curves.|HD, SD, FILMLIKE1, FILMLIKE2, FILMLIKE3, FILM-REC, VIDEO-REC|HD
## GAMMA SETTING|Details of the brightness curve.
MASTER GAMMA|The gamma, in steps of 0.01.|0.30…0.75|0.45
F-REC DYNAMIC LVL|The dynamic range with FILM-REC.|200%, 300%, 400%, 500%, 600%|600%|Only works with FILM-REC.
F-REC BLACK STR LVL|How far black is opened up with FILM-REC.|0%…30%|0%|Only works with FILM-REC.
V-REC KNEE SLOPE|The knee slope with VIDEO-REC.|150%, 200%, 250%, 300%, 350%, 400%, 450%, 500%|500%|Only works with VIDEO-REC.
V-REC KNEE POINT|The knee point with VIDEO-REC.|30%…107%|30%|Only works with VIDEO-REC.
BLACK GAMMA|The curve in the dark parts. Minus presses them together, plus opens them up.|−8, −7, −6, −5, −4, −3, −2, −1, OFF, 1, 2, 3, 4, 5, 6, 7, 8|OFF
B. GAMMA RANGE|Up to which level BLACK GAMMA works: about 20% (1), 30% (2) or 40% (3).|1, 2, 3|1
## KNEE SETTING|How the bright parts are pressed together.
MANUAL KNEE|Uses the knee settings below while the AUTO KNEE switch is at OFF.|oo|ON
A.KNEE RESPONSE|The speed of the automatic knee. A low number is faster.|1…8|4
KNEE MASTER POINT|The level where the bright parts start to be pressed together, in steps of 0.5%.|70.0%…107.0% (0.5 step)|93.0%
KNEE MASTER SLOPE|How strongly they are pressed together.|0…99|85
KNEE MASTER SLOPE Rch|The knee slope of red.|−31…31|0
KNEE MASTER SLOPE Bch|The knee slope of blue.|−31…31|0
## .
@136
HI-COLOR SW|Gives strong colours more room.|oo|ON
HI-COLOR LVL|How much room HI-COLOR gives.|1…32|16
## WHITE CLIP SETTING|The limit for white.
WHITE CLIP|Limits white to WHITE CLIP LVL.|oo|ON
WHITE CLIP LVL|The highest level of white.|90%…109%|109%
Rch CLIP LVL|The white limit for red.|−31…31|0
Bch CLIP LVL|The white limit for blue.|−31…31|0
## .
DRS EFFECT DEPTH|How strongly DRS presses the bright parts together.|1, 2, 3|1
A.IRIS LEVEL|Uses the setting below for the automatic aperture.|oo|ON
A.IRIS LEVEL EFFECT|How bright the automatic aperture makes the picture. Higher is brighter.|−50…50|0
# SYSTEM MODE|What the camera records: lines, frequency and codec.
LINE&FREQ|The number of lines and the frequency.|1080-59.94P, 1080-50P, 1080-59.94i, 1080-50i, 1080-23.98PsF, 720-59.94P, 720-50P, 480-59.94i, 576-50i||The camera must restart after a change.
REC FORMAT|The codec and frame rate of the recording.|AVC-I100/60P, AVC-I100/60i, AVC-I100/50P, AVC-I100/50i, AVC-I100/30PN, AVC-I100/24PN, AVC-I100/25PN, AVC-I50/60P, AVC-I50/60i, AVC-I50/50P, AVC-I50/50i, AVC-G50/60P, AVC-G50/60i, AVC-G50/50P, AVC-G50/50i, AVC-G50/30PN, AVC-G50/24PN, AVC-G50/25PN, AVC-G25/60P, AVC-G25/60i, AVC-G25/50P, AVC-G25/50i, AVC-G25/30PN, AVC-G25/24PN, AVC-G25/25PN, AVC-G12/60P, AVC-G12/60i, AVC-G12/50P, AVC-G12/50i, AVC-G12/30PN, AVC-G12/24PN, AVC-G12/25PN, DVCPRO HD/60P, DVCPRO HD/60i, DVCPRO HD/50P, DVCPRO HD/50i, DVCPRO50/60i, DVCPRO50/50i, DVCPRO/60i, DVCPRO/50i, DV/60i, DV/50i
CAMERA MODE|How the camera films in SD.|60i, 50i, 30P, 25P
AUDIO SMPL RES|The depth of the sound.|16BIT, 24BIT|16BIT|A choice with AVC-I100 and AVC-I50. With other formats it is fixed.
REC SIGNAL|Records the camera, or the signal at SDI OUT2/IN.|CAM, SDI|CAM|Always CAM after switching on. With SDI the connector SDI OUT2/IN is an input by itself.
ASPECT CONV|How a wide picture is recorded in 480i and 576i: cut the sides, bars above and below, or squeeze.|SIDE CROP, LETTER BOX, SQUEEZE|SIDE CROP
SCAN REVERSE|Turns the picture upside down and left to right.|oo|OFF
@137
SETUP|The black step in the 480i picture.|0%, 7.5%A
SHOOTING MODE|NORMAL for normal light, HIGH SENS. for dark places. The viewfinder then shows H.SENS.|NORMAL, HIGH SENS.|NORMAL
BS DIRECT MODE|For a direct connection to the base station AG-BS300P or AG-BS300E.|oo|OFF|The camera must restart after a change.
# USER SW|What the user buttons and the RET button of the lens do.
USER MAIN|The function of the USER MAIN button.|INHIBIT, LEVEL GAUGE, LEVEL GAUGE RESET, WFM, D.ZOOM x2, D.ZOOM x4, DRS, FBC, S.GAIN, ATW, ATW LOCK, SPOTLIGHT, BACKLIGHT, Y GET, PRE REC, TEXT MEMO, SHOT MARK, DEL LAST CLIP, SLOT SEL, REC MEDIA, AUDIO MON SEL, REC CHECK, CAM RET, USB MODE, PLAYLIST, REC DURING UPLOAD, UPLOAD LIST, STREAMING START, EVF COLOR, LOAD USER FILE|Y GET|The meaning of each function is on page 60.
USER1|The function of the USER1 button.|INHIBIT, LEVEL GAUGE, LEVEL GAUGE RESET, WFM, D.ZOOM x2, D.ZOOM x4, DRS, FBC, S.GAIN, ATW, ATW LOCK, SPOTLIGHT, BACKLIGHT, Y GET, PRE REC, TEXT MEMO, SHOT MARK, DEL LAST CLIP, SLOT SEL, REC MEDIA, AUDIO MON SEL, REC CHECK, CAM RET, USB MODE, PLAYLIST, REC DURING UPLOAD, UPLOAD LIST, STREAMING START, EVF COLOR, LOAD USER FILE|TEXT MEMO|The meaning of each function is on page 60.
USER2|The function of the USER2 button.|INHIBIT, LEVEL GAUGE, LEVEL GAUGE RESET, WFM, D.ZOOM x2, D.ZOOM x4, DRS, FBC, S.GAIN, ATW, ATW LOCK, SPOTLIGHT, BACKLIGHT, Y GET, PRE REC, TEXT MEMO, SHOT MARK, DEL LAST CLIP, SLOT SEL, REC MEDIA, AUDIO MON SEL, REC CHECK, CAM RET, USB MODE, PLAYLIST, REC DURING UPLOAD, UPLOAD LIST, STREAMING START, EVF COLOR, LOAD USER FILE|LEVEL GAUGE|The meaning of each function is on page 60.
RET SW|What the RET button on the lens does.|INHIBIT, D.ZOOM x2, D.ZOOM x4, REC CHECK, CAM RET, BS CALL, TALK, TEXT MEMO, SHOT MARK, REC DURING UPLOAD, UPLOAD LIST, STREAMING START, EVF COLOR|REC CHECK
# SW MODE|How the switches and the helping functions work. Not available while the thumbnail screen is open.
LOW GAIN|The gain at position L of the GAIN switch.|−3dB…18dB (3 step)|0dB|In steps of 3 dB.
MID GAIN|The gain at position M of the GAIN switch.|−3dB…18dB (3 step)|6dB|In steps of 3 dB.
HIGH GAIN|The gain at position H of the GAIN switch.|−3dB…18dB (3 step)|12dB|In steps of 3 dB.
SUPER GAIN|The gain of a USER button with S.GAIN. With ALL each press goes to the next value, and then off.|24dB, 30dB, 36dB, ALL|30dB
ATW|Uses position B of the WHITE BAL switch for auto tracking white balance.|Bch, OFF|OFF
ATW SPEED|How fast auto tracking white balance follows.|FAST, NORMAL, SLOW|NORMAL
@138
ATW TARGET R|Shifts red in the white balance that auto tracking aims for.|−10…10|0
ATW TARGET B|Shifts blue in the white balance that auto tracking aims for.|−10…10|0
W.BAL PRESET|The colour temperature at PRST of the WHITE BAL switch.|3200K, 5600K, VAR|3200K
W.BAL VAR|The value for VAR at W.BAL PRESET.||3200K|Only with VAR at W.BAL PRESET and the WHITE BAL switch at PRST. You can also turn the jog dial for it. From 2000K to 15000K; the manual does not list the steps.
FOCUS ASSIST MODE|What the FOCUS ASSIST button does: enlarge the centre (EXPAND) or colour the outlines (FOCUS IN COLOR).|EXPAND, FOCUS IN COLOR|EXPAND
## FOCUS IN COLOR SETTING|How the coloured outlines look.
PEAKING COLOR|The colour of the outlines with FOCUS IN COLOR.|RED, GREEN, BLUE|RED
PICTURE B/W|Shows the picture in black and white with FOCUS IN COLOR, so that the outlines stand out.|oo|OFF
## .
EXPAND MODE|When the enlarged picture ends: after 10 seconds, after another press, or at the start of recording.|10SEC, HOLD, UNTIL REC|10SEC|The picture is not enlarged during recording.
IRIS GAIN|Sets the strength of the aperture control on the camera or on the lens.|CAM, LENS|CAM
IRIS GAIN VALUE|The strength when CAM is chosen.|1…20|10
A.IRIS WINDOW|Where it measures: near the centre, near the bottom, or a spot in the centre.|NORM1, NORM2, CENTER|NORM1
AGC|Lets the camera set the gain.|oo|OFF
AGC LIMIT|The highest gain it may use.|3dB, 6dB, 12dB, 18dB|12dB
AGC POINT|The aperture where automatic gain takes over from the automatic aperture.|F2.8, F4.0, F5.6|F2.8
AUTO KNEE SW|What the ON position of the AUTO KNEE switch starts: DRS, the auto knee (ON) or nothing (OFF).|DRS, ON, OFF|ON
WFM MODE|What a USER button with WFM shows: the waveform, the vector, or each in turn.|WAVE, VECTOR, WAVE/VECTOR|WAVE
BARS TYPE|The type of colour bars. SPLIT is meant for satellite news gathering.|SMPTE, FULL BARS, SPLIT, ARIB|SMPTE
@139
# RECORDING SETUP|Ways of recording, proxy, user bits and data.
REC MEDIA|Records on microP2 cards (slots 1 and 2) or on a P2 card (slot 3).|microP2, P2|microP2
FILE SPLIT|Cuts a long recording into files of 4 GB (SPLIT) or 128 seconds (SHORT SPLIT), or keeps one file (ONE FILE, for AVC-LongG on microP2 cards above 32 GB).|ONE FILE, SPLIT, SHORT SPLIT|SPLIT|A clip in one file cannot be copied to a P2 card, a 32 GB microP2 card or a storage device. SHORT SPLIT does not work with interval, one-shot and loop recording.
RECORDING|Normal, one short cut at a time with pauses (INTERVAL), one short cut per press (ONE SHOT), or round and round over two cards (LOOP).|NORMAL, INTERVAL, ONE SHOT, LOOP|NORMAL
## RECORDING SETTING|Times for interval and one-shot recording.
RECORDING HOLD|Remembers RECORDING after switching off.|oo|OFF
ONE SHOT TIME|The length of one cut with ONE SHOT.|1frm, 2frm, 4frm, 8frm, 16frm, 1s|1frm
INTERVAL TIME|The time between two cuts with INTERVAL.|2frm, 4frm, 8frm, 16frm, 1s, 2s, 5s, 10s, 30s, 1min, 5min, 10min|2frm
START DELAY|Waits about one second before an interval or one-shot recording starts.|oo|OFF
## .
PRE REC|Also keeps the time before you press REC: about three seconds in HD, about seven in SD.|oo|OFF
ONE CLIP REC|Joins several recordings into one clip.|oo|OFF
SIMUL REC|Records the same on two cards.|oo|OFF
## DUAL CODEC SETTING|A small proxy file next to the main recording, or a stream.
CODEC USAGE|Makes a small proxy file next to the main recording, on the P2 card or also on the SD card, or a stream.|PROXY REC(P2), PROXY REC(P2&SD), STREAMING, OFF|OFF
PROXY REC MODE|The quality of the proxy file.|LOW 2CH MOV, HQ 2CH MOV, SHQ 2CH MOV, AVC-G6 2CH MOV|HQ 2CH MOV
STREAMING MODE|The quality of the stream.|LOW, HQ, AVC-G6, SHQ (QoS), AVC-G (QoS)|HQ
PROXY DISP|Shows information about the proxy recording. With OFF, warnings appear for three seconds.|oo|OFF
@140
QoS MAX RATE|The highest data rate of the stream.|256Kbps, 512Kbps, 1Mbps, 1.5Mbps, 2.5Mbps, 3.5Mbps, 6Mbps, 9Mbps|9Mbps|Used when the camera starts the stream (START TRIGGER at CAMERA). 9Mbps is not possible with SHQ (QoS).
QoS MIN RATE|The lowest data rate of the stream.|256Kbps, 512Kbps, 1Mbps, 1.5Mbps, 2.5Mbps, 3.5Mbps, 6Mbps, 9Mbps|256Kbps|Used when the camera starts the stream (START TRIGGER at CAMERA).
STREAMING LATENCY|NORMAL for a steady stream, SHORT for less delay.|NORMAL, SHORT|NORMAL|Used when the camera starts the stream (START TRIGGER at CAMERA).
## .
START TEXT MEMO|Adds a text memo at the start of each recording.|oo|OFF
DF MODE|Drop frame or non-drop frame.|DF, NDF|DF
UBG MODE|What goes into the user bits: your own value, the time, the date, the value at the TC IN/OUT connector (EXT), the time code, camera data, or the value that goes on from the card (REGEN).|USER, TIME, DATE, EXT, TCG, FRAME RATE, REGEN|USER
VITC UBG MODE|The same for the user bits in the VITC.|USER/EXT, TIME, DATE, TCG, FRAME RATE, REGEN|USER/EXT
## REC META DATA|Data that is stored with each clip.
LOAD|Reads a metadata file from the SD card.
RECORD|Adds the loaded data to each recording.|oo|OFF
USER CLIP NAME|The clip name. With RECORD at ON: the loaded name (TYPE1), or that name with a counter (TYPE2). With OFF: the same as GLOBAL CLIP ID (TYPE1) or as CLIP NAME (TYPE2).|TYPE1, TYPE2|TYPE1
CARD SERIAL|Stores the serial number and type of the card in a text memo.|oo|OFF
INITIALIZE|Clears all loaded data.
PROPERTY|Shows the loaded data, so that you can correct it.
LANGUAGE|The language for these data.|ENGLISH, JAPANESE||Only shown with NTSC (J) at AREA SETTING.
# CLIP|Work on clips: copy, delete and their data. Only available while the thumbnail screen is open.
@141
REPOSITION|Which clips the thumbnail screen shows. NG CLIPS are the damaged ones.|ALL CLIP, SAME FORMAT CLIPS, SELECTED CLIPS, MARKED CLIPS, TEXT MEMO CLIPS, SLOT CLIPS, NG CLIPS|ALL CLIP
DELETE|Deletes the selected clips.
FORMAT|Erases a card.|SLOT 1, SLOT 2, SLOT 3, SD CARD||Everything on the card is lost.
FORMAT(STORAGE)|Erases a storage device at the USB2.0 connector for devices.|TYPE S, FAT||Only while the storage screens are open. Everything on it is lost.
COPY|Copies the selected clips.|SLOT 1, SLOT 2, SLOT 3, SD CARD, STORAGE, FTP, FTP(PROXY)
EXPORT|Writes whole cards to a storage device, or the SD card to an FTP server.|ALL SLOT, SLOT 1, SLOT 2, SLOT 3, SD CARD
IMPORT|Writes whole cards back from a storage device or FTP server.|SLOT 1, SLOT 2, SLOT 3, SD CARD, STORAGE, FTP
REPAIR|Tries to repair a damaged clip with a yellow sign.
RE-CONNECT|Joins the parts of a clip that was recorded over more than one card.
EXCH. THUMBNAIL|Uses the picture at a text memo as the thumbnail.
EXPLORE|Opens the information screen of a storage device or FTP server.|STORAGE, FTP
AUTHENTICATE|Asks for the CPS password of a card that is marked AUTH NG CARD.
CHANGE PARTITION NAME|Gives a partition of the storage device another name.|||Only for TYPE S, in the storage explorer.
DELETE LAST PARTITION|Deletes the last partition of the storage device.|||Only in the storage explorer.
DELETE FOLDER|Deletes folders on a FAT storage device.
## PROPERTY|Information about clips and cards.
CLIP PROPERTY|Shows the details of a clip. Some can be corrected.
CARD STATUS|Shows the state of the cards in the slots.
CPS PASSWORD|The password for encrypted microP2 cards: load it from an SD card, type it, or delete it.|LOAD, SET, DELETE
SD CARD|Shows information about the SD memory card.
REMAIN SETUP|Shows the space that is left, or the space that is used.|REMAIN, USED|REMAIN
FREE CAP. OF PARTITION|Shows the free space in a partition.|||Only with the thumbnails of a TYPE S storage device.
@142
## THUMBNAIL SETUP|How the thumbnail screen looks.
INDICATOR|Which signs stand with a clip: shot mark (MARKER), TEXT MEMO, WIDE and PROXY, or none (ALL HIDE).||all four
DATA DISPLAY|What stands at the time of each clip.|TC, UB, TIME, DATE, DATE TIME, CLIP NAME, USER CLIP NAME, SLOT, THUMBNAIL TC|TC
THUMBNAIL SIZE|Small with details (4 × 3), medium (4 × 3) or large (3 × 2).|SMALL, MEDIUM, LARGE|MEDIUM
PB POSITION|Where playback starts: where it stopped, at the thumbnail, or at the start of the clip.|RESUME, THUMBNAIL TC, START TC|START TC
PROPERTY DISP.|Which details stand next to a small thumbnail. The list is on page 143.
INFORMATION SEL.|Shows information about the clips or about a bonding device.|THUMBNAIL INFO., BONDING DEV. INFO.|THUMBNAIL INFO.
THUMBNAIL INFO.|The number of selected clips, their length, or the length of all clips shown.|NUM. OF CLIPS, DUR. OF SEL CLIPS, TOTAL DURATION|NUM. OF CLIPS
@143
TEXT MEMO IND|Shows the text memo sign on all clips, or not on clips that only carry the card number as a memo.|ALL, HIDE CARD SERIAL|ALL
## STORAGE COPY SETUP|Writing to a storage device.
VERIFY|Checks the data after writing.|oo
# AUDIO SETUP|Microphones, dials, filters and the test tone.
## INPUT SETTING|Microphones and the wireless receiver.
FRONT MIC POWER|Phantom power for the microphone at MIC IN.|oo|ON
FRONT MIC LVL|The input level of a microphone at MIC IN.|−40dB, −50dB, −60dB|−50dB
REAR MIC CH1 LVL|The input level of a microphone at AUDIO IN CH1/3.|−50dB, −60dB|−60dB
REAR MIC CH2 LVL|The input level of a microphone at AUDIO IN CH2/4.|−50dB, −60dB|−60dB
WIRELESS WARN|Warns when the wireless microphone has bad reception.|oo|OFF
WIRELESS TYPE|A wireless receiver with one or two channels.|SINGLE, DUAL|SINGLE
## RECORDING CH SETTING|Dials, filters and limiters of the four channels.
FRONT VR CH1|For which input the F.AUDIO LEVEL dial at the front works on channel 1.|FRONT, W.L., REAR, ALL, OFF|OFF
FRONT VR CH2|For which input the F.AUDIO LEVEL dial at the front works on channel 2.|FRONT, W.L., REAR, ALL, OFF|OFF
FRONT VR CH3|For which input the F.AUDIO LEVEL dial at the front works on channel 3.|FRONT, W.L., REAR, ALL, OFF|OFF
FRONT VR CH4|For which input the F.AUDIO LEVEL dial at the front works on channel 4.|FRONT, W.L., REAR, ALL, OFF|OFF
MIC LOWCUT CH1|Cuts rumble and wind on channel 1.|oo|OFF
@144
MIC LOWCUT CH2|Cuts rumble and wind on channel 2.|oo|OFF
MIC LOWCUT CH3|Cuts rumble and wind on channel 3.|oo|OFF
MIC LOWCUT CH4|Cuts rumble and wind on channel 4.|oo|OFF
LIMITER CH1|Limits loud peaks on channel 1.|oo|OFF
LIMITER CH2|Limits loud peaks on channel 2.|oo|OFF
LIMITER CH3|Limits loud peaks on channel 3.|oo|OFF
LIMITER CH4|Limits loud peaks on channel 4.|oo|OFF
HEADROOM|The room above the standard level.|18dB, 20dB|20dB
## OUTPUT SETTING|The test tone.
TEST TONE|A tone of 1 kHz with the colour bars: on all channels if channel 1 is at FRONT (NORMAL), always (ALWAYS), or only on the channels that are at FRONT (CHSEL).|NORMAL, ALWAYS, CHSEL, OFF|NORMAL|The input of each channel is chosen on the SmartUI screen AUD02:INPUT.
# IN/OUT SEL|What comes out of the connectors, and time code in or out.
SDI OUT1|Output at SDI OUT1.|oo|ON
3G-SDI|The type of 3G-SDI at 1080P.|LEVEL-A, LEVEL-B|LEVEL-B
SDI OUT1 CHAR|Text over the picture at SDI OUT1. MON CHAR follows CHR on the SmartUI screen SET03, or the CHARA button of a remote control.|ON, MON CHAR, OFF|OFF
SDI OUT1 ZEBRA|Zebra at SDI OUT1. MON ZEBRA follows ZBR on the SmartUI screen SET03, or MON OUT ZEBRA below.|ON, MON ZEBRA, OFF|OFF
SDI EDH|Adds an error check to SD SDI.|oo|ON
HD SDI REMOTE|Lets REC on the camera also start a recorder at SDI OUT1.|oo|OFF
@145
SDI OUT2/IN SEL|Uses the connector SDI OUT2/IN as an output or as an input.|SDI OUT2, SDI IN|SDI OUT2|Only with CAM at REC SIGNAL.
HDMI OUT SIGNAL|What HDMI gives: the monitor output, the viewfinder picture (in 1080i), or the signal at SDI OUT2/IN.|MON, VF, SDI IN|MON|No sound with VF and SDI IN.
GL IN/VIDEO OUT SEL|Uses the connector GL IN/VIDEO OUT for the reference signal or as a video output.|GENLOCK IN, VIDEO OUT|VIDEO OUT
## GENLOCK SETTING|Timing with GENLOCK IN.
GL PHASE|Which output runs in step with the reference signal: HD SDI, or the smaller SD picture.|HD SDI, COMPOSITE|HD SDI
H PHASE|The horizontal timing.|−512…512|0
## DOWNCON SETTING|Extra sharpening for the smaller SD picture.
DETAIL|Extra sharpening for the smaller SD picture.|oo|ON
H.DTL LEVEL|Strength of that sharpening from left to right.|0…31|8
V.DTL LEVEL|Strength of that sharpening from top to bottom.|0…31|4
DTL CORING|Keeps noise out of that sharpening.|0…15|1
H.DTL FREQ|How fine the detail is that gets sharpened.|2.5MHz, 3MHz, 3.5MHz, 4MHz, 4.5MHz|3.5MHz
## .
MON OUT ZEBRA|Zebra at HDMI, SDI OUT2/IN and GL IN/VIDEO OUT.|oo|OFF
TC IN/OUT SEL|Uses the TC IN/OUT connector as an output or as an input.|TC OUT, TC IN|TC OUT
TC OUT|At TC IN/OUT: always the generator, or during playback the time code of the clip.|TCG, TCG/TCR|TCG
TC OUTPUT REF|Gives the time code without delay, for a second camera that records along (RECORDING), or timed to the outgoing picture (MON OUT).|RECORDING, MON OUT|MON OUT
@146
# NETWORK SETUP|USB, network, sending clips and streaming.
USB MODE SELECT|What USB is for: a storage device at the camera, or the camera as a card reader on a computer.|STORAGE, DEVICE|STORAGE
USB MODE|Starts the chosen USB mode.|oo|OFF
NETWORK SEL|The way to the network: wireless, a 4G/LTE modem, or the LAN connector.|WLAN, 4G/LTE, LAN, OFF|OFF
## NETWORK FUNC|What a computer or tablet on the network may do.
HTTP SERVER|Shows clips in a web browser, with or without control of recording and time code.|BROWSE, BROWSE (+CTRL), DISABLE|DISABLE
PLAYLIST|The playlist edit mode.|oo|OFF
IP REMOTE|Allows remote control over the network.|ed|DISABLE
USER ACCOUNT|The name of the user account.
ACCOUNT LIST|Shows the accounts. Here you add and delete them, or change a password.
## FTP CLIENT SERVICE|Sending clips to a server.
SETTING DATA|Takes the settings from the camera, or straight from the SD card.|INTERNAL, SD CARD|INTERNAL|With SD CARD, put the card in before you switch the camera on.
SERVER URL|The name or address of the server.
LOGIN USER|The user name for the server.
LOGIN PASSWORD|The password for the server.
SSH|Sends files through SSH.|ed|DISABLE
SSH PORT|The port for SSH, the same as on the server.||22
LOAD (SD CARD)|Reads these settings from the SD card.
SAVE (SD CARD)|Writes these settings to the SD card.
REC DURING UPLOAD|Lets you record while clips are being sent.|ed|DISABLE
AUTO UPLOAD|Puts every new clip on the upload list by itself: only the proxy, or the full clip with its proxy.|REC CLIP(PROXY), REC CLIP, DISABLE|DISABLE
UPLOAD LIST|Shows the clips that are waiting to be sent.
SAVE LOG (SD CARD)|Writes the last 1000 lines of the upload list to the SD card.
## STREAMING SETTING|Live video over the network.
START TRIGGER|Who starts the stream: the camera, or a receiver on the network.|CAMERA, RECEIVER|RECEIVER
@147
SETTING DATA|Takes the settings from the camera, or straight from the SD card.|INTERNAL, SD CARD|INTERNAL|With SD CARD, put the card in before you switch the camera on.
SERVER ADDR.|The address of the device that receives the stream.|||Used when the camera starts the stream (START TRIGGER at CAMERA).
RTSP PORT|The RTSP port of the receiver.||554|Used when the camera starts the stream (START TRIGGER at CAMERA).
LOAD (SD CARD)|Reads the settings for the stream from the SD card.
SAVE (SD CARD)|Writes the settings for the stream to the SD card.
START|Starts or stops the stream from the camera.|oo||Used when the camera starts the stream (START TRIGGER at CAMERA).
## LAN PROPERTY|The LAN connector.
MAC ADDRESS|Shows the hardware address of the LAN connector.
DHCP|Gets an address by itself.|ed|ENABLE|Cannot be on together with DHCP SERVER.
IP ADDRESS|The address of the camera, when DHCP is off.||192.168.0.1
SUBNET MASK|The subnet mask, when DHCP is off.||255.255.255.0
DEFAULT GATEWAY|The gateway, when DHCP is off.||192.168.0.254
PRIMARY DNS|The first DNS server, when DHCP is off.||0.0.0.0
SECONDARY DNS|The second DNS server, when DHCP is off.||0.0.0.0
DHCP SERVER|Lets the camera hand out addresses to other devices on the wired network.|ed|DISABLE|Cannot be on together with DHCP.
## WIRELESS PROPERTY|The wireless module.
MAC ADDRESS|Shows the hardware address of the wireless LAN.
TYPE|Connects straight to a phone, tablet or computer (DIRECT), or through an access point (INFRA).|DIRECT, INFRA|DIRECT
SSID INPUT MODE|Choose the access point from a list, or type its name.|SELECT, MANUAL|SELECT|Only with INFRA at TYPE.
SSID|The name of the network.||AJ-PX380
BAND|The radio band.|2.4GHz, 5GHz|2.4GHz
CHANNEL (2.4GHz)|The channel for DIRECT at 2.4GHz.|AUTO, CH1, CH6, CH11|AUTO
CHANNEL (5GHz)|The channel for DIRECT at 5GHz.|AUTO, CH36, CH40, CH44, CH48|AUTO
ENCRYPTION|The type of encryption.|WPA-TKIP, WPA-AES, WPA2-TKIP, WPA2-AES, NONE|WPA2-AES
ENCRYPT KEY|The key: 8 to 63 characters, or 64 hexadecimal digits.|||The factory key is printed in the manual, so set your own.
@148
DHCP|Gets an address by itself, with INFRA at TYPE.|ed|ENABLE
IP ADDRESS|The address of the camera, when DHCP is off.||192.168.0.1
SUBNET MASK|The subnet mask, when DHCP is off.||255.255.255.0
DEFAULT GATEWAY|The gateway, when DHCP is off.||192.168.0.254
PRIMARY DNS|The first DNS server, when DHCP is off.||0.0.0.0
SECONDARY DNS|The second DNS server, when DHCP is off.||0.0.0.0
DHCP SERVER|Lets the camera hand out addresses to other devices, with DIRECT at TYPE.|ed|ENABLE
## 4G/LTE PROPERTY|A 4G/LTE modem.
APN|The access point name from your provider.
USER ID|The user name from your provider.
PASSWORD|The password from your provider.
DIAL NO.|The number to dial, from your provider.
## NETWORK TOOLS|Checks for the connection.
LOG DISPLAY|Shows the log of the connection.
STATUS DISPLAY|Shows the state of the network.
INITIALIZE|Puts the network settings back to the factory settings.
PING|Tests the connection to an address.
# DISPLAY SETUP|What the viewfinder shows. Not available while the thumbnail screen is open.
ZEBRA1 DETECT|The level where zebra 1 starts.|0%…109%|70%
ZEBRA2 DETECT|The level where zebra 2 starts.|0%…109%|85%
ZEBRA2|Zebra 2 on, off, or as a spot: zebra 1 then only marks the band between both levels.|ON, SPOT, OFF|SPOT
CENTER MARK|The mark in the centre: 1 large cross, 2 large with an open centre, 3 small cross, 4 small with an open centre.|1, 2, 3, 4, OFF|1
SAFETY MARK|The shape of the safety zone: 1 a box, 2 only the corners.|1, 2, OFF|2
SAFETY AREA|The size of the safety zone.|80%…100%|90%
FRAME MARK|Shows a frame for another picture shape.|oo|OFF
FRAME SIG|The shape of that frame.|4:3, 13:9, 14:9, 1.85:1, 2.35:1|4:3
FRAME LVL|How bright the picture stays outside the frame. 0 is black, 15 is as bright as inside.|0…15|15
@149
LEVEL GAUGE|Shows how level the camera stands.|oo|OFF
FOCUS BAR|Shows or hides a bar that grows as the picture gets sharper.|oo|OFF
ZOOM/FOCUS|Zoom as a number from 0 to 999 and focus from 0 to 99, or in millimetres with metres or feet.|NUMBER, mm/feet, mm/m, OFF|NUMBER|Only with a serial lens.
LEVEL METER|Shows or hides the audio meter.|oo|ON
DATE/TIME|Shows the time, the date, or both.|TIME, DATE, TIME&DATE, OFF|OFF
REC COUNTER|Counts on until you press RESET (TOTAL), or starts at 0 for each recording (CLIP).|TOTAL, CLIP|TOTAL
P2CARD REMAIN|Shows or hides the space left on the P2 card.|oo|ON
BATTERY|Shows or hides the charge of the battery.|oo|ON
REC DURING UPLOAD|Shows or hides the state of recording during upload.|oo|ON
STREAMING|Shows or hides the state of the stream.|oo|ON
OTHER DISPLAY|How much other information is shown: some (PARTIAL), all, or your own choice in DISPLAY SETTING (USER).|PARTIAL, ALL, USER|PARTIAL
## DISPLAY SETTING|The information that is shown with USER at OTHER DISPLAY.
IRIS|Shows or hides the aperture and the state of the automatic aperture.|oo|ON
GAIN|Shows or hides the gain.|oo|ON
SHUTTER|Shows or hides the shutter speed.|oo|ON
WHITE BALANCE|Shows or hides the position of the WHITE BAL switch.|oo|ON
ND|Shows or hides the ND filter.|oo|ON
EXTENDER|Shows or hides the lens extender.|oo|ON
Y GET|Shows or hides the brightness that Y GET measures.|oo|ON
D.ZOOM|Shows or hides the digital zoom.|oo|ON
SCENE FILE|Shows or hides the name of the scene file.|oo|ON
CAC|Shows or hides the correction of colour fringes.|oo|ON
@150
DRS|Shows or hides that DRS works.|oo|ON
FBC|Shows or hides that flash band compensation works.|oo|ON
SHOOTING MODE|Shows or hides H.SENS.|oo|ON
PB MODE|Shows or hides the state of playback.|oo|ON
SYSTEM MODE|Shows or hides the system mode.|oo|OFF
REC FORMAT|The codec and frame rate of the recording.|ON, OFF|ON
FRAME RATE|Shows or hides the frame rate.|oo|ON
ASPECT|Shows or hides that a letterbox picture is recorded.|oo|ON
REC MEDIA|Shows or hides which kind of card is used.|oo|ON
ONE CLIP REC|Shows or hides the state of one-clip recording.|oo|ON
REC MODE|Shows or hides that the camera records on two cards at once.|oo|ON
PROXY|Shows or hides the proxy information.|oo|ON
GPS|Shows or hides the position from another device.|oo|ON
## .
EVF DETAIL|Sharper outlines in the viewfinder, as a help for focusing.|oo|OFF
EVF PEAK LEVEL|How strong the outlines in the viewfinder are.|−7…7|0
EVF PEAK FREQ|How fine the outlines in the viewfinder are.|HIGH, LOW|LOW
EVF TYPE|The viewfinder that is connected: colour or black and white.|COLOR, B/W|COLOR
EVF COLOR|The viewfinder picture in colour or in black and white.|oo|ON
EVF RC MENU DISP|Shows the menu in the viewfinder while a remote control is used.|oo|ON
@151
# BATTERY SETUP|The type of battery and its warnings.
BATTERY SELECT|The type of battery on the camera. TYPE A, B and C are for other batteries. BATT STAT and ENDURA STAT use the percentage that the battery sends.|HYTRON140, DIONIC HC, ENDURA10, PAG L96e, TYPE A, TYPE B, TYPE C, BATT STAT, ENDURA STAT|DIONIC HC
EXT DC IN SELECT|What is connected to DC IN.|DC PWR SUPPLY, HYTRON140, DIONIC HC, ENDURA10, PAG L96e, TYPE A, TYPE B, TYPE C|DC PWR SUPPLY
BATT NEAR END CANCEL|Lets you stop the sound and warning of an almost empty battery with the DISP/MODE CHK switch.|oo|ON
BATT REMAIN FULL|The percentage at which the battery bar of the SmartUI is full.|70%, 100%|70%
## BATTERY SETTING|The voltages that count as full, almost empty and empty.
BATTERY MODE|Automatic, or your own values below.|AUTO, MANUAL|AUTO
HYTRON140 NEAR END|The voltage that counts as almost empty for HYTRON140.|12.0V…15.0V|13.1V|Only with MANUAL at BATTERY MODE.
DIONIC HC NEAR END|The voltage that counts as almost empty for DIONIC HC.|12.0V…15.0V|13.4V|Only with MANUAL at BATTERY MODE.
ENDURA10 NEAR END|The voltage that counts as almost empty for ENDURA10.|12.0V…15.0V|13.4V|Only with MANUAL at BATTERY MODE.
PAG L96e NEAR END|The voltage that counts as almost empty for PAG L96e.|12.0V…15.0V|12.7V|Only with MANUAL at BATTERY MODE.
TYPE A FULL|The voltage that counts as full for a TYPE A battery.|13.0V…17.0V|15.6V
TYPE A NEAR END|The voltage that counts as almost empty for a TYPE A battery.|11.0V…15.0V|13.2V
@152
TYPE A END|The voltage that counts as empty for a TYPE A battery.|11.0V…15.0V|12.5V
TYPE B FULL|The voltage that counts as full for a TYPE B battery.|13.0V…17.0V|15.9V
TYPE B NEAR END|The voltage that counts as almost empty for a TYPE B battery.|11.0V…15.0V|12.9V
TYPE B END|The voltage that counts as empty for a TYPE B battery.|11.0V…15.0V|12.5V
TYPE C FULL|The voltage that counts as full for a TYPE C battery.|13.0V…17.0V|15.9V
TYPE C NEAR END|The voltage that counts as almost empty for a TYPE C battery.|11.0V…15.0V|13.2V
TYPE C END|The voltage that counts as empty for a TYPE C battery.|11.0V…15.0V|12.5V
BATT STAT NEAR END|The percentage that counts as almost empty for a battery that sends its charge.|4%, 5%, 6%, 7%, 8%, 9%, 10%, 12%, 14%, 16%, 18%, 20%|5%|Without a percentage from the battery, the camera uses the voltage of TYPE A.
BATT STAT END|The percentage that counts as empty for a battery that sends its charge.|1%…10%|1%|Without a percentage from the battery, the camera uses the voltage of TYPE A.
ENDURA STAT NEAR END|The percentage that counts as almost empty for an IDX ENDURA battery that sends its charge.|4%, 5%, 6%, 7%, 8%, 9%, 10%, 12%, 14%, 16%, 18%, 20%|5%|Without a percentage from the battery, the camera uses the voltage of TYPE A.
ENDURA STAT END|The percentage that counts as empty for an IDX ENDURA battery that sends its charge.|1%…10%|1%|Without a percentage from the battery, the camera uses the voltage of TYPE A.
# CARD FUNCTIONS|Files on the SD card.
SCENE FILE|Loads scene files from the SD card, or saves them to it.|LOAD, SAVE
USER FILE|Loads user files from the SD card, or saves them to it.|LOAD, SAVE
CAC FILE|Loads a file for colour fringes from the SD card into the camera, or deletes one from the card.|LOAD, DELETE
@153
SD CARD PROPERTY|Shows the state of the SD card, such as its format and the free space.
FORMAT SD CARD|Erases the SD card.|||Everything on the card is lost.
# OTHER FUNCTIONS|User files, lamps, clock and position data.
USER FILE|Loads or saves all settings that are not in a scene file, or puts them back to the factory settings.|LOAD, SAVE, INITIALIZE
ACCESS LED|The lamps at the P2 cards.|oo|ON
REC TALLY|How the camera shows that it records: red lamps, a green lamp, or the word REC in the viewfinder.|RED, GREEN, CHAR|RED|With GREEN and CHAR the front, back and rear tally lamps stay dark.
CLOCK SETTING|Sets the date and time.
TIME ZONE|The time zone, in steps of 30 minutes from −12:00 to +13:00. +12:45 is possible too.|||If you change it later, the shown and stored times change with it.
SEEK POS SEL|Where the FF and REW buttons jump to during a pause: the start of a clip, or also a text memo.|CLIP, CLIP&TEXT MEMO|CLIP
INCOM|Uses the intercom of the base station, with a headset at PHONES and one of the AUDIO IN connectors.|oo|ON|Only with BS DIRECT MODE at ON.
## INCOM LEVEL|The levels of the intercom.
PHONE|The level in the headphones.|−6dB, −3dB, 0dB, 3dB, 6dB|0dB|Only with INCOM at ON.
MIC|The level of the microphone.|−6dB, −3dB, 0dB, 3dB, 6dB|0dB|Only with INCOM at ON.
## .
MENU INITIALIZE|Puts the whole menu, all scene files and the user files back to the factory settings.
GPS|Stores the place with each clip, from another device on the network.|EXTERNAL, OFF|OFF
P.OFF GPS DATA|After switching on, uses the last known place until there is a new one, or no place.|HOLD, CLEAR|CLEAR
# MAINTENANCE|New software and corrections for the lens.
UPDATE|Installs new camera software from the SD card.|||Only with an update file on the card.
@154
## LENS ADJ.|Setting up the lens.
F2.8 ADJ.|Sets the aperture to F2.8, so that you can adjust the lens to it.|oo|OFF
F16 ADJ.|Sets the aperture to F16, so that you can adjust the lens to it.|oo|OFF
## WHITE SHADING|Evens out white over the picture, for three lenses.
SHADING SELECT|The set of corrections in use, one for each of three lenses.|L1:LENS1, L2:LENS2, L3:LENS3, OFF|OFF
NAME EDIT|The name of that set, up to six characters.
EXECUTE|Measures and stores the correction for the chosen set.|||Not with OFF at SHADING SELECT.
## CAC ADJ.|Correction of colour fringes.
CAC CONTROL|This correction on or off.|oo|ON
LIST/DELETE|Shows the 32 places for correction files, and deletes one.|No1, No2, No3, No4, No5, No6, No7, No8, No9, No10, No11, No12, No13, No14, No15, No16, No17, No18, No19, No20, No21, No22, No23, No24, No25, No26, No27, No28, No29, No30, No31, No32|No1
# DIAGNOSTIC|Version and hours of use.
VERSION|Shows the version, model name, serial number, network ID and unique ID.
OPERATION|Shows how long the camera has been on in total.
# USER MENU SEL|Chooses what the USER MENU shows. That is the short menu that opens with one press on MENU. Tick lines or whole pages, up to 64.
@155
# OPTION MENU|A separate menu. Hold LIGHT and press MENU to open it.
AREA SETTING|The region where you use the camera. NTSC (J) is Japan.|NTSC, NTSC (J), PAL
## AWB PRE CONTROL|Fine changes of the 3200K preset of the white balance.
R Gain|The red output of the 3200K preset.|−400…400|0
B Gain|The blue output of the 3200K preset.|−400…400|0
G AXIS|The green axis of the 3200K preset. It changes red and blue together.|−400…400|0
## .
ENG SECURITY|Keeps every menu closed except the USER MENU.|oo||Ask your dealer to undo it.
`;
/* ---- turn the text into menus: [{n,what,p,scr:[{n,what,p,items:[{n,what,opts,def,warn,p}|{h,what}]}]}] ; {h} opens a deeper level, {h:''} closes it. A › in {h} stands for one more level ---- */
const M=[];let p=127,m,s;
for(const raw of TXT.split('\n')){const l=raw.trim();if(!l)continue;
 if(l[0]=='@'){p=+l.slice(1);continue}
 if(l.startsWith('# ')){const [n,w]=l.slice(2).split('|');M.push(m={n,what:w,p,scr:[]});s=null;continue}
 if(l.startsWith('## ')){const [n,w]=l.slice(3).split('|');m.scr.push(s={n:n=='.'?'':n,what:w||'',p,items:[]});continue}
 if(l.startsWith('- ')){const [n,w]=l.slice(2).split('|');s.items.push({h:n=='.'?'':n,what:w||'',p});continue}
 if(!s)m.scr.push(s={n:'',what:'',p,items:[]});
 let [n,what,o='',d,warn]=l.split('|');o=o=='oo'?'ON, OFF':o=='ed'?'ENABLE, DISABLE':o;
 s.items.push({n,what,opts:o,def:d||'',warn:(warn||'').trim(),p})}
window.PX38_MENUS=M;
})();

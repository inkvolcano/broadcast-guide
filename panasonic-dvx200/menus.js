/* Panasonic AG-DVX200 menu. Names, options and factory settings follow the operating instructions SQT1051-4 (manual p. 139-193, details from p. 24-138); explanations are in our own words.
   @page = manual page of the lines below it.  One line per setting:  NAME | what it does | options | factory setting | note.
   # = menu, ## = group inside it ("## ." = back to lines in the menu itself), - = a level deeper, "- ." = back up.
   "oo" = ON, OFF.  A name that starts with < shows only in Recording Mode, > only in Playback Mode (the small pictures next to each name in the manual); no sign = both, or as its menu. */
(()=>{
const lp=(a,f)=>a.map(f).join('\n');
const UF='INHIBIT, FOCUS MACRO, BACKLIGHT, SPOTLIGHT, BLACK FADE, WHITE FADE, ATW, ATW LOCK, FOCUS ASSIST 1, FOCUS ASSIST 2, REC CHECK, LAST SCN DEL, DRS, FRZ FRAME, SUPER GAIN, AREA, FOCUS TRANS, CAPTURE, EVF/LCD DETAIL, IR REC, LEVEL GAUGE, BACKGROUND, FLASH BAND, PRE-REC, WFM, FAST ZOOM, EVF ON/OFF, A.IRIS LEVEL, ZEBRA, O.I.S., SCENE FILE, AUTO REC, AF AREA, VFR, D.ZOOM, i.ZOOM, USB MODE, LOG VIEW ASSIST, LCD/EVF OUTPUT, HISTOGRAM, PUSH AUTO, SLOT SEL, AWB, MENU';
const CC=[['R','red'],['R-Mg','the step between red and magenta'],['Mg','magenta'],['Mg-Mg-B','the step between magenta and blue, nearer to magenta'],['Mg-B-B','the step between magenta and blue, nearer to blue'],['B','blue'],['B-B-Cy','the step between blue and cyan, nearer to blue'],['B-Cy-Cy','the step between blue and cyan, nearer to cyan'],['Cy','cyan'],['Cy-G','the step between cyan and green'],['G','green'],['G-G-Yl','the step between green and yellow, nearer to green'],['G-Yl-Yl','the step between green and yellow, nearer to yellow'],['Yl','yellow'],['Yl-Yl-R','the step between yellow and red, nearer to yellow'],['Yl-R-R','the step between yellow and red, nearer to red']];
const dB=Array.from({length:31},(_,i)=>(i<6?'−'+(6-i):i-6)+' dB').join(', ');
const gain=(n,s,d)=>`${n} GAIN|The gain that you get when the GAIN switch is at ${s}. AUTO lets the camera choose.|AUTO, ${dB}|${d} dB|The values below 0 dB can be chosen only while EXTENDED SENSITIVITY in the SYSTEM MODE menu is ON. With GAIN/ISO DISPLAY CHG at ISO, the values are ISO500 to ISO8000.`;
const adj=(w)=>`COLOR|Colour strength of the ${w}.|−16…16|0
BRIGHTNESS|Brightness of the ${w}.|−16…16|0
CONTRAST|Contrast of the ${w}.|−16…16|0`;
const B8='OUTPUT BITS must be 4:2:2(8bit).';
const wb=(b,w)=>`- ${b}|For the ${w} position of the WHITE BAL switch.
R GAIN|Strength of red at ${w}.|−30…30|0
B GAIN|Strength of blue at ${w}.|−30…30|0`,off='\nGAIN OFFSET|Keeps R GAIN and B GAIN when you do an automatic white or black balance, or sets them back.|oo|OFF';
window.UX_TXT=String.raw`
@139
# <SCENE FILE|The look of the picture, saved under six scene numbers.
CUSTOMIZE SCENE|Chooses the scene number. Each one keeps its own picture settings. From the factory, 1 is for normal shooting, 2 for fluorescent light indoors, 3 for more variation in sharpness, colour and contrast, 4 keeps more steps in dark parts, 5 gives a cinema look with strong contrast and 6 a cinema look with a wide range.|SCENE1, SCENE2, SCENE3, SCENE4, SCENE5, SCENE6|SCENE1|You can also touch SCN1 to SCN6 on the recording screen. The practice menu shows the factory settings of SCENE1 for every scene number.
@140
SCENE FILE|Saves the scene settings to the SD card, in up to 8 files, or loads them from the card.|LOAD, SAVE
VFR MODE|Variable frame rate: record faster or slower motion.|oo|OFF|${B8} Only with some FHD formats of 50 Mbps. No sound, unless the frame rate is the same as that of the format.
FRAME RATE|The frame rate for VFR MODE. More frames than the format gives slow motion, fewer gives fast motion.|2fps, 12fps, 15fps, 18fps, 20fps, 22fps, 24fps, 26fps, 28fps, 30fps, 32fps, 34fps, 36fps, 40fps, 45fps, 48fps, 55fps, 58fps, 60fps, 62fps, 65fps, 72fps, 75fps, 84fps, 90fps, 96fps, 120fps|60fps|These are the rates for 59.94Hz, from page 92. Set VFR MODE to ON first. At 100 and 120 fps the angle of view changes.
@141
SYNCHRO SCAN|Fine setting of the shutter speed, to reduce flicker and bands from screens and lamps.|1/60.0…1/249.7|1/60.0|The range shown is for 59.94p and 59.94i in UHD. Each size and frame rate keeps its own setting. The steps are not stated in the manual.
MASTER DETAIL|How strongly the outlines in the picture are sharpened.|−31…31|0
@142
DETAIL CORING|How much noise is removed from the sharpening.|0…60|1
SKIN TONE DTL|Makes skin look softer. It works best when you film a person from the waist up.|oo|OFF|Other things with a skin-like colour become softer too. With little light or a distant person the face can lose detail.
V DETAIL LEVEL|How strongly outlines are sharpened in the vertical direction.|−7…7|0
@143
KNEE APE LEVEL|How strongly outlines are sharpened in very bright parts.|0, 1, 2, 3, 4, 5|2
## RB GAIN CONTROL SETTING|Shifts red and blue for each position of the WHITE BAL switch. It does nothing during ATW.
${wb('AWB PRE','PRST')}
${wb('AWB A','A')+off}
${wb('AWB B','B')+off}
## .
@144
CHROMA LEVEL|Colour strength of the whole picture.|−70…30|0
CHROMA PHASE|Shifts all colours together.|−31…31|0
MATRIX|How colours are drawn. NORM1 is for outdoors or halogen light, NORM2 is brighter than NORM1, FLUO is for fluorescent light and CINE-LIKE is for a cinema look.|NORM1, NORM2, FLUO, CINE-LIKE|NORM1
@145
## COLOR CORRECTION SETTING|Changes the strength and hue of 16 separate colours.
${lp(CC,([n,w])=>`- ${n}|Settings for ${w}.
SAT|Colour strength of ${w}.|−63…63|
PHASE|Hue of ${w}. Plus turns the colour clockwise in the colour circle of the manual, minus turns it the other way.|−63…63|`)}
## .
@146
MASTER PED|The black level of the picture.|−150…150|0
GAMMA MODE|The tone curve of the picture. HD is the normal curve, SD lifts the dark parts more, FILMLIKE1 to 3 keep more and more of the bright parts, CINE-LIKE V gives a cinema look with sharper contrast and CINE-LIKE D a cinema look.|HD, SD, FILMLIKE1, FILMLIKE2, FILMLIKE3, CINE-LIKE V, CINE-LIKE D|HD|With a CINE-LIKE curve, the manual advises about half the normal iris level.
@147
BLACK GAMMA|The tone curve in the dark parts. Minus presses them together, plus opens them up.|−8…8|0
BLACK GAMMA RANGE|Up to which brightness BLACK GAMMA works: about 20%, 30% or 40%.|1, 2, 3|1
KNEE MODE|Holds back very bright parts so that they keep detail. MANUAL uses KNEE MASTER POINT and KNEE MASTER SLOPE.|AUTO, MANUAL, OFF|AUTO
KNEE MASTER POINT|The level from which bright parts are held back.|80.0…107.0(0.5 step)|93.0|Works while KNEE MODE is MANUAL.
@148
KNEE MASTER SLOPE|How strongly bright parts are held back.|0…99|85|Works while KNEE MODE is MANUAL.
DRS|Dynamic Range Stretcher: keeps detail in very bright parts that would otherwise turn white.|oo|OFF
DRS EFFECT|How strong DRS works. A higher number holds back bright parts more, and gives more noise in the dark parts.|1, 2, 3|1
AUTO IRIS LEVEL|Switches the brightness shift of the automatic iris on or off.|oo|ON
AUTO IRIS LEVEL EFFECT|Makes the automatic iris aim brighter or darker.|−50…50|0|Works while AUTO IRIS LEVEL is ON.
@149
V-Log L MODE|Records a flat picture with a wide range of 12 stops, meant for colour grading afterwards.|oo|OFF|Many lines of this menu and HIGH SENS. MODE cannot be used while it is ON.
FLASH BAND COMPENSATION|Reduces the bright band that appears when another camera fires its flash.|oo|OFF
@150
# <SYSTEM MODE|What kind of video the camera records or sends out.
SYSTEM FREQ|The system frequency: 59.94 Hz for NTSC countries, 50.00 Hz for PAL countries.|59.94Hz, 50.00Hz|59.94Hz|The camera restarts after a change. From the factory it follows the model: 59.94Hz on the PJ, PB and PX, 50.00Hz on the EJ, EN and ED.
OUTPUT BITS|8 bit lets the camera record on its cards. 10 bit sends a better picture to an external recorder through HDMI or SDI, and the camera itself cannot record.|4:2:2(10bit), 4:2:2(8bit)|4:2:2(8bit)|Not during Freeze Frame or in Variable Frame Rate Mode. Many recording lines are blocked with 10 bit.
REC MODE|The kind of file. MOV and MP4 suit editing, AVCHD suits playback on an HD monitor.|MOV, MP4, AVCHD|MP4|${B8}
@151
REC FORMAT|Picture size, frame rate and bit rate. ALL-I formats compress every frame on its own: larger files, but less loss when you edit. FastScan formats bend fast movement less, with a narrower angle of view.|4K 2160/24.00p 100M, 4K 2160/24.00p FastScan, UHD 2160/59.94p 150M, UHD 2160/29.97p 100M, UHD 2160/29.97p FastScan, UHD 2160/23.98p 100M, UHD 2160/23.98p FastScan, FHD 1080/59.94p ALL-I, FHD 1080/59.94p 100M, FHD 1080/59.94p 50M, FHD 1080/29.97p ALL-I, FHD 1080/23.98p ALL-I, FHD 1080/29.97p 50M, FHD 1080/23.98p 50M, FHD 1080/59.94i 50M|UHD 2160/59.94p 150M|This is the list for 59.94Hz with MOV or MP4. In 50.00Hz: 4K 24.00p, UHD 50.00p and 25.00p, FHD 50.00p, 25.00p and 50.00i. In AVCHD: PS, PH, HA, HE, PM and SA formats, from 25 down to 5 Mbps. The camera shows FastScan and ALL-I as small pictures.
@157
OUTPUT FORMAT|Size and frame rate of the picture that goes to an external recorder in 10 bit.|4K 2160/24.00p, 4K 2160/24.00p FastScan, UHD 2160/29.97p, UHD 2160/29.97p FastScan, UHD 2160/23.98p, UHD 2160/23.98p FastScan, FHD 1080/59.94p, FHD 1080/29.97p, FHD 1080/23.98p, FHD 1080/59.94i|UHD 2160/29.97p|OUTPUT BITS must be 4:2:2(10bit). This is the list for 59.94Hz.
@158
ASPECT CONVERT|How a standard definition recording fits its frame. SIDE CROP cuts off the sides, LETTERBOX adds black bands above and below, SQUEEZE presses the picture together so that a widescreen monitor can show it as 16:9.|SIDE CROP, LETTERBOX, SQUEEZE|SIDE CROP|Only with the REC FORMAT SA 480/59.94i or SA 576/50.00i.
EXTENDED SENSITIVITY|Allows gain below 0 dB.|oo|OFF|It sets HIGH SENS. MODE to NORMAL.
HIGH SENS. MODE|Chooses the recording mode for normal light or for a dark place. The screen shows H.SENS.|NORMAL, HIGH SENS.|NORMAL|Not in Variable Frame Rate Mode or during Freeze Frame. HIGH SENS. switches EXTENDED SENSITIVITY off.
@159
CAMERA NUMBER SET|Gives this camera a number.|0…9|0
# <USER SW|What the USER buttons do.
${lp([[1,'DRS'],[2,'ATW'],[3,'BACKLIGHT'],[4,'FOCUS MACRO'],[5,'O.I.S.'],[6,'ZEBRA'],[7,'WFM'],[8,'REC CHECK']],([i,d])=>`USER${i}|The function of USER button ${i}${i>4?', which has '+d+' printed next to it':''}.|${UF}|${d}|INHIBIT switches the button off.`)}
AWB|The function of the AWB button at the front.|${UF}|AWB|Without AWB on a button, the camera cannot do an automatic white or black balance.
${lp([[10,'FRZ FRAME'],[11,'EVF/LCD DETAIL'],[12,'ATW LOCK'],[13,'MENU']],([i,d])=>`USER${i}|The function of touch icon ${i} on the LCD monitor.|${UF}|${d}|INHIBIT switches the icon off.`)}
USER BUTTON DISPLAY|Shows or hides the USER icons on the LCD monitor.|oo|ON
@160
# <SW SETUP|How the switches, rings and helps of the camera work.
IRIS RING|The direction in which the iris ring opens the iris. A and B are the arrows in the picture in the manual: DOWN OPEN opens towards B, UP OPEN towards A.|DOWN OPEN, UP OPEN|DOWN OPEN
${gain('LOW','L',0)}
@161
${gain('MID','M',6)}
${gain('HIGH','H',12)}
@162
SUPER GAIN|The gain of the USER function SUPER GAIN.|30 dB, 36 dB|30 dB|With GAIN/ISO DISPLAY CHG at ISO, the values are ISO16000 and ISO32000.
O.I.S.|Switches the image stabiliser on or off.|oo|ON|On a tripod, switch it off.
HYBRID O.I.S.|Adds electronic stabilising to the optical one, for a hand-held camera and distant subjects.|oo|ON|It cannot be changed in the 4K and UHD sizes, in Variable Frame Rate Mode or during Freeze Frame.
CUSTOM O.I.S.|Makes the stabiliser use BLUR AMPLITUDE and BLUR FREQUENCY.|oo|OFF
BLUR AMPLITUDE|The size of the shake that the stabiliser expects. Low suits a fixed position, high suits strong shaking.|1, 2, 3, 4, 5|3
BLUR FREQUENCY|The speed of the shake that the stabiliser expects. 1 covers slow to fast shaking for a fixed position, 2 is the standard, 3 works mainly on fast shaking and suits many pans and tilts.|1, 2, 3|2
@163
ATW SET|Puts the automatic tracking white balance on one position of the WHITE BAL switch.|OFF, Ach, Bch, PRST|OFF
ATW SPEED|How fast the automatic tracking white balance follows a change of light.|FAST, NORMAL, SLOW|NORMAL
ATW TARGET R|Shifts red in the automatic tracking white balance.|−10…10|0
ATW TARGET B|Shifts blue in the automatic tracking white balance.|−10…10|0
WB PRESET|The white balance that you get at the PRST position of the WHITE BAL switch.|3200K, 5600K, VAR|3200K
WB VAR|The colour temperature for the white balance VAR.|2000K…15000K|3200K|The manual does not state the steps. The practice menu uses steps of 100K.
@164
MF ASSIST|After you focus with the ring, the camera makes the last fine adjustment.|oo|OFF
MF ASSIST MODE|Where MF ASSIST looks: at the centre, or at the subject nearest to the present focus.|CENTER AREA, MULTI AREA|CENTER AREA
FOCUS ASSIST 1|What the FOCUS ASSIST button shows: an enlarged picture, coloured edges on what is sharp, or both.|EXPAND, PEAKING, BOTH|BOTH
FOCUS ASSIST 2|What a USER button with FOCUS ASSIST 2 shows.|EXPAND, PEAKING|PEAKING|Not available while FOCUS ASSIST 1 is BOTH.
PEAKING COLOR|The colour of the sharp edges.|Red, Blue, Yellow, White|Red
@165
PEAKING LEVEL|The strength of the coloured edges.|−7…7|0
FOCUS RING DRIVE|How the focus ring works. SPEED follows how fast you turn, COARSE follows the angle with large changes, FINE follows the angle with small changes.|SPEED, COARSE, FINE|SPEED
FOCUS MACRO|Lets the camera focus from about 10 cm at the wide end of the zoom. When it is OFF, focus starts at about 1 m.|oo|OFF
A.IRIS SPEED|How fast the automatic iris reacts.|FAST, NORMAL, SLOW|NORMAL
AREA MODE|What happens when you touch a subject on the screen in Area Mode. Y GET shows its brightness.|INH, FOCUS, IRIS, Y GET, FOCUS/IRIS, FOCUS/Y GET|FOCUS/IRIS|INH means that nothing happens.
CUSTOM AF|Makes autofocus use AF SPEED and AF SENSITIVITY.|oo|OFF
AF SPEED|How fast autofocus moves. Higher is faster, and the lens is easier to hear.|−5…5|0|Works while CUSTOM AF is ON.
@166
AF SENSITIVITY|How easily autofocus moves to another subject. High follows fast movement, low stays on the subject when something passes in front.|0…10|5|Works while CUSTOM AF is ON.
AF AREA WIDTH|Sets the size of the area where autofocus looks. With SET you change the frame with the jog dial.|SET, OFF||Not with manual focus, Area Mode or Freeze Frame.
WFM|Shows the waveform monitor.|oo|OFF
WFM TYPE|The kind of waveform display.|WAVE, VECTOR, WAVE/VECTOR|WAVE
WFM POSITION|The corner where the waveform is shown.|TOP/LEFT, TOP/RIGHT, BOTTOM/LEFT, BOTTOM/RIGHT|TOP/LEFT
ZEBRA|Stripes on bright parts, or a marker that reads the brightness of the centre.|ZEBRA 1, ZEBRA 2, MARKER, OFF|OFF|ZEBRA 2 and MARKER appear only while ZEBRA DETECT 2 and MARKER in the DISP SETUP menu are switched on.
ZEBRA MODE|How long the stripes stay: until you choose something else, or about 5 seconds.|CONTINUE, MOMENT|MOMENT
@167
BARS TYPE|The colour bars of the BARS button. The manual shows a picture of the three types.|TYPE 1, TYPE 2, TYPE 3|TYPE 1|At 50.00Hz the factory setting is TYPE 2.
SUB REC BUTTON|Switches the record button on the handle on or off.|ACTIVE, INHIBIT|ACTIVE|${B8}
FAST ZOOM|Allows a faster zoom when you push the zoom lever fully.|oo|OFF|The zoom is louder then, and the recording may pick that up.
SUB ZOOM|The speed of the zoom lever on the handle. Higher is faster.|OFF, 1, 2, 3, 4, 5, 6, 7|4
DIGITAL ZOOM|How much the USER function D.ZOOM enlarges.|×2, ×5, ×10, TOGGLE|TOGGLE
@168
i.Zoom|Extends the zoom to about 20x while keeping HD quality.|oo|OFF|Only with a picture size of 1920×1080 or smaller.
ZOOM/FOCUS|Chooses who controls zoom and focus while the AG ROP app is connected: the app or the camera itself.|IP REMOTE, CAMERA|IP REMOTE
# <AUTO SW|What the camera does by itself while the AUTO/MANU switch is at AUTO.
A.IRIS|Automatic iris in Auto Mode. When it is OFF, the IRIS button chooses.|oo|ON
AGC|Automatic gain in Auto Mode. When it is OFF, the GAIN switch chooses.|oo|ON
AGC LIMIT|The highest gain that automatic gain may use.|3 dB, 6 dB, 9 dB, 12 dB, 15 dB, 18 dB, 21 dB, 24 dB|12 dB|With GAIN/ISO DISPLAY CHG at ISO: ISO1000, ISO2000, ISO4000 and ISO8000, with ISO2000 from the factory.
@169
AUTO SHUTTER|Automatic shutter in Auto Mode. When it is OFF, the SHUTTER button chooses.|oo|ON
AUTO SHUTTER LIMIT|The fastest speed that the automatic shutter may use.|1/100, 1/120, 1/250, OFF|1/250|At 50.00Hz, 1/125 takes the place of 1/120. It does nothing while SHUTTER DISPLAY CHG is deg.
AUTO SLOW SHTR|Lets the automatic shutter go slower in the dark, down to 1/30, 1/25 or 1/24, depending on the frame rate.|oo|OFF|Movement can look jerky at a slow shutter. It cannot be changed during Freeze Frame.
ATW|Automatic tracking white balance in Auto Mode. When it is OFF, the WHITE BAL switch chooses.|oo|ON
AF|Autofocus in Auto Mode. When it is OFF, the FOCUS switch chooses.|oo|ON
@170
# <RECORD SETUP|Cards, special recording and time code.
MEDIA SELECT|The card on which video is recorded, and the card for still pictures. You choose the two separately.|SD CARD 1, SD CARD 2||${B8} The practice menu shows one choice.
2 SLOTS FUNC.|How the two cards work together. RELAY REC goes on when a card is full, SIMULTANEOUS records on both, BACKGROUND keeps recording on the other card and DUAL CODEC records a second, lighter version.|OFF, RELAY REC, SIMULTANEOUS, BACKGROUND, DUAL CODEC|OFF|Needs a card in both slots. SIMULTANEOUS and DUAL CODEC need two cards of the same type. BACKGROUND does not work with 4K, UHD or more than 50 Mbps.
@172
DUAL CODEC REC|The lighter version that DUAL CODEC records on the other card.|FHD 50Mbps, FHD 8Mbps|FHD 8Mbps|Not every REC FORMAT allows this. Page 173 has a table.
@173
INTERVAL REC|Time lapse: records one frame each time this interval has passed.|OFF, 1 SEC., 10 SEC., 30 SEC., 1 MINUTE, 2 MINUTES|OFF|No sound. The camera changes REC FORMAT to one that allows this. It goes back to OFF after the recording.
@174
PRE-REC|Also records the last moments before you press record: about 4 seconds for MOV and MP4, about 3 seconds for AVCHD.|oo|OFF|${B8}
@175
INFRARED REC|Records in the dark with infrared.|oo|OFF
FOCUS TRANSITION|Stores up to three focus positions that the camera can move to.|SET, OFF|OFF|Needs manual focus.
FOCUS TRANSITION TIME|How long the move to a stored focus position takes.|DIRECT, FASTEST, 2-15 SEC., 20 SEC., 30 SEC., 45 SEC., 60 SEC., 90 SEC.|2-15 SEC.|The factory setting is 2 seconds.
FOCUS TRANSITION REC|Starts the focus move to this position together with the recording.|1, 2, 3, OFF|OFF
FOCUS TRANSITION WAIT|The time before the focus move starts.|0 SEC., 5 SEC., 10 SEC.|0 SEC.
TIME STAMP|Burns the date and time into the recorded picture.|oo|OFF|${B8} It stays invisible while DATE/TIME in the DISP SETUP menu is OFF, and in some recording modes.
@176
DF MODE|How the time code counts. DF follows real time, NDF counts every frame number.|DF, NDF|DF|Only in 59.94Hz. NDF is used by itself at 23.98p, 24.00p and in interval recording.
TCG|When the time code runs: always, or only while recording.|FREE RUN, REC RUN|REC RUN
TC PRESET|Sets the start value of the time code.
UB PRESET|Sets the user information: eight digits or letters from A to F.|||Only while REC MODE is AVCHD.
EXT TC LINK|Copies the time code between two cameras through the TC PRESET IN/OUT connector. The MASTER sends it, the SLAVE takes it over when you press RESET/TC SET.|MASTER, SLAVE
@177
# <AUDIO SETUP|Sound recording.
AUDIO LOW CUT CH1|Takes low rumble out of audio channel 1.|oo|OFF
AUDIO LOW CUT CH2|Takes low rumble out of audio channel 2.|oo|OFF
AUDIO ALC LINK|When the level control steps in on one channel, it does the same on the other.|oo|OFF|Set the CH1/CH2 switch to MANU and both ALC settings to ON.
AUDIO ALC CH1|Automatic level control for channel 1, which reduces noise. OFF keeps the sound natural.|oo|ON
AUDIO ALC CH2|Automatic level control for channel 2, which reduces noise. OFF keeps the sound natural.|oo|ON
@178
INPUT1 LINE LEVEL|The level of audio equipment on AUDIO INPUT1.|+4dBu, 0dBu|0dBu
INPUT2 LINE LEVEL|The level of audio equipment on AUDIO INPUT2.|+4dBu, 0dBu|0dBu
INPUT1 MIC LEVEL|The level of a microphone on AUDIO INPUT1.|−40 dB, −50 dB, −60 dB|−50 dB
INPUT2 MIC LEVEL|The level of a microphone on AUDIO INPUT2.|−40 dB, −50 dB, −60 dB|−50 dB
# OUTPUT SETUP|What the camera sends to a monitor, recorder or headphones.
OUTPUT SEL|The connector that sends the picture. SDI+AV also uses VIDEO OUT.|HDMI, SDI, SDI+AV|HDMI|SDI+AV cannot be chosen with 10 bit or a 4K size.
RESOLUTION|The size of the picture that is sent. SYSTEM follows the recording or output format, DOWN CONV. sends standard definition.|SYSTEM, 1080p, 1080i, DOWN CONV.|SYSTEM|It cannot be changed during Freeze Frame. With SDI+AV it is always DOWN CONV.
@179
<SDI REMOTE|Lets the camera start and stop an external recorder at SDI OUT.|oo|OFF|With HDMI TC OUTPUT at ON it also controls an HDMI recorder.
<REMOTE REC LINK|ON starts the camera and the recorder together with the record button. OFF controls the recorder with the USER function AUTO REC.|ON, OFF|OFF
SDI EDH|Adds error checking data (EDH) to standard definition pictures at SDI OUT.|oo|ON
SDI AUDIO GAIN CHG|The level of the sound at SDI OUT.|0 dB, −6 dB, −12 dB|0 dB|OUTPUT SEL must be SDI or SDI+AV.
@180
DOWN CONV.|How a widescreen picture fits a 4:3 monitor. SIDE CROP fills the height and cuts the sides, LETTERBOX fits the width, SQUEEZE presses the picture together.|SIDE CROP, LETTERBOX, SQUEEZE|SQUEEZE|${B8} RESOLUTION must be DOWN CONV. With 4K, UHD and SA formats it is always SQUEEZE.
HDMI UHD OUTPUT LIMIT|The frame rate at HDMI for UHD 59.94p recordings. Choose 29.97p if the monitor cannot show 59.94p.|59.94p, 29.97p|59.94p|At 50.00Hz the choices are 50.00p and 25.00p, and 50.00p is the factory setting.
@181
HDMI TC OUTPUT|Sends the time code through HDMI, for example to a converter or recorder.|oo|OFF
<VOLUME|Lets you set the headphone volume with the jog dial while recording.|oo|ON
<TEST TONE|The tone that sounds with the colour bars. LEVEL 1 is loud, LEVEL 2 is soft.|OFF, LEVEL 1, LEVEL 2|OFF
VIDEO SETUP|The setup level of 480i pictures.|0%, 7.5%A|0%|SYSTEM FREQ must be 59.94Hz. On the PJ and PB models the factory setting is 7.5%A.
LCD/EVF OUTPUT|AUTO switches from the LCD monitor to the viewfinder when your eye comes near. LCD keeps the viewfinder off, EVF keeps the LCD monitor off.|AUTO, LCD, EVF|AUTO
@182
# DISP SETUP|What the screens show.
<ZEBRA DETECT 1|The brightness from which the stripes of ZEBRA 1 appear, leaning to the left.|50%…105%|80%
<ZEBRA DETECT 2|The brightness from which the stripes of ZEBRA 2 appear, leaning to the right. With SET you choose the level, from 50% to 105%.|SET, OFF|SET|The factory level is 100%.
<MARKER|Makes the brightness marker available in ZEBRA in the SW SETUP menu.|oo|ON
@183
<GUIDE LINES|Lines to check whether the picture is level. They are not recorded. The camera shows the three patterns as pictures.|3 lines, coarse grid, fine grid, OFF|OFF|The words for the patterns are ours.
<SAFETY ZONE|A frame that shows what other screens or picture shapes will show. It is not recorded.|16:9 90%, 4:3, 14:9, 1.85:1, 17:9, 2:1, 2.35:1, 2.39:1, OFF|16:9 90%|For 4:3 recordings the choices are 4:3 90%, 4:3 and OFF.
<CENTER MARKER|Shows a mark in the centre.|oo|ON
<REC COUNTER|TOTAL counts on until you reset it. SCENE starts at zero with every recording.|TOTAL, SCENE|SCENE
<SHUTTER DISPLAY CHG|Shows the shutter as a time or as an angle.|sec, deg|sec
@184
<GAIN/ISO DISPLAY CHG|Shows the gain in dB or as an ISO value.|GAIN, ISO|GAIN|The practice menu keeps the dB values.
<ZOOM/FOCUS|How zoom and focus are shown: as numbers from 0 to 99, or as millimetres with feet or metres.|NUMBER, mm/feet, mm/m, OFF|NUMBER
VIDEO OUT OSD|Shows the icons and counters on an external monitor too.|oo|OFF|In Recording Mode it is always OFF with 10 bit or a 4K or UHD size.
DATE/TIME|Shows the date, the time or both.|OFF, TIME, DATE, DATE&TIME|OFF
DATE FORMAT|The order of year, month and day.|Y/M/D, M/D/Y, D/M/Y|M/D/Y|M/D/Y is the factory setting of the PJ and PB, D/M/Y of the EJ, EN and ED, and Y/M/D of the PX.
<LEVEL GAUGE|An electronic spirit level for horizontal and vertical tilt.|oo|OFF
@185
<HISTOGRAM|A graph that shows how much of the picture is dark or bright.|oo|OFF|Not with UHD 59.94p or 50.00p and not during Freeze Frame.
AUDIO LEVEL METER|Shows the audio level meter.|oo|ON
<LENS STATUS|Shows zoom, stabiliser, ND filter, focus, white balance, iris, gain and shutter.|oo|ON
CARD & BATTERY|Shows the time left on the card and the battery charge.|oo|ON
OTHER DISPLAY|Shows the indications that have no setting of their own.|oo|ON
LCD BACKLIGHT|Brightness of the light behind the LCD monitor.|HIGH, LOW|HIGH|It is LOW while the camera is connected to a computer.
@186
## LCD SET|Colour, brightness and contrast of the LCD monitor. The recording does not change.
${adj('LCD monitor')}
## EVF SETTING|Colour, brightness and contrast of the viewfinder. The recording does not change.
${adj('viewfinder')}
## .
EYE SENSOR|How sensitive the eye sensor of the viewfinder is.|−4…4|−4|Not while LCD/EVF OUTPUT is LCD.
<SELF SHOOT|Shows the picture as in a mirror when you turn the LCD monitor to the front.|MIRROR, NORMAL|MIRROR
EVF COLOR|Colour or black and white in the viewfinder.|oo|ON
@187
<EVF/LCD DETAIL|Sharpens the outlines on the LCD monitor and in the viewfinder, which makes focusing easier. It is not recorded.|oo|OFF
<EVF/LCD PEAK LEVEL|The strength of EVF/LCD DETAIL.|−3…3|0
<EVF/LCD PEAK FREQ.|The peaking frequency of EVF/LCD DETAIL.|HIGH, LOW|LOW
# OTHER FUNCTION|Cards, clock, power, USB and reset.
FORMAT MEDIA|Erases a card, or a USB drive that is connected, and prepares it for this camera.|SD CARD 1, SD CARD 2||Everything on the card is lost, protected scenes too.
MEDIA STATUS|Shows the used space and the recording time that is left. CHANGE MEDIA switches between the cards.
@188
<REC LAMP|Which recording lamps light during recording.|FRONT, REAR, BOTH, OFF|BOTH
CLOCK SET|Sets the date and time, for the years 2000 to 2039.
TIME ZONE|Sets the time difference from Greenwich Mean Time. The clock changes with it.
ALERT SOUND|The beep when you touch the screen or start and stop recording: off, soft or loud. The camera shows a loudspeaker for soft and loud.|OFF, Volume low, Volume high|OFF
ECONOMY (BATT)|On the battery, turns the camera off after about 5 minutes without use.|oo|OFF
ECONOMY (AC)|On the AC adaptor, turns the camera off after about 15 minutes without use.|oo|OFF
>SYSTEM FREQ|The system frequency, as in the SYSTEM MODE menu.|59.94Hz, 50.00Hz|59.94Hz
@189
USB MODE|Switches the USB connectors on or off.|oo|OFF
USB MODE SELECT|Chooses the USB connector: HOST for a drive or a wireless module, DEVICE for a computer.|HOST, DEVICE|DEVICE
INITIAL SET|Goes back to the factory settings: all menus, the scene numbers or the network menu.|ALL, SCENE, NETWORK, NO|NO|The clock, the time zone and SYSTEM FREQ stay as they are.
NUMBER RESET|Makes the file numbers start at 0001 again.
<COLOR TONE|NATURAL draws colours more naturally and makes it easier to match other models. Ver. 1.4 gives the colours of firmware older than 1.50.|NATURAL, Ver. 1.4|NATURAL|Your own colour settings in SCENE FILE look different after a change.
@190
LANGUAGE|The language of the menus.|||The manual does not list the languages.
# NETWORK SETUP|Wireless connection for the AG ROP app on an iPad.
USER ACCOUNT|The user name and password for the app.|SET, OFF|OFF|The factory account is guest with the password agguest. Set your own.
@135
## WIRELESS SETUP|How the camera and the iPad find each other.
- DIRECT|The iPad connects straight to the camera.
SSID|The network name of the camera.
BAND|The radio band.|2.4GHz, 5GHz|2.4GHz
CHANNEL (2.4GHz)|The channel in the 2.4 GHz band.|AUTO, CH1, CH6, CH11|AUTO
CHANNEL (5GHz)|The channel in the 5 GHz band.|AUTO, CH36, CH40, CH44, CH48|AUTO
Password|The password of the camera's own network.|||The factory password is printed in the manual. Set your own.
@136
- SSID(SELECT)|Searches for wireless access points and shows them in a list.
@137
- SSID(MANUAL)|You type the name of the access point yourself.
SSID|The name of the wireless access point.
SECURITY TYPE|How the network is protected.|WPA2-AES, WPA-AES, WPA2-TKIP, WPA-TKIP, NONE|WPA2-AES
Password|The password of the wireless access point.|||Not needed with NONE.
@133
## Wireless LAN setup|Addresses in the network.
IP Address|The address of the camera.||192.168.0.1
Subnet Mask|The subnet mask.||255.255.255.0
@134
Gateway|The gateway.||192.168.0.254|Not used with DIRECT.
DHCP|OFF uses the addresses that you typed, CLIENT gets one from the network, SERVER hands one out to the iPad with DIRECT.|OFF, CLIENT, SERVER|OFF
MAC Address|Shows the hardware address. It cannot be changed.
## .
@190
CONNECTION HISTORY|Connects again with settings that you used before.
NETWORK INITIAL SETTING|Sets the NETWORK SETUP menu back to the factory settings.
@191
NETWORK SETUP PASSWORD|Protects the NETWORK SETUP menu with a password of six characters.|Setup, Delete|Delete|If you forget it, use OTHER FUNCTION, INITIAL SET, NETWORK.
# MAINTENANCE|Firmware and hours of use.
VERSION|Shows the firmware version.
UPDATE|Updates the firmware.
HOUR METER|Shows how long the camera has been on, and how often the zoom lever and the zoom motor were used.
@192
# >VIDEO SETUP|Playing, protecting and deleting scenes.
REPEAT PLAY|Starts again with the first scene after the last one.|oo|OFF
RESUME PLAY|Goes on where you stopped a scene.|oo|ON
SCENE PROTECT|Protects scenes against deleting. Formatting still erases them.
DELETE|Deletes scenes.|ALL SCENES, MULTI, SINGLE||Deleted scenes cannot be brought back.
# >PICT. SETUP|Protecting and deleting still pictures.
SCENE PROTECT|Protects still pictures against deleting. Formatting still erases them.
DELETE|Deletes still pictures.|ALL SCENES, MULTI, SINGLE||Deleted pictures cannot be brought back.
@193
# >COPY|Copying between the cards or to a USB drive.
COPY ONCE|Copies everything that was not copied before to the connected USB drive.
SELECT COPY|Copies the scenes or pictures that you pick, between the two cards or to a USB drive.|Card 1 to card 2, Card 2 to card 1, Card 1 to external media, Card 2 to external media||The camera shows these choices as pictures.
`;
/* ---- reader ---- */
const M=[];let p=0,m,s;
for(const raw of window.UX_TXT.split('\n')){const l=raw.trim();if(!l)continue;
 if(/^@\d+$/.test(l)){p=+l.slice(1);continue}
 const md=x=>x[0]=='<'?['R',x.slice(1)]:x[0]=='>'?['P',x.slice(1)]:['',x];
 if(l.startsWith('# ')){const [n,w]=l.slice(2).split('|'),[r,nn]=md(n);M.push(m={n:nn,mode:r,what:w,p,scr:[{n:'',items:[]}]});s=m.scr[0];continue}
 if(l.startsWith('## ')){const [n,w]=l.slice(3).split('|');m.scr.push(s={n:n=='.'?'':n,what:w||'',p,items:[]});continue}
 if(l.startsWith('- ')){const [n,w]=l.slice(2).split('|');s.items.push({h:n=='.'?'':n,what:w||'',p});continue}
 let [n,what,o='',d,warn]=l.split('|');const [r,nn]=md(n);o=o=='oo'?'ON, OFF':o;
 s.items.push({n:nn,mode:r||m.mode,what,opts:o,def:d||'',warn:(warn||'').trim(),p})}
window.UX_MENUS=M;
})();

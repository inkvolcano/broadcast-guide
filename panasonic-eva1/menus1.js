/* Panasonic AU-EVA1 menu, part 1. Source: operating instructions DVQP1561TA, pages 74 to 88 and 107 to 108.
   # menu, ## group, "- " deeper level, @ page. A line is: name | what it does | choices | factory setting | note.
   "oo" = ON, OFF ; "yn" = YES, NO ; "~" in front of the choices = shown on the separate value screen. */
{const RAW='Cannot be set while SDI RAW is on.',ND='INHIBIT, AWB, ONE PUSH AF, ONE PUSH A.IRIS, ATW LOCK, E.I.S., D.ZOOM, IR SHOOTING, REC SW, PRE REC, VFR, REC CHECK, DEL LAST CLIP, SLOT SEL, EXPAND, OPEN IRIS F.A., PEAK./SQUARES F.A., WFM, SPOT METER, ZEBRA, LEVEL GAUGE, LEVEL GAUGE SET, SDI COLOR, HDMI COLOR, LCD COLOR, SDI OUT HDR, HDMI OUT HDR, LCD HDR, LCD CLEAN VIEW, LCD MARKER, COLOR BARS, LOAD SETUP FILE, POWER LCD';
const lk=(n,w,d='LOCK')=>`${n}|Chooses whether the LOCK switch also locks ${w}.|LOCK, UNLOCK|${d}`;
const usr=(i,d,w='')=>`USER${i}|Function of the USER ${i} button.${w}|${ND}|${d}`,V=' It works while the VIEW screen is shown.';
const all='SCENE1 to SCENE5 all start with this value.';
const v3='Works with the VIDEO gamma only.',mx=(n,a)=>`(${n})|Linear matrix, ${a}.|−127…127|0|${all}`;
const cc=['R|red','P1|between (Yl-R) and R','P2|(Yl-R)','P3|between Yl and (Yl-R)','Yl|yellow','P4|between (G-Yl) and Yl','P5|(G-Yl)','G|green','P6|(Cy-G)','Cy|cyan','P7|(B-Cy)','B|blue','P8|(Mg-B)','Mg|magenta','P9|(R-Mg)','P10|between R and (R-Mg)'].flatMap(x=>{const [n,w]=x.split('|');return [`${n} (SAT)|Colour saturation of the hue ${w}.|−63…63|0`,`${n} (PHASE)|Phase of the hue ${w}.|−63…63|0`]}).join('\n');
window.EVA_TXT=[`
@74
# THUMBNAIL|Clips on the cards. This menu shows while the thumbnail screen is open.
## PLAYBACK|Which clips to show and how they play.
SLOT SEL|Shows the clips of both cards or of one card.|ALL SLOT, SLOT1, SLOT2|ALL SLOT
RESUME PLAY|ON goes on from the point where playback stopped. OFF always starts at the beginning of the clip.|oo|OFF
## CLIP|Protect, delete and copy clips.
- PROTECT|Guards clips against deleting by mistake.
SELECT|Pick the clips to protect in the thumbnail screen.
- DELETE|Erases clips.
ALL|Deletes all clips that the thumbnail screen shows. Clips that it does not show stay.
SELECT|Pick the clips to delete.
- COPY|Copies clips to the other card.
ALL|Copies all clips to the other card.|||Only AVCHD clips can be copied, not MOV clips.
SELECT|Pick the clips to copy.|||Only AVCHD clips can be copied, not MOV clips.
- .
INFORMATION|Shows the details of the clip.
# SYSTEM SETTINGS|Settings of the camera as a whole.
## SYSTEM MODE|Frame rate, sensor area, picture size and codec. Not every combination exists.
FREQUENCY|The system frequency.|23.98p, 24.00p, 25.00p, 29.97p, 50.00p, 59.94p, 50.00i, 59.94i|23.98p|The camera restarts after a change. In AVCHD, clips of the 59.94 Hz and 50 Hz families cannot be on one card.
SDI RAW|Sends RAW out of SDI OUT. S35 5.7K is 5760×3072 up to 30p, CROP 4K is 4096×2160 up to 60p, CROP&MIX 2K is 2048×1080 up to 240p.|OFF, S35 5.7K, CROP 4K, CROP&MIX 2K|OFF|With RAW on, the camera does not record on its cards, the main colour is fixed to V-Log and the thumbnail screen does not open. Fixed to OFF at 50.00i and 59.94i. S35 5.7K is not available at 50.00p and 59.94p.
@75
SENSOR MODE|The part of the sensor in use. S35 5.7K uses all pixels, S35 MIX 2.8K mixes pixels for up to 120p, 4/3 CROP&MIX 2.2K uses the Four Thirds area for up to 240p.|S35 5.7K, S35 MIX 2.8K, 4/3 CROP&MIX 2.2K|S35 5.7K|4/3 CROP&MIX 2.2K is less sensitive and changes the angle of view. ${RAW}
MAIN PIXEL|The picture size of the recording.|4096×2160, 3840×2160, 2048×1080, 1920×1080, 1280×720|4096×2160|${RAW}
MAIN CODEC|The codec of the recording. The number is the bit rate in Mbps. HEVC is 4:2:0 10-bit, 420 is 8-bit, 422 is 10-bit. AVCHD is 4:2:0 8-bit: PS 25, PH 21, HA 17 and PM 8 Mbps.|HEVC LongGOP 200M, HEVC LongGOP 150M, 420LongGOP 150M, 420LongGOP 100M, 420LongGOP 50M, 422LongGOP 150M, 422LongGOP 100M, 422LongGOP 50M, 422ALL-I 400M, 422ALL-I 200M, 422ALL-I 100M, AVCHD PS, AVCHD PH, AVCHD HA, AVCHD PM|422LongGOP 150M|${RAW}
@76
## COLOR SETTINGS|The colour of the recording and of each output.
MAIN|V-Log keeps the widest exposure range and needs grading afterwards. SCENE1 to SCENE5 use the picture settings of that scene file.|V-Log, SCENE1, SCENE2, SCENE3, SCENE4, SCENE5|V-Log|Fixed to V-Log while SDI RAW is on.
SDI OUT|The colour on SDI OUT. V-709 is for viewing.|V-Log, V-709|V-Log|With MAIN at a scene file, this follows MAIN and cannot be changed. Fixed to V-Log while SDI RAW is on.
HDMI OUT|The colour on HDMI. V-709 is for viewing.|V-Log, V-709|V-Log|With MAIN at a scene file, this follows MAIN and cannot be changed.
LCD OUT|The colour on the LCD monitor. V-709 is for viewing.|V-Log, V-709|V-Log|With MAIN at a scene file, this follows MAIN and cannot be changed.
## USER SWITCHES|Gives the USER buttons and the multidial a function.
${usr(1,'ONE PUSH AF')}
${usr(2,'PEAK./SQUARES F.A.',V)}
${usr(3,'SPOT METER',V)}
@77
${usr(4,'E.I.S.')}
${usr(5,'WFM')}
${usr(6,'AWB')}
${usr(7,'SLOT SEL')}
${usr(8,'EXPAND')}
${usr(9,'OPEN IRIS F.A.')}
USER TOGGLE|Function of the multidial while the WB/USER/ISO·dB switch is at USER.${V}|INHIBIT, SHUTTER, FPS, MONITOR VOL|MONITOR VOL
## SIDE LOCK|What the LOCK switch on the side locks.
${lk('REC','the REC button','UNLOCK')}
${[1,2,3,4,5,6].map(i=>lk('USER'+i,`the USER ${i} button`)).join('\n')}
@78
${lk('USER7','the USER 7 button')}
${lk('THUMBNAIL','the THUMBNAIL button')}
${lk('HOME','the HOME button')}
${lk('ND FILTER','the ND FILTER buttons')}
${lk('IRIS DIAL','the IRIS dial')}
${lk('MENU','the MENU button')}
${lk('EXIT','the EXIT button')}
${lk('MULTI DIAL','the multidial')}
## LED & FAN|Lamps and fan.
TALLY LED|Which tally lamps may light.|FRONT, REAR, BOTH, OFF|BOTH
@79
ACCESS LED|Lights the card access lamps.|oo|ON
POWER LED|Lights the power lamp.|oo|ON|At OFF it still lights for about a second.
FAN SPEED|AUTO turns slowly until the camera reaches a set temperature. FULL always turns at the full speed.|AUTO, FULL|AUTO
## LCD|Picture of the LCD monitor.
BRIGHTNESS|Brightness of the LCD monitor.|−15…15|0
COLOR LEVEL|Colour strength of the LCD monitor.|−15…15|0
CONTRAST|Contrast of the LCD monitor.|−30…30|0
BACK LIGHT|Backlight of the LCD monitor. 0 is normal.|−1, 0, 1|0|Has no effect while the POWER LCD function is on.
## CLOCK|Date and time.
CLOCK SETTING|Sets year (2017 to 2037), month, day, hour and minute.
TIME ZONE|The time zone, in steps of 30 minutes from −12:00 to +12:30, and also +12:45 and +13:00.||+0:00
@80
DATE FORMAT|The order of year, month and day.|Y-M-D, M-D-Y, D-M-Y|M-D-Y|This is the factory setting in AREA 2. It is Y-M-D in AREA 1 and D-M-Y in AREA 3.
## INFORMATION|Data of the camera.
- VERSION|Model, serial number and firmware.
MODEL|Shows the model name.
SERIAL NO.|Shows the serial number.
VERSION|Shows the firmware version.
- OPERATION TIME|Counters of the camera.
TOTAL OPERATION|Shows the total hours of use.
IRIS DIAL|Shows how often the IRIS dial was turned, counted per 100 turns.
SENSOR TEMP|Shows the temperature around the image sensor.
- .
USB SERVICE MODE|Switches the camera to USB service mode.
UPDATE|Installs new firmware.
## .
LANGUAGE|The language of the menu.|English, Español, Français|English|Not shown in AREA 1.
## INITIALIZE|Factory settings.
LOAD FACTORY DATA|Puts the menu back to the factory settings and restarts the camera.|yn|
# CAMERA SETTINGS|Basic camera functions. Cannot be set while the thumbnail screen is open.
## FPS|Variable frame rate for slow and fast motion.
VFR SW|Switches variable frame rate recording on.|oo|OFF|No sound is recorded when the frame rate differs from the system frequency.
VALUE|The frame rate to record. You choose from the registered values.||The value of FREQUENCY
ADD|Registers a new frame rate. There is room for 150.
EDIT|Changes the chosen frame rate.
DELETE|Removes the chosen frame rate.|||The value of the system frequency cannot be removed.
@81
## SHUTTER|Shutter speed or shutter angle.
SW|Switches the shutter on.|oo|ON
MODE|Shows the shutter as a time or as an angle.|sec, deg|deg
VALUE deg|The shutter angle, from the registered values.|~HALF SHUTTER, 11.5d, 22.5d, 45.0d, 90.0d, 120.0d, 144.0d, 172.8d, 180.0d, 270.0d, 357.0d|HALF SHUTTER
ADD deg|Registers a new angle. There is room for 12.
EDIT deg|Changes the chosen angle.
DELETE deg|Removes the chosen angle.|yn||HALF SHUTTER cannot be removed.
VALUE sec|The shutter time, from the registered values.|~HALF SHUTTER, 1/60.0, 1/100.0, 1/120.0, 1/250, 1/500, 1/1000, 1/2000|HALF SHUTTER
ADD sec|Registers a new time. There is room for 12.
EDIT sec|Changes the chosen time.
DELETE sec|Removes the chosen time.|yn||HALF SHUTTER cannot be removed.
## EI|Sensitivity, as ISO or as gain.
MODE|Sets the sensitivity in ISO or in dB.|ISO, dB|ISO|Fixed to ISO while SDI RAW is on.
ISO SELECT|NATIVE ONLY offers the two native values. The other two offer a range around 800 or 2500.|NATIVE ONLY, 800BASE, 2500BASE|NATIVE ONLY
@82
NATIVE ISO|The value for NATIVE ONLY.|~800 ISO, 2500 ISO|800 ISO|The choices are 400 and 1250 ISO in the 4/3 CROP&MIX 2.2K and CROP&MIX 2K modes, and with the VIDEO gamma.
800BASE ISO|The value for 800BASE.|~200 ISO, 250 ISO, 320 ISO, 400 ISO, 500 ISO, 640 ISO, 800 ISO, 1000 ISO, 1250 ISO, 1600 ISO, 2000 ISO|800 ISO|The highest value is 1000 ISO in the 4/3 CROP&MIX 2.2K and CROP&MIX 2K modes, and with the VIDEO gamma.
2500BASE ISO|The value for 2500BASE.|~1000 ISO, 1250 ISO, 1600 ISO, 2000 ISO, 2500 ISO, 3200 ISO, 4000 ISO, 5000 ISO, 6400 ISO, 8000 ISO, 10000 ISO, 12800 ISO, 16000 ISO, 20000 ISO, 25600 ISO|2500 ISO|Starts at 640 ISO with the VIDEO gamma. In the 4/3 CROP&MIX 2.2K and CROP&MIX 2K modes it runs from 640 to 12800 ISO.
GAIN MODE|Chooses the normal or the high gain range when MODE is dB.|NORMAL, HIGH|NORMAL
GAIN SELECT|The gain when MODE is dB. 0 dB equals the native ISO.|~−12dB, −10dB, −8dB, −6dB, −4dB, −2dB, 0dB, 2dB, 4dB, 6dB, 8dB|0dB|These are the values for GAIN MODE NORMAL. With HIGH the range is −8 to 20 dB. Other sensor modes and the VIDEO gamma have other limits.
@83
## WHITE|White balance.
AWB|Measures the white balance and stores it. VALUE must be at AWB MEMORY A or B.|EXECUTE, CANCEL|
VALUE|The white balance, from the registered values.|~ATW, AWB MEMORY A, AWB MEMORY B, 3200K+0.0GMg, 4300K+0.0GMg, 5600K+0.0GMg, 6300K+0.0GMg|3200K+0.0GMg|ATW cannot be chosen with V-Log as the main colour or with IR SHOOTING on.
ADD|Registers a new value. There is room for 13.
EDIT|Changes the chosen value.
DELETE|Removes the chosen value.|yn||ATW and the two AWB memories cannot be removed.
## NOISE REDUCTION|NORMAL1 and NORMAL2 keep more detail, SMOOTH removes more noise.
ISO800|Noise reduction in the 800BASE range.|SMOOTH, NORMAL2, NORMAL1, OFF|OFF
ISO2500|Noise reduction in the 2500BASE range.|SMOOTH, NORMAL2, NORMAL1, OFF|OFF
## LENS SETTINGS|Automatic iris, grip iris and autofocus.
A. IRIS LEVEL EFFECT|The brightness that the automatic iris aims for.|0…100|50
A. IRIS WINDOW|Where the automatic iris measures: around the centre, around the bottom, or a spot in the centre.|NORMAL1, NORMAL2, CENTER|NORMAL1
A. IRIS PEAK/AVE|How much the brightest parts count for the automatic iris.|0…100|30
@84
GRIP IRIS|The direction in which the grip multidial opens the iris.|RIGHT OPEN, LEFT OPEN|RIGHT OPEN
AF OFFSET|Shifts the autofocus point. Plus is further away, minus is closer.|−20…20|0
## .
IR SHOOTING|Switches infrared recording on.|oo|OFF
## E.I.S.|Electronic image stabilisation.
SW|Switches the electronic image stabilisation on.|oo|OFF
ZOOM POSITION DATA|AUTO reads the focal length from the lens. MANUAL uses ZOOM POSITION VALUE.|AUTO, MANUAL|AUTO|AUTO needs an EF lens that reports its focal length to the camera.
ZOOM POSITION VALUE|The focal length in mm for MANUAL.|8…200|50|It does not work well when this differs from the real focal length.
## AUTO BLACK BALANCE|Black balance.
ABB|Measures the black balance. Put the cap on the lens first.|EXECUTE, EXIT|
# SCENE FILE SETTINGS|Picture settings of the scene file that is in use. Cannot be set while MAIN is V-Log or the thumbnail screen is open.
## .
NAME EDIT|Changes the name of the scene file, up to eight characters.
## SCENE DATA|Scene files in the memory of the camera.
@85
LOAD|Loads the scene file from the camera memory.|yn|
SAVE|Saves the present settings as a scene file in the camera memory.|yn|
INITIALIZE|Puts the scene file back to the factory settings.|yn|
## BLACK|Black level.
M.PED|Black level of the whole picture.|−100…100|0|SCENE1 is 0, SCENE2 is 2, SCENE3 and SCENE4 are 8, SCENE5 is 1.
R PED|Black level of red.|−100…100|0|${all}
G PED|Black level of green.|−100…100|0|${all}
B PED|Black level of blue.|−100…100|0|${all}
PEDESTAL OFFSET|ON keeps the red, green and blue levels after an automatic black balance. OFF resets them.|oo|OFF|${all}
## GAMMA|The tone curve.
GAMMA SELECT|The curve. The two V- curves give the EVA look, VIDEO is the broadcast look and HLG is hybrid log gamma for HDR.|V-255570L1, V-504580L1, VIDEO, HLG|V-255570L1|SCENE1 is V-255570L1, SCENE2 is V-504580L1, SCENE3 and SCENE4 are VIDEO, SCENE5 is HLG.
MASTER GAMMA|Fine setting of the whole curve.|0.30…0.75||${v3} SCENE3 is 0.45 and SCENE4 is 0.50.
BLACK GAMMA|Changes the dark parts. Minus presses them together, plus opens them up.|−8, −7, −6, −5, −4, −3, −2, −1, OFF, 1, 2, 3, 4, 5, 6, 7, 8||Works with the VIDEO and HLG gamma. SCENE3, SCENE4 and SCENE5 are OFF.
@86
B.GAMMA RANGE|How far up BLACK GAMMA works: 1 is about 20%, 2 about 30%, 3 about 40%.|1, 2, 3||Works with the VIDEO and HLG gamma. SCENE3, SCENE4 and SCENE5 are 1.
## KNEE|Presses the bright parts together so that they do not burn out.
KNEE SW|Switches the knee on.|oo||${v3} SCENE3 and SCENE4 are ON.
KNEE MODE|D RANGE: the slope sets the dynamic range. PRESS: the slope sets how strongly the signal is pressed together.|D RANGE, PRESS||${v3} SCENE3 and SCENE4 are D RANGE.
KNEE POINT|The level where the knee starts.|75%…109%(1% step)||${v3} SCENE3 is 90% and SCENE4 is 93%.
KNEE SLOPE|The slope above the knee point.|0…100||${v3} SCENE3 and SCENE4 are 100.
## HLG KNEE|Knee for the HLG gamma.
KNEE SW|Switches the HLG knee on.|oo||Works with the HLG gamma only. SCENE5 is OFF.
KNEE POINT|The level where the HLG knee starts.|55…100(1 step)||Works with the HLG gamma only. SCENE5 is 55.
KNEE SLOPE|The slope above the HLG knee point.|0…100||Works with the HLG gamma only. SCENE5 is 10.
## WHITE CLIP|Limits the brightest parts.
SW|Switches the white clip on.|oo||${v3} SCENE3 and SCENE4 are OFF.
LEVEL|The level of the white clip.|90%…109%||${v3} SCENE3 and SCENE4 are 109%.
## DETAIL|Sharpness of edges.
SW|Switches the detail effect on.|oo|OFF|SCENE3 and SCENE4 are ON.
@87
CORING|Keeps small signals, such as noise, out of the detail effect.|0…60|0|${all}
MASTER LEVEL|Strength of the detail effect.|−31…31|0|${all}
FREQUENCY|Thickness of the detail.|1…3|1|${all}
## SKIN DETAIL|Makes skin look smoother. The three tables can be used together.
SKIN DTL1|Skin tone table 1.|oo|OFF|${all}
SKIN DTL2|Skin tone table 2.|oo|OFF|${all}
SKIN DTL3|Skin tone table 3.|oo|OFF|${all}
## CHROMA|Colour strength.
LEVEL|Level of the PR and PB colour signals.|OFF, −99%…99%|0%|SCENE4 is 15%.
## MATRIX|Fine colour matching with a vector scope.
SW|Switches the matrix on.|oo|OFF|${all}
${mx('R-G','red against green')}
${mx('R-B','red against blue')}
${mx('G-R','green against red')}
${mx('G-B','green against blue')}
${mx('B-R','blue against red')}
@88
${mx('B-G','blue against green')}
## COLOR CORRECTION|Saturation and phase for 16 hues.
SW|Switches the colour correction on.|oo|OFF|${all}
@108
- PARAM|Saturation (SAT) and phase (PHASE) per hue.
${cc}
`]}

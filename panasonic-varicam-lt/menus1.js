/* Panasonic VariCam LT, setting menu, part 1 (operating instructions VQT5M58A-11, pages 136 to 151). Own wording; names, choices and factory settings as in the manual.
   Notation: "# menu|what", "## line of the menu|what" opens a deeper screen, "#= name|what|choices|factory|note" is a line that is set on the spot,
   "@page", other lines: name|what it does|choices|factory setting|note. oo = ON, OFF ; yn = YES, NO ; ex = EXECUTE, CANCEL ; ~ = value screen ; a…b = range ; (1 step) = step. */
window.VLT_TXT=[];
{const PIX='2048×1080 CROP or 1920×1080 CROP',LTC='AVC-Intra2K-LT or AVC-Intra-LT';
const UB='INHIBIT, SIX USER BUTTONS, AWB, Y GET, EXPAND1, EXPAND2, OPEN IRIS F.A., IN COLOR F.A., SQ. F.A., MONO F.A., WFM, BARS, ONE PUSH A. IRIS, EXPOSURE MAP, ZEBRA, VF SDI COLOR, SDI OUT 1 COLOR, SDI OUT 2 COLOR, VF SDI CLEAN, VF SDI MARKER, VF SDI DESQUEEZE, VF SDI IMAGE INVERT, SMOOTH MODE, TEXT MEMO, SHOT MARK, REC SW, AUDIO MON VOL, AUDIO IN VOL, AUDIO MONITOR CH, DIRECT VOL CTRL, VFR SW, ',
 UB2='INHIBIT, EXPAND1, EXPAND2, OPEN IRIS F.A., IN COLOR F.A., SQ. F.A., MONO F.A., EXPOSURE MAP, VF SDI COLOR, SDI OUT 1 COLOR, SDI OUT 2 COLOR, SMOOTH MODE, VFR SW',
 UN='BARS does nothing with the CROP sizes, and does not reach SDI OUT 1/2 while SDI RAW is in use.';
const G=[1,2,3];
const colopt='V-Log, GRADING, BAKED IN, V-709, SCENE1, SCENE2, SCENE3, SCENE4, SCENE5, HLG, SDR, 3D LUT',coln='Which of these you can pick depends on MAIN, GRADING, GAMMA SELECT and 3D LUT; the manual has a table on page 62.';
const cdl=(k,lo,hi,d,w)=>['R','G','B'].map(c=>`${k}-${c}|${w} of the ${{R:'red',G:'green',B:'blue'}[c]} channel in the CDL.|${lo}…${hi} (0.01 step)|${d}`).join('\n');
const SH='Works when GRADING is SHADING.';
const lock=(n,w,d)=>`${n}|Says if the LOCK switch on the camera also locks ${w}.|LOCK, UNLOCK|${d}`;
window.VLT_TXT.push(`
# SYSTEM SETTINGS|The camera as a whole: frequency, picture size, codec, colour, buttons, power and clock.
@136
## SYSTEM MODE|The basic system of the camera.
SYSTEM RESTART|Restarts the camera. This line only shows after you change FREQUENCY, SDI RAW, MAIN PIXEL, MAIN CODEC or HIGH SPEED.|||Until you restart, you can only work in SYSTEM MODE. Recording is not possible.
FREQUENCY|System frequency of the camera.|23.98p, 24.00p, 25.00p, 29.97p, 50.00p, 59.94p, 50.00i, 59.94i|23.98p|The camera has to restart after a change.
SDI RAW|Size and bit depth of the RAW signal from SDI OUT 1 and SDI OUT 2.|OFF, 4K/10bit, 4K/12bit, 2K/10bit, UHD/10bit, UHD/12bit, HD/10bit|OFF|The camera has to restart after a change.
MAIN PIXEL|Picture size of the main recording.|4096×2160, 3840×2160, 2048×1080, 2048×1080 CROP, 1920×1080, 1920×1080 CROP|4096×2160|The CROP sizes need an SDI RAW setting other than OFF. With 4K/12bit only 2048×1080 is left, with UHD/12bit only 1920×1080. The camera has to restart after a change.
MAIN CODEC|Codec of the main recording. The choices depend on FREQUENCY, SDI RAW and MAIN PIXEL.|AVC-Intra4K 422, AVC-Intra4K-LT, AVC-Intra2K 444, AVC-Intra2K 422, AVC-Intra2K-LT, AVC-Intra444, AVC-Intra422, AVC-Intra-LT, AVC-Intra100, AVC-LongG50, AVC-LongG25, ProRes 4444 XQ, ProRes 4444, ProRes 422 HQ, ProRes 422, ProRes 422 LT, OFF|AVC-Intra4K 422|OFF is only possible with SDI RAW on. The camera has to restart after a change.
PROXY CODEC|Codec of the proxy recording. This line also turns the proxy recording on or off.|AVC-Proxy G6, OFF|OFF
PROXY SLOT|Which slot records the proxy.|MAIN & SUB, MAIN, SUB|MAIN & SUB|With MAIN & SUB or MAIN, NORMAL+Audio is not possible while variable frame rate is on. A proxy on the SD card cannot be sent over the network.
VFR PROXY REC|What the sub recorder does during variable frame rate recording: follow the variable rate, or record at the normal rate with sound.|VFR up to 60p (50p), NORMAL+Audio|VFR up to 60p (50p)
HIGH SPEED|Frame rate when SDI RAW is 2K/10bit or HD/10bit and MAIN CODEC is OFF.|oo|OFF|The camera has to restart after a change.
## COLOR SETTINGS|Colour of the recordings and of each video output, and the grading tools.
MAIN|Colour of the whole camera and of the main recording.|V-Log, SCENE1, SCENE2, SCENE3, SCENE4, SCENE5, SHADING|V-Log
GRADING|Way of grading: on the control panel (Internal), with an application on the network (External App), or shading with an outside operation panel (SHADING).|Internal, OFF, External App, SHADING|OFF|Only works when MAIN is V-Log.
@137
PROXY|Colour of the proxy recording.|${colopt}|V-Log|${coln}
SDI OUT 1|Colour of the picture on SDI OUT 1.|${colopt}|V-Log|${coln}
SDI OUT 2|Colour of the picture on SDI OUT 2.|${colopt}|V-Log|${coln}
VF SDI|Colour of the picture on VF SDI.|${colopt}|V-Log|${coln} With SURROUND VIEW SW on, the choice with GRADING is V-Log or V-709.
DETAIL SW|Turns the detail (sharpening) function on or off.|oo|OFF
DETAIL CORING|How much of the smallest detail signal is left out.|0…15 (1 step)|1
@138
DETAIL LEVEL|Strength of the detail signal.|0…15 (1 step)|5
3D LUT|Look-up table used for grading, or for shading with V-Log or HLG. FILE SEL loads a table from the SD card, SAVE AS(SD CARD) writes the current one to it.|OFF, V-709, LOADED FILE, FILE SEL, SAVE AS(SD CARD)|OFF|Not possible with GRADING off, or with SHADING and BC GAMMA. With HLG, V-709 is not in the list.
PLAYBACK GRADING|Grades the picture during playback.|oo|OFF
CDL|Turns grading with a CDL on or off. FILE SEL loads a CDL from the SD card, SAVE AS(SD CARD) writes the current one to it.|ON, OFF, FILE SEL, SAVE AS(SD CARD)|OFF|Works with GRADING on Internal or External App.
${cdl('SLOPE','0.50','2.00','1.00','Slope')}
${cdl('OFFSET','−0.50','0.50','0.00','Offset')}
${cdl('POWER','0.50','2.00','1.00','Power')}
SATURATION|Colour saturation in the CDL.|0.00…2.00 (0.01 step)|1.00
R GAIN|Red gain.|−200…+200 (1 step)|0|${SH}
G GAIN|Green gain.|−200…+200 (1 step)|0|${SH}
B GAIN|Blue gain.|−200…+200 (1 step)|0|${SH}
M.PED|Black level of the whole picture (master pedestal).|−100…+100 (1 step)|0|${SH}
R PED|Black level of red.|−100…+100 (1 step)|0|${SH}
G PED|Black level of green.|−100…+100 (1 step)|0|${SH}
@139
B PED|Black level of blue.|−100…+100 (1 step)|0|${SH}
MASTER GAMMA|Gamma of the whole picture.|−50…+50 (1 step)|0|${SH}
R GAMMA|Gamma of red compared with the master gamma.|−15…+15 (1 step)|0|${SH}
B GAMMA|Gamma of blue compared with the master gamma.|−15…+15 (1 step)|0|${SH}
CHROMA LEVEL|Colour strength of the PR and PB signals.|OFF, −99%…99%|0%|${SH}
## ANAMORPHIC DESQUEEZE|Stretches the picture of an anamorphic lens back.
PROXY & SDI OUT|Stretches the proxy recording and the SDI outputs.|oo|OFF
VF SDI|Stretches the picture on VF SDI.|oo|OFF
DESQUEEZE RATIO|How far the picture is stretched sideways. The choices with "mag" make a 2.39:1 picture for the master.|1.3x, 1.3xmag, 1.5x, 1.5xmag, 1.8x, 2.0x, 2.0xmag|1.3x
## IMAGE INVERT|Turns the picture over.
PROXY & SDI OUT|Turns over the proxy recording and the SDI outputs.|oo|OFF|With ON, the thumbnail of a clip in the main slot is reversed too, but the recorded picture is not.
VF SDI|Turns over the picture on VF SDI.|oo|OFF
INVERT SELECT|Turn over sideways, upside down, or both.|HORIZONTAL, VERTICAL, 180° ROTATE|HORIZONTAL
## USER SWITCHES|What each USER button does.
USER1|Function of the USER 1 button.|${UB}CHECK LAST CLIP START, CHECK LAST CLIP END, RETURN|INHIBIT|${UN}
USER2|Function of the USER 2 button.|${UB}CHECK LAST CLIP START, CHECK LAST CLIP END, RETURN|INHIBIT|${UN}
@140
USER3|Function of the USER 3 button.|${UB}CHECK LAST CLIP START, CHECK LAST CLIP END, RETURN|INHIBIT|${UN}
USER TOGGLE(USER4)|What the TOGGLE/WB switch changes.|WB, SHUTTER, EI|WB
${[5,6,7,8,9,10].map(i=>`USER${i}|Function of a button beside the screen of the control panel while those buttons work as USER buttons.|${UB2}|INHIBIT|First give SIX USER BUTTONS to USER 1, 2 or 3.`).join('\n')}
USER GRIP1|Function of the USER GRIP1 button on the grip module.|${UB}RETURN|INHIBIT|${UN}
@141
USER GRIP2|Function of the USER GRIP2 button on the grip module.|${UB}RETURN|INHIBIT|${UN}
LENS RET SW|Function of the RET button on the lens.|INHIBIT, RETURN, EXPAND1, EXPAND2, IN COLOR F.A., SQ. F.A., MONO F.A.|RETURN
## SIDE LOCK|Which controls the LOCK switch on the side locks.
${lock('REC(FRONT)','the REC button','UNLOCK')}
${lock('USER1/PLAY','the USER 1 (PLAY) button','LOCK')}
${lock('USER2/INFO','the USER 2 (INFO) button','LOCK')}
${lock('USER3/EXT','the USER 3 (EXIT) button','LOCK')}
${lock('IRIS/SEL','the IRIS/SEL dial button','LOCK')}
${lock('MENU','the MENU button','LOCK')}
${lock('SYS CHECK','the SYSTEM/CHK button','LOCK')}
${lock('TOGGLE','the TOGGLE/WB switch','LOCK')}
## PLAYBACK SETTING|How clips play.
PLAYBACK MODE|Plays only the clip under the cursor, or all clips in the list one after the other.|SINGLE, CONTINUOUS|SINGLE
## CARDS/MEDIA|Memory cards.
FORMAT MEDIA|Formats the card in the slot you choose.|MAIN SLOT, SUB SLOT||Formatting erases the card and cannot be undone.
MEDIA END ALARM|Sounds a warning when the card is full.|oo|ON
## POWER MANAGEMENT|Battery type and the voltages for the warnings.
DC IN SOURCE|What is connected to DC IN. With BATTERY, the camera reads the charge from the voltage.|DC POWER SUPPLY, BATTERY|DC POWER SUPPLY|With DC POWER SUPPLY no remaining charge is shown.
DC IN BATTERY SETTINGS|For a battery on the DC IN connector.
- FULL VOLT|Voltage that counts as full, for a battery on DC IN.|13.0V…17.0V (0.1 step)|15.5V
- NEAR END VOLT|Voltage that counts as nearly empty, for a battery on DC IN.|11.0V…15.0V (0.1 step)|13.2V
@142
- END VOLT|Voltage that counts as empty, for a battery on DC IN.|11.0V…15.0V (0.1 step)|12.5V
ONBOARD BATTERY SETTINGS|For the battery on the battery holder.
- BATTERY SELECT|Make of the battery on the holder. The named makes can report their own charge; "other" goes by the voltage.|DIONIC, HyTRON, ENDURA, PAG, other|DIONIC
- FULL VOLT|Voltage that counts as full.|13.0V…17.0V (0.1 step)|15.5V|Used when the charge is read from the voltage.
- NEAR END VOLT|Voltage that counts as nearly empty.|11.0V…15.0V (0.1 step)|13.2V|Used when the charge is read from the voltage.
- END VOLT|Voltage that counts as empty.|11.0V…15.0V (0.1 step)|12.5V|Used when the charge is read from the voltage.
- NEAR END INFO|Percentage that counts as nearly empty.|4%, 5%, 6%, 7%, 8%, 9%, 10%, 12%, 14%, 16%, 18%, 20%|5%|Used when the battery reports its own charge.
- END INFO|Percentage that counts as empty.|1%…10% (1 step)|1%|Used when the battery reports its own charge.
END ALARM|Sounds a warning when the battery is empty.|oo|ON
## FAN|Cooling fan.
FAN SPEED|REC AUTO slows the fan when recording starts and runs it at full speed otherwise. MATCH CODEC picks the speed that suits MAIN CODEC. ALWAYS FULL is always the top speed. LIVE is always slow.|REC AUTO, MATCH CODEC, ALWAYS FULL, LIVE|REC AUTO|With REC AUTO and LIVE the fan still speeds up when the camera reaches a set temperature.
## GENLOCK|Locking the camera to another signal.
GENLOCK MODE|Runs on its own clock (INT) or follows the signal on GENLOCK IN (EXT).|INT, EXT|INT
H PHASE COARSE|Shifts the horizontal phase in large steps.|−100…100|0
H PHASE FINE|Shifts the horizontal phase in small steps.|−100…100|0
## CONTROL DISPLAY|Screen of the control panel.
BRIGHTNESS|Brightness of the picture on the control panel.|−15…15|0
COLOR LEVEL|Colour strength on the control panel.|−15…15|0
CONTRAST|Contrast of the control panel.|−30…30|0
BACK LIGHT|Backlight: −1 is darker than normal, 1 is brighter.|−1, 0, 1|0
BUTTON LED|Lights the buttons of the control panel and the camera.|oo|ON
@143
## CLOCK|Date, time and time zone.
CLOCK SETTING|Year (2016 to 2037), month, day, hour and minute of the built-in clock.
TIME ZONE|Time zone, from −12:00 to +13:00 in half hours. A change moves the clock along with it.|||+12:30 does not exist, +12:45 does.
DATE FORMAT|Order of year, month and day, also in the clip properties.|Y-M-D, M-D-Y, D-M-Y|Y-M-D
## INFORMATION|Running time, version and service functions.
OPERATION TIME|Shows how long the camera has run (TOTAL OPERATION) and how often the IRIS/SEL dial was turned (IRIS DIAL, per 100).
VERSION|Shows the model name, serial number and firmware version.
UPDATE|Updates the firmware from a file on the SD card.|yn||Only works with the update file on the card.
USB|Switches the camera to USB device mode.|yn
TRACE LOG|Works with the running log of the camera and the SD card.|yn||Page 143 says the log is read from the card, page 96 says it is written to the card.
SENSOR TEMP|Shows the temperature around the image sensor.
#= LANGUAGE|Language of the menu.|ENGLISH, CHINESE|ENGLISH
## INITIALIZE|Back to the factory settings.
LOAD FACTORY DATA|Sets the menu back to the factory settings.|yn

# CAMERA SETTINGS|Basic camera functions: frame rate, white, black, noise reduction, sensitivity, shutter and lens.
## FPS|Variable frame rate.
VFR SW|Turns variable frame rate recording on or off. With ON, the rate is the one in VALUE.|oo|OFF|No sound is recorded with ON.
VALUE|Picks the frame rate from a list of up to 150.||23.98fps
ADD|Adds a frame rate to the list.|||With 150 in the list, it replaces the selected one.
DELETE|Takes a frame rate off the list.|yn||The last one cannot be deleted.
## WHITE|White balance.
AWB|Measures the white balance automatically.|ex||Only when MAIN is V-Log.
VALUE|Picks a white balance from a list of up to 12.|3200K+0.0GMg, 4300K+0.0GMg, 5600K+0.0GMg, 6300K+0.0GMg|3200K+0.0GMg|Only when MAIN is V-Log.
ADD|Adds a white balance to the list.|||With 12 in the list, it replaces the selected one.
DELETE|Takes a white balance off the list.|yn||The last one cannot be deleted.
## BLACK|Black balance.
ABB|Measures the black balance automatically.|ex||Put the cap on the lens first. Only when MAIN is V-Log.
## NR|Noise reduction.
ISO800|Noise reduction from ISO200 to ISO4000 (NORMAL when you work in dB).|oo|OFF|Up to ISO2000 with ${LTC} and a CROP size.
@144
ISO5000|Noise reduction from ISO1250 to ISO12800 (HIGH when you work in dB).|oo|OFF|ISO2500 to ISO6400 with ${LTC} and a CROP size.
`);
const EI=(p,b)=>`## EI|Sensitivity (exposure index).
MODE|Works in ISO or in dB.|ISO, dB|ISO
ISO SELECT|Only the two native values, or a range around one of them.|NATIVE ONLY, 800BASE, 5000BASE|NATIVE ONLY
NATIVE ISO|Sensitivity when ISO SELECT is NATIVE ONLY.|800ISO, 5000ISO|800ISO|400ISO and 2500ISO with ${LTC} and a CROP size.
800BASE ISO|Sensitivity when ISO SELECT is 800BASE.|200ISO, 250ISO, 320ISO, 400ISO, 500ISO, 640ISO, 800ISO, 1000ISO, 1250ISO, 1600ISO, 2000ISO, 2500ISO, 3200ISO, 4000ISO${b?', 5000ISO, 6400ISO, 8000ISO, 10000ISO, 12800ISO':''}|800ISO|Up to ${b?6400:2000}ISO with ${LTC} and a CROP size.
5000BASE ISO|Sensitivity when ISO SELECT is 5000BASE.|1250ISO, 1600ISO, 2000ISO, 2500ISO, 3200ISO, 4000ISO, 5000ISO, 6400ISO, 8000ISO, 10000ISO, 12800ISO|5000ISO|Up to 6400ISO with ${LTC} and a CROP size.
GAIN MODE|Range when you work in dB.|NORMAL, HIGH|NORMAL
GAIN SELECT|Gain when you work in dB.|−12dB, −10dB, −8dB, −6dB, −4dB, −2dB, 0dB, 2dB, 4dB, 6dB, 8dB, 10dB, 12dB, 14dB|0dB|With the VIDEO45, VIDEO50 or BC GAMMA gamma it runs from −6dB to 20dB.`;
window.VLT_TXT.push(EI(144,0)+`
## SHUTTER|Shutter.
SW|Turns the shutter on or off.|oo|ON
DISPLAY MODE|Shows the shutter as a time or as an opening angle.|sec, deg|deg
VALUE deg|Picks an angle from a list of up to 12.|11.5d, 22.5d, 45.0d, 90.0d, 120.0d, 144.0d, 172.8d, 180.0d, 270.0d, 358.0d|180.0d
VALUE sec|Picks a time from a list of up to 12.|1/60.0, 1/100.0, 1/120.0, 1/250, 1/500, 1/1000, 1/2000|1/60.0
ADD deg|Adds an angle to the list.|||With 12 in the list, it replaces the selected one.
ADD sec|Adds a time to the list.|||With 12 in the list, it replaces the selected one.
DELETE deg|Takes an angle off the list.|yn||The last one cannot be deleted.
DELETE sec|Takes a time off the list.|yn||The last one cannot be deleted.
@145
## LENS SETTING|Lens type and iris.
LENS CONNECT TYPE|How the camera talks to the lens: EF, the Lens Data System, the 12-pin connector, cooke/i, or not at all.|EF, LDS, B4, Cooke-i, OFF|EF
A.IRIS TYPE|Where the speed of the automatic iris is set with a B4 lens: on the lens or in this menu.|LENS, CAM|LENS
A.IRIS SPEED|Speed of the automatic iris with a B4 lens and A.IRIS TYPE on CAM.|1…20|10
A.IRIS LEVEL EFFECT|Level the automatic iris aims for.|0…100|50
A.IRIS WINDOW|Part of the picture that is measured: near the centre, near the bottom, or a spot in the centre.|NORMAL1, NORMAL2, CENTER|NORMAL1
A.IRIS PEAK/AVE|How much the peaks count in the measurement.|0…100|30
ONE PUSH A. IRIS|Sets the iris automatically once.|ex
EF LENS IRIS MODE|Iris of an EF lens by hand or automatic.|MANUAL, AUTO|MANUAL
GRIP IRIS|Which way you turn the IRIS dial of the grip module to open the iris: clockwise (RIGHT OPEN) or counterclockwise (LEFT OPEN).|RIGHT OPEN, LEFT OPEN|RIGHT OPEN

# SCENE FILE SETTINGS|Detailed picture settings of a scene file. Only opens when MAIN in COLOR SETTINGS is SCENE1 to SCENE5 or SHADING, not with V-Log.
#= NAME EDIT|Name of the scene file, up to eight characters.
## SCENE DATA|Loading and saving scene files in the camera.
LOAD|Loads a scene file from the memory of the camera.|yn
SAVE|Saves the current settings as a scene file, with a title and a file number.|yn
INITIALIZE|Sets the selected scene file (1 to 5) back to the factory settings.|yn
## WHITE|White balance of the scene file.
AWB|Measures the white balance automatically.|ex
VALUE|Picks a white balance from a list of up to 12.|3200K+0.0GMg, 4300K+0.0GMg, 5600K+0.0GMg, 6300K+0.0GMg|3200K+0.0GMg
ADD|Adds a white balance to the list.|||With 12 in the list, it replaces the selected one.
DELETE|Takes a white balance off the list.|yn||The last one cannot be deleted.
R GAIN|Red gain.|−200…200|0
G GAIN|Green gain.|−200…200|0
B GAIN|Blue gain.|−200…200|0
@146
AWB OFFSET|Keeps your R, G and B GAIN values after an automatic white balance (ON), or sets them back (OFF).|oo|OFF
SHOCKLESS WHITE|How slowly the picture changes to another white balance: at once, or in about 1, 2 or 5 seconds.|OFF, 1, 2, 3|OFF
## BLACK|Black balance and black level.
ABB|Measures the black balance automatically.|ex||Put the cap on the lens first.
M.PED|Black level of the whole picture (master pedestal).|−100…100|0
R PED|Black level of red.|−100…100|0
G PED|Black level of green.|−100…100|0
B PED|Black level of blue.|−100…100|0
ABB OFFSET|Keeps your R, G and B PED values after an automatic black balance (ON), or sets them back (OFF).|oo|OFF
${EI(146,1)}
@147
GAIN OFFSET SW|Turns fine adjustment of the gain on, when you work in dB.|oo|OFF
GAIN OFFSET LEVEL|Amount of the fine adjustment.|0.0dB…0.9dB (0.1 step)|0.0dB
## GAMMA|Gamma curve.
GAMMA SELECT|The gamma curve: V-Log and V-709, the VARICAM looks V-406060 (contrast) and V-452080 and V-452080L (soft), the broadcast looks VIDEO45 and VIDEO50 with 600% range, BC GAMMA with an adjustable factor, and HLG with 1600% range.|V-Log, V-709, V-406060, V-452080, V-452080L, VIDEO45, VIDEO50, BC GAMMA, HLG|V-709|V-Log, BC GAMMA and HLG only when MAIN is SHADING. HLG sets a colour range equal to BT.2020.
MASTER GAMMA|Gamma value of the whole picture.|0.150…0.750|0.450
R GAMMA|Gamma of red compared with the master gamma.|−75…+75|0
B GAMMA|Gamma of blue compared with the master gamma.|−75…+75|0
## BLACK GAMMA|Gamma of the dark parts.
SW|Turns the black gamma on or off.|oo|OFF
BLACK R GAMMA|Gamma of red near black.|−20…+20|0|Only with BC GAMMA.
BLACK MASTER GAMMA|Gamma of the whole picture near black.|−48…+48|0
BLACK B GAMMA|Gamma of blue near black.|−20…+20|0
## KNEE|Squeezes the bright parts so they are not lost.
KNEE SW|Turns the knee on or off.|oo|OFF
KNEE MODE|D RANGE: the slope sets the range that fits, whatever the knee point. PRESS: the slope sets how hard the signal is squeezed, so the range changes with the knee point.|D RANGE, PRESS|D RANGE
KNEE POINT|Level where the knee starts.|75%…109% (1 step)|85%
KNEE SLOPE|Slope above the knee point.|0…100|100
## HLG KNEE|Knee for the HLG gamma.
KNEE SW|Turns the knee for HLG on or off.|oo|OFF
KNEE POINT|Level where the knee starts with HLG.|55%…100% (1 step)|55%
KNEE SLOPE|Slope above the knee point with HLG.|0…100|10
## WHITE CLIP|Limits the brightest level.
SW|Turns the white clip on or off.|oo|OFF
@148
LEVEL|Level where white is cut off.|90%…109%|109%
## DETAIL|Sharpening of edges.
SW|Turns the detail function on or off.|oo|OFF|Does not work with AVC-Intra4K-LT or AVC-Intra2K-LT.
CORING|How much of the smallest detail signal is left out.|0…60|1
MASTER LEVEL|Strength of the detail signal.|−31…31|0
FREQUENCY|Thickness of the detail.|1, 2, 3|3
## SKIN DETAIL|Softer detail on skin tones.
SW|Turns the skin tone detail on or off.|oo|OFF|Does not work with AVC-Intra4K-LT or AVC-Intra2K-LT.
TABLE SELECT|Which skin tone tables are used.|A, B, C, A+B, A+C, B+C, A+B+C|A
GET|Takes the colour in the centre of the picture as the skin tone.|ex
ZEBRA SW|Shows a zebra pattern on the skin tone that is picked.|oo|OFF
EFFECT LEVEL|How strong the effect is. Higher is stronger.|0…31|16
DETECT TABLE|The table you look at and adjust.|A, B, C|A
- I CENTER|Centre of the picked colour area on the I axis.|0…255|35
- I WIDTH|Width of the picked colour area on the I axis, around I CENTER.|0…255|55
- Q WIDTH|Width of the picked colour area on the Q axis, around I CENTER.|0…127|22
- Q PHASE|Phase of the picked colour area with regard to the Q axis.|0…255|0
## CHROMA|Colour strength and phase.
LEVEL|Colour strength of the PR and PB signals.|OFF, −99%…99%|0%
PHASE|Fine adjustment of the colour phase of PR and PB.|−31…31|0
## LINEAR MATRIX|Colour matrix.
SW|Turns the linear matrix on or off.|oo|OFF
${['(R-G)_N','(R-G)_P','(R-B)_N','(R-B)_P','(G-R)_N','(G-R)_P'].map(n=>n+`|Adjusts this part of the linear matrix.|−127…127|0`).join('\n')}
@149
${['(G-B)_N','(G-B)_P','(B-R)_N','(B-R)_P','(B-G)_N','(B-G)_P'].map(n=>n+`|Adjusts this part of the linear matrix.|−127…127|0`).join('\n')}
## COLOR CORRECTION|Saturation and hue of 24 colours.
SW|Turns the colour correction on or off.|oo|OFF
${(()=>{const o=[],C=[['R ','red'],['Yl ','yellow'],['G ','green'],['Cy ','cyan'],['B ','blue'],['Mg ','magenta']];const pg={'P7':0};C.forEach(([k,n],i)=>{const m=C[(i+1)%6][1],L=[[k,n],['P'+(i*3+1),`between ${n} and "between ${n} and ${m}"`],['P'+(i*3+2),`between ${n} and ${m}`],['P'+(i*3+3),`between "between ${n} and ${m}" and ${m}`]];L.forEach(([q,t],j)=>{if(q=='Mg '){o.push(`${q}(SAT)|Saturation of ${t}.|−63…63|0`,'@151',`${q}(PHASE)|Hue of ${t}.|−63…63|0`);return}o.push(`${q}(SAT)|Saturation of ${j?'the colour ':''}${t}.|−63…63|0`);if(q=='G ')o.push('@150');o.push(`${q}(PHASE)|Hue of ${j?'the colour ':''}${t}.|−63…63|0`)})});return o.join('\n')})()}
`)}

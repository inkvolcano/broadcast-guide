/* Setting menu of the VariCam 35 (operating instructions pages 102 to 124) and the VariCam HS (pages 97 to 119). window.VC35_HS picks the HS.
   Own wording; names, choices and factory settings as in the manuals.
   Notation: "# menu|what", "## line of the menu|what" opens a deeper screen, "#= name|what|choices|factory|note" is a line that is set on the spot,
   "@page of the 35/page of the HS", other lines: name|what it does|choices|factory setting|note.
   In front of a line: "<" only VariCam 35, ">" only VariCam HS, then "!" for a line of the extended menu. oo = ON, OFF ; yn = YES, NO ; ex = EXECUTE, CANCEL ; a…b = range ; (1 step) = step. */
{const HS=!!window.VC35_HS,oo=(l,d='ON')=>l.map(([n,w,x])=>`${n}|Shows or hides ${w}.|oo|${x||d}`).join('\n');
const PH=HS?'LOUD, MEDIUM, SMALL':'HIGH, MEDIUM, LOW';
const UB=HS?'INHIBIT, SIX USER BUTTONS, AWB, ABB, Y GET, DRS, EXPAND, IN COLOR/SQ./MONO, WFM, BARS, FALSE COLOR, VF COLOR, MON1 COLOR, MON2 COLOR, SMOOTH MODE, TEXT MEMO, SHOT MARK, MAIN SLOT SEL, SUB SLOT SEL, REC SW, AUDIO MON VOL, AUDIO IN VOL, VFR SW, CHECK LAST CLIP START, CHECK LAST CLIP END'
 :'INHIBIT, SIX USER BUTTONS, AWB, ABB, Y GET, EXPAND, IN COLOR/SQ./MONO, WFM, BARS, FRAME LINE, FALSE COLOR, VF COLOR, MON1 COLOR, MON2 COLOR, VF DESQUEEZE, VF IMAGE INVERT, SMOOTH MODE, TEXT MEMO, SHOT MARK, MAIN SLOT SEL, SUB SLOT SEL, REC SW, AUDIO MON VOL, AUDIO IN VOL, VFR SW, CHECK LAST CLIP START, CHECK LAST CLIP END',
 UB2='INHIBIT, EXPAND, IN COLOR/SQ./MONO, '+(HS?'':'FRAME LINE, ')+'FALSE COLOR, VF COLOR, MON1 COLOR, MON2 COLOR, SMOOTH MODE, VFR SW';
const colo=(x='')=>'V-Log, GRADING, V-709, '+(HS?'F-REC, HD':'3D LUT')+x,coln='What you can pick depends on MAIN and GRADING. With V-Log and grading on: V-Log or GRADING. With V-Log and grading off: V-Log or V-709. With another MAIN colour: that same colour.';
const batt=(w,cond='',near='',end='')=>`- FULL VOLT|Voltage that counts as full, for ${w}.|13.0V…17.0V (0.1 step)|15.5V|${cond}
- NEAR END VOLT|Voltage that counts as nearly empty, for ${w}.|11.0V…15.0V (0.1 step)|13.2V|${cond}${near}
- END VOLT|Voltage that counts as empty, for ${w}.|11.0V…15.0V (0.1 step)|12.5V|${cond}${end}`;
const EXTM='Only shows with the extension module fitted.',RAW='Only shows with the V-RAW recorder connected.';
const BURN='NONE, CUSTOM BURN DATA1, CUSTOM BURN DATA2, CUSTOM BURN DATA3, CAM INDEX, REEL COUNT, CLIP NAME, USER CLIP NAME (TYPE3), SHOOT DATE, SENSOR FPS, SHUTTER, EI, COLOR TEMP';
const ASP='1.33:1, 1.44:1, 1.56:1, 1.78:1, 1.85:1, 2.00:1, 2.201:1, 2.35:1, 2.39:1'+(HS?'':', CUSTOM'),COL='WHITE, BLACK, RED, GREEN, BLUE, YELLOW',OUT='VF, VF SDI, VF & VF SDI',MICS=[['FRONT1','front microphone 1'],['FRONT2','front microphone 2'],['REAR1','rear input 1'],['REAR2','rear input 2']];
const I1=[['SYSTEM PIXEL','the picture size'],['SYSTEM FREQ','the system frequency'],['REC FORMAT','the recording format'],['REC MODE','the state of interval recording and pre-recording'],['VFR','the state of variable frame rate'],['FPS','the frame rate'],['SHUTTER','the shutter speed'],['EI','the sensitivity'],['WHITE','the colour temperature'],['IRIS','the iris value'],['FOCUS','the focus distance'],['ZOOM','the zoom value'],['FILTER','the optical filter in use'],['EXTENDER','the lens extender'],['Y GET','the brightness measured by Y GET']];
const TC='TC|Shows the time code, user bits and duration counter.|TCG/TCR, TCG, OFF|TCG/TCR',I2=[['P2 CARD REMAIN','the space left on the P2 cards'],['BATTERY REMAIN','the battery charge'],['PROXY','the proxy information'],['GPS','the state of the GPS reception','OFF']],RC='REMOTE CTRL|Shows or hides the state of control by the ROP app.|oo|ON',T3='USER CLIP NAME (TYPE3)|Shows or hides the user clip name when USER CLIP NAME is TYPE3.|oo|OFF';
const CEN='CENTER MARKER|Marks the centre with a cross (odd numbers) or an open centre (even numbers): 1 and 2 large, 3 and 4 medium, 5 and 6 small, 7 a very small cross.|1, 2, 3, 4, 5, 6, 7, OFF|1\nSAFETY MARKER|Frame of the safety zone: 1 is a box, 2 is corners only.|1, 2, OFF|OFF\nSAFETY AREA|Size of the safety zone.|80%…100% (1 step)|90%\nFRAME MARK|Turns the frame marker on or off.|oo|OFF\nFRAME SIG|Shape of the frame marker.|'+ASP+'|2.39:1\n<- CUSTOM ASPECT|Shape when FRAME SIG is CUSTOM.|0.01:1…2.99:1|2.39:1\nFRAME COLOR|Colour of the frame marker.|'+COL+'|WHITE\nFRAME LEVEL|Level of the picture outside the frame marker.|0%…100% (10 step)|100%\nUSER BOX|Shows or hides your own box in the picture.|oo|OFF\nUSER BOX WIDTH|Width of the box.|1…100|13\nUSER BOX HEIGHT|Height of the box.|1…100|13\nUSER BOX H POS|Position of the box from left to right, counted from the centre.|−50…50|0\nUSER BOX V POS|Position of the box up and down, counted from the centre.|−50…50|0';
const net=(d,w)=>`IP ADDRESS|IP address when DHCP is DISABLE.||192.168.0.1
SUBNET MASK|Subnet mask when DHCP is DISABLE.||255.255.255.0
DEFAULT GATEWAY|Gateway when DHCP is DISABLE.||192.168.0.254
PRIMARY DNS|First DNS server when DHCP is DISABLE${d}.||0.0.0.0
SECONDARY DNS|Second DNS server when DHCP is DISABLE${d}.||0.0.0.0`;
const V=HS?'PP':'';
const TXT=`
# SYSTEM SETTINGS|The camera as a whole: frequency, picture size, codecs, colour, buttons, power and clock.
@102/97
## SYSTEM MODE|The basic system of the camera.
FREQUENCY|System frequency of the camera. ${HS?'':'Together with MAIN PIXEL, MAIN CODEC and HIGH SPEED it decides how the camera works.'}|23.98p, ${HS?'':'24.00p, '}25.00p, 29.97p, 50.00p, 50.00i, 59.94p, 59.94i|23.98p|The camera has to restart after a change and asks you first.
<V-RAW|Format of the RAW recording.|4K/12bit, 4K/10bit, UHD/12bit, UHD/10bit|4K/12bit|${RAW}
<MAIN PIXEL|Picture size of the main recorder.|4096×2160, 3840×2160, 2048×1080, 1920×1080|4096×2160
>MAIN PIXEL|Picture size of the main recorder.|1920×1080, 1280×720|1920×1080
<MAIN CODEC|Codec of the main recorder. The choices depend on FREQUENCY and MAIN PIXEL.|AVC-Intra4K 444, AVC-Intra4K 422, AVC-Intra4K-LT, AVC-Intra2K 444, AVC-Intra2K 422, AVC-Intra444, AVC-Intra200, AVC-Intra422, AVC-Intra100, ProRes 4444 XQ, ProRes 4444, ProRes 422 HQ, ProRes 422, ProRes 422 LT, OFF|AVC-Intra4K 422|OFF only shows with the V-RAW recorder connected.
>MAIN CODEC|Codec of the main recorder. The choices depend on FREQUENCY and MAIN PIXEL.|AVC-Intra444, AVC-Intra200, AVC-Intra422, AVC-Intra100, ProRes 4444 XQ, ProRes 4444, ProRes 422 HQ, ProRes 422, ProRes 422 LT|AVC-Intra422
SUB CODEC|Codec of the sub recorder. "Pxy" also records a proxy. The choices depend on FREQUENCY and MAIN PIXEL.|${HS?'':'AVC-Intra2K 422, '}AVC-Intra422, AVC-Intra100, AVC-LongG50, AVC-LongG25, ${HS?'':'AVC-Intra2K 422 & Pxy, '}AVC-Intra422 & Pxy, AVC-Intra100 & Pxy, AVC-LongG50 & Pxy, AVC-LongG25 & Pxy, OFF|${HS?'AVC-Intra422':'AVC-Intra2K 422'}
VFR SUB REC|What the sub recorder does with variable frame rate: follow the variable rate, or record at the normal rate with sound.|VFR up to 60p (50p), NORMAL+Audio|VFR up to 60p (50p)
HIGH SPEED|High speed mode. The number behind the dash is the highest frame rate and changes with MAIN CODEC.|ON, OFF|OFF|From the factory it reads OFF (1-${HS?120:60}fps). Above 60 fps the sub recorder cannot follow, and the menu shows (NO SUB VFR).${HS?' With some codecs ON also fixes VFR SW to ON.':''}
## COLOR SETTING|Colour of the recordings and of each video output, and the grading tools.
<MAIN|Colour of the whole camera and of the main recording.|V-Log, V-709, 3D LUT|V-Log|Always V-Log with the V-RAW recorder connected.
>MAIN|Colour of the whole camera and of the main recording.|V-Log, V-709, F-REC, HD|V-Log
GRADING|Grading on the control panel (Internal), with an application on the network (External App), or off.|Internal, OFF, External App|OFF|Only works when MAIN is V-Log.
SUB|Colour of the sub recording.|${colo()}|V-Log|${coln}
3D LUT|Look-up table for grading.${HS?'':' FILE SEL loads a table from the SD card, SAVE AS(SD CARD) writes the current one to it.'}|OFF, V-709${HS?'':', LOADED FILE, FILE SEL, SAVE AS(SD CARD)'}|OFF|Only when GRADING is Internal or External App.
@103/
PLAYBACK GRADING|ON grades the playback with the grading that was stored with the clip. OFF follows the colours set for MON 1, MON 2, VF and VF SDI.|oo|OFF|OFF only grades V-Log clips. The SDI outputs are never graded in playback.${HS?' Stored grading may not work with clips that were not recorded by a VariCam HS.':''}
@/98
CDL|Turns grading with a CDL on or off. SAVE AS(SD CARD) writes the current one to the SD card.|ON, OFF, SAVE AS(SD CARD)|OFF|Only when GRADING is Internal or External App.
MON 1|Colour of the picture on MON OUT1.|${colo(HS?', LCC':'')}|V-Log|${coln}${HS?' LCC goes with F-REC.':''}
MON 2|Colour of the picture on MON OUT2.|${colo(HS?', LCC':'')}|V-Log|${coln}${HS?' LCC goes with F-REC.':''}
VF|Colour of the picture on the VF and VF SDI connectors.|${colo(', LCC')}|V-Log|${HS?coln+' LCC goes with V-Log and F-REC.':'With V-Log and grading on: V-Log, GRADING, V-709 or LCC. With V-Log and grading off: V-Log, V-709 or LCC. With another MAIN colour: that same colour.'}
VF SDI|Colour on VF SDI: the same as VF, or V-Log.|Same As VF, V-Log|Same As VF|V-Log only when MAIN is V-Log.
<## ANAMORPHIC DESQUEEZE|Stretches the picture of an anamorphic lens back.
<SUB REC & MON OUT|Stretches the sub recording and the monitor outputs.|oo|OFF|Not on the monitor outputs while the sub recorder plays.
<VF & VF SDI|Stretches the picture on VF and VF SDI.|oo|OFF|Not while the sub recorder plays.
<DESQUEEZE RATIO|How far the picture is stretched sideways. The choices with "mag" make a 2.39:1 picture for the master.|1.3x, 1.3xmag, 1.5x, 1.5xmag, 1.8x, 2.0x, 2.0xmag|1.3x
<## IMAGE INVERT|Turns the picture over.
<SUB REC & MON OUT|Turns over the sub recording and the monitor outputs.|oo|OFF
@104/
<VF & VF SDI|Turns over the picture on VF and VF SDI.|oo|OFF
<INVERT SELECT|Turn over upside down, sideways, or both.|VERTICAL, HORIZONTAL, 180° ROTATE|HORIZONTAL
## USER SWITCHES|What each USER button does.
${[1,2,3,4].map(i=>`USER${i}|Function of the USER ${i} button.|${UB}|INHIBIT`).join('\n')}
@/99
${[5,6,7,8,9,10].map(i=>`USER${i}|Function of a button beside the screen of the control panel while those buttons work as USER buttons.|${UB2}|INHIBIT|First give SIX USER BUTTONS to one of USER 1 to 4.`).join('\n')}
>LENS RET SW|Function of the RET button on the lens.|INHIBIT, EXPAND, IN COLOR/SQ./MONO|INHIBIT
@105/
## CARDS/MEDIA|Memory cards.
CPS PASSWORD|Password for encrypted P2 cards. LOAD reads it from an SD card, SET lets you type it, DELETE removes it and turns encryption off.|LOAD, SET, DELETE||Only shows with a CPS formatted card in the camera.
FORMAT MEDIA|Formats the card in the slot you choose.|${HS?'':'V-RAW, '}MAIN SLOT1, MAIN SLOT2, SUB SLOT1, SUB SLOT2, SD CARD||Formatting erases the card and cannot be undone. With a CPS password and a CPS card you also choose NORMAL or CPS(ENCRYPT).
MEDIA END ALARM|Sounds a warning when the card is full.|oo|ON
## POWER MANAGEMENT|Battery type and the voltages for the warnings.
DC IN SOURCE|What is connected to DC IN. With BATTERY, the camera reads the charge from the voltage.|DC POWER SUPPLY, BATTERY|DC POWER SUPPLY|With DC POWER SUPPLY no remaining charge is shown.
DC IN BATTERY SETTINGS|Heading only: the lines below are for a battery on the DC IN connector.
${batt('a battery on DC IN')}
ONBORD BATTERY SETTINGS|Heading only: the lines below are for the battery on the battery holder. The menu spells it this way.
@/100
- BATTERY SELECT|Make of the battery on the holder. The named makes can report their own charge; "other" goes by the voltage.|DIONIC, HyTRON, ENDURA, PAG, other|DIONIC
${batt('the battery on the holder','Used when the charge is read from the voltage.')}
- NEAR END INFO|Percentage that counts as nearly empty.|4%, 5%, 6%, 7%, 8%, 9%, 10%, 12%, 14%, 16%, 18%, 20%|5%|Used when the battery reports its own charge.
- END INFO|Percentage that counts as empty.|1%…10% (1 step)|1%|Used when the battery reports its own charge.
<EXT-REC DC IN SOURCE|What is connected to the DC input of the V-RAW recorder.|DC POWER SUPPLY, BATTERY|DC POWER SUPPLY|${RAW}
<EXT-REC BATTERY SETTINGS|Heading only: the lines below are for the battery of the V-RAW recorder.
@106/
${batt('the battery of the V-RAW recorder',RAW).split('\n').map(x=>'<'+x).join('\n')}
CAM DC IN SOURCE|What is connected to DC IN of the camera extension module, when the camera module and recording module are apart.|DC POWER SUPPLY, BATTERY|DC POWER SUPPLY|${EXTM}
CAM BATTERY SETTINGS|Heading only: the lines below are for the battery of the camera extension module.
${batt('the battery of the camera extension module',EXTM,' It cannot be higher than FULL VOLT.',' It cannot be higher than NEAR END VOLT.')}
END ALARM|Sounds a warning when the battery is empty.|oo|ON
## FAN|Cooling fan.
FAN SPEED|REC AUTO slows the fan when recording starts. MATCH CODEC picks the speed that suits MAIN CODEC. ALWAYS FULL is always the top speed.|REC AUTO, MATCH CODEC, ALWAYS FULL|REC AUTO|With REC AUTO the fan still goes to full speed when the camera reaches a set temperature.
## GENLOCK|Locking the camera to another signal.
GENLOCK MODE|Runs on its own clock (INT) or follows the signal on GENLOCK IN (EXT).|INT, EXT|INT
H PHASE COARSE|Shifts the horizontal phase in large steps.|−100…100|0
@/101
H PHASE FINE|Shifts the horizontal phase in small steps.|−100…100|0
<SENSOR SYNCHRO|Keeps the sensors of two cameras in step, for example for 3D. MASTER puts the sync signal on SDI OUT1, SLAVE follows the master.|MASTER, SLAVE, OFF|OFF|SLAVE needs GENLOCK MODE on EXT.
## CONTROL DISPLAY|Screen of the control panel.
BRIGHTNESS|Brightness of the control panel.|−15…15|0
@107/
COLOR LEVEL|Colour strength on the control panel.|−15…15|0
CONTRAST|Contrast of the control panel.|−30…30|0
BACK LIGHT|Backlight: −1 is darker than normal, 1 is brighter.|−1, 0, 1|0
BUTTON LED|Lights the buttons of the control panel and the camera module.|oo|ON
STATUS|Shows the status texts over the camera picture on the control panel (VIEW button).|oo|ON
## CLOCK|Date, time and time zone.
CLOCK SETTING|Year (2014 to 2037), month, day, hour and minute of the built-in clock.
TIME ZONE|Time zone, from −12:00 to +13:00 in half hours. A change moves the clock along with it.|||+12:30 does not exist, +12:45 does.
DATE FORMAT|Order of year, month and day, also in the clip properties.|Y-M-D, M-D-Y, D-M-Y|Y-M-D
## INFORMATION|Running time, version and service functions.
OPERATION TIME|Shows how long the camera has run.
VERSION|Shows the firmware version, the product name and the serial number.
UPDATE|Updates the firmware.|||Only works with the update file on the SD card.
USB|Switches the camera to USB device mode.
TRACE LOG|Works with the running log of the camera and the SD card.
SENSOR TEMP|Shows the temperature around the image sensor.
## INITIALIZE|Back to the factory settings.
LOAD FACTORY DATA|Sets the menu back to the factory settings.|yn

# CAMERA SETTINGS|Picture settings and camera functions. The extended lines only show with Enhanced SW on.
## Enhanced|Switch for the extended menu.
Enhanced SW|ON shows the lines of the extended menu, for fine picture adjustment. OFF hides them.|oo|OFF|Always OFF when MAIN COLOR is ${HS?'V-Log':'V-Log or 3D LUT'}.
## FPS|Variable frame rate.
VFR SW|Turns variable frame rate on or off. With ON, no sound is recorded.|oo|OFF|Always ON when HIGH SPEED is ON.
FPS MODE|Picks the frame rate from up to 12 stored rates, or from all rates.|PRESET, VARIABLE|PRESET
PRESET VALUE|Picks one of the stored rates, up to 12. You store them on the control panel.||24fps
@/102
VARIABLE VALUE|Picks any rate the present SYSTEM MODE allows.||24fps
## WHITE|White balance.
AWB|Measures the white balance automatically.|ex|CANCEL
@108/
MODE|Picks the colour temperature from the stored values, or from the whole range.|PRESET, TEMP SHIFT|PRESET
PRESET VALUE|Picks one of up to 12 stored values. You store them on the control panel.|3200K+0GMg, 4300K+0GMg, 5600K+0GMg, 6300K+0GMg|3200K+0GMg|The manual writes the third one as 5600(5500)K.
TEMP SHIFT|Any colour temperature from 2300K to 15000K.||3200K
GMg|Balance between green (plus) and magenta (minus).|−10…10|0
!R GAIN|Red gain.|−200…200|0
!B GAIN|Blue gain.|−200…200|0
!AWB OFFSET|Keeps your R and B GAIN values after an automatic white balance (ON), or sets them back (OFF).|oo|OFF
!SHOCKLESS WHITE|How slowly the picture changes to another stored value: at once, or in about 1, 2 or 5 seconds.|OFF, 1, 2, 3|OFF
## BLACK|Black balance and black level.
!ABB|Measures the black balance automatically.|ex|CANCEL|Put the cap on the lens first.
!M.PED|Black level of the whole picture (master pedestal).|−100…100|0
!R PED|Black level of red.|−100…100|0
!G PED|Black level of green.|−100…100|0
!B PED|Black level of blue.|−100…100|0
!ABB OFFSET|Keeps your R, G and B PED values after an automatic black balance (ON), or sets them back (OFF).|oo|OFF
<!INITIAL ABB|Black balance that also initialises the sensor.|ex|CANCEL|Put the cap on the lens first. Only when HIGH SPEED is ON.
>## FLARE|Flare correction.
>!SW|Turns the flare correction on or off.|oo|OFF
>!R FLARE|Flare level of red.|−100…100|0
>!G FLARE|Flare level of green.|−100…100|0
>!B FLARE|Flare level of blue.|−100…100|0
<## NR|Noise reduction.
<ISO800|Noise reduction from ISO200 to ISO4000 (0 dB to 15 dB when you work in dB).|oo|OFF|Up to ISO2000 with HIGH SPEED on.
<ISO5000|Noise reduction from ISO5000 to ISO12800 (18 dB to 24 dB when you work in dB).|oo|OFF|ISO2500 to ISO6400 with HIGH SPEED on.
>#= NR|Noise reduction.|oo|OFF
@/103
## EI|Sensitivity (exposure index).
MODE|Works in ISO or in dB.|ISO, dB|ISO
@109/
<ISO SELECT|Only the two native values, or a range around one of them.|NATIVE ONLY, 800BASE, 5000BASE|NATIVE ONLY
<NATIVE ISO|Sensitivity when ISO SELECT is NATIVE ONLY.|800, 5000|800|400 and 2500 with HIGH SPEED on.
<800BASE ISO|Sensitivity when ISO SELECT is 800BASE.|200, 250, 320, 400, 500, 640, 800, 1000, 1250, 1600, 2000, 2500, 3200, 4000, 5000, 6400, 8000, 10000, 12800|800|Up to 6400 with HIGH SPEED on.
<5000BASE ISO|Sensitivity when ISO SELECT is 5000BASE.|1250, 1600, 2000, 2500, 3200, 4000, 5000, 6400, 8000, 10000, 12800|5000|Up to 6400 with HIGH SPEED on.
>SETTING(ISO)|Sensitivity when MODE is ISO.|640, 800, 1000, 1250, 1600, 2000, 2500, 3200, 4000, 5000, 6400, 8000, 10000, 12800|2500|640 to 2000 only when MAIN is V-Log or V-709.
SETTING(GAIN)|Gain when MODE is dB.|0dB, 3dB, 6dB, 9dB, 12dB, 15dB, 18dB, 21dB, 24dB|0dB
!GAIN OFFSET SW|Turns fine adjustment of the gain on, when you work in dB.|oo|OFF
!OFFSET LEVEL|Amount of the fine adjustment.|0.0dB…0.9dB (0.1 step)|0.0dB
## SHUTTER|Shutter.
SW|Turns the shutter on or off.|oo|ON
DISPLAY MODE|Shows the shutter as a time or as an opening angle.|sec, deg|deg
MODE|Picks the shutter from up to 12 stored values, or from the whole range.|PRESET, SYNCHRO|PRESET
SYNCHRO deg|Any angle from 1.0 to 358.0 degrees.||180.0
SYNCHRO sec|A shutter time from the whole range. The manual names 1/60 to 1/250; the slowest time depends on the frame rate.||1/48
PRESET VALUE deg|Picks one of up to 12 stored angles. You store them on the control panel.|11.5, 22.5, 45.0, 90.0, 120.0, 144.0, 172.8, 180.0, 270.0, 358.0|180.0
PRESET VALUE sec|Picks one of up to 12 stored times. You store them on the control panel.|1/60, 1/100, 1/120, 1/250, 1/500, 1/1000, 1/2000|1/60
## TEST SIG|Colour bars.
TEST SIG SEL|Sends colour bars instead of the camera picture.|OFF, BARS|OFF
COLOR BARS TYPE|SMPTE bars or full colour bars.|SMPTE, FULL|SMPTE
>## GAMMA|Gamma curve.
>STEP GAMMA|Master gamma.|0.35…0.90 (0.01 step)|0.45
>INITIAL GAMMA|Slope at the start of the gamma curve.|x4.0, x4.5, x5.0, x5.5|x4.5
>BLACK GAMMA|Gamma of the dark parts: −8 to −1 squeeze them, 1 to 8 stretch them.|−8, −7, −6, −5, −4, −3, −2, −1, OFF, 1, 2, 3, 4, 5, 6, 7, 8|OFF
>BLACK GAMMA RANGE|Highest level that BLACK GAMMA works on.|10%, 20%, 30%|10%
>## KNEE|Squeezes the bright parts so they are not lost.
>KNEE SW|Turns the knee on or off.|oo|OFF
>KNEE MODE|D RANGE: the slope sets the range that fits, whatever the knee point. PRESS: the slope sets how hard the signal is squeezed, so the range changes with the knee point.|D RANGE, PRESS|D RANGE
@/104
>KNEE POINT|Level where the knee starts.|75.0%…109.0% (0.5 step)|100.0%
>KNEE SLOPE|Slope above the knee point.|0…100|85
>F-REC DYNAMIC LVL|Range of the film recording gamma.|200%, 300%, 400%, 500%, 600%|600%
>F-REC BLACK STR LVL|Black stretch of the film recording gamma.|0%…30%|0%
>!DRS SW|Dynamic range stretcher: evens out very bright and dark parts.|oo|OFF
>!DRS TYPE|Works on the whole picture, or less on skin colours.|NORMAL, SKIN HOLD|NORMAL
>!DRS EFFECT DEPTH|How strong the stretcher works. Higher is stronger.|1…5|1
>## WHITE CLIP|Limits the brightest level.
>!SW|Turns the white clip on or off.|oo|OFF
>!LEVEL|Level where white is cut off.|90%…109%|109%
## DETAIL|Sharpening of edges.
!SW|Turns the detail function on or off.|oo|OFF|${HS?'':'Does not work with AVC-Intra4K-LT.'}
>!H.DTL LEVEL|Horizontal detail level.|0…63|12
>!H.DTL FREQ|Horizontal detail frequency.|0…31|18
>!DTL SOURCE|Mix of red, green and blue from which the detail is made.|(R+G)/2, (2G+R+B)/4, (3G+R)/4, R, G|(R+G)/2
>!V.DTL LEVEL|Vertical detail level.|0…63|8
>!V.DTL FREQ|Vertical detail frequency.|0…31|12
!CORING|How much of the smallest detail signal is left out.|0…60|1
>!GAIN(+)|Strength of the detail in the upward direction.|−31…31|0
>!GAIN(−)|Strength of the detail in the downward direction.|−31…31|0
>!CLIP|Limits the detail signal. Higher means more limiting.|0…63|0
!MASTER LEVEL|Strength of the detail signal.|−31…31|0
>!LDP SW|Level dependent detail: leaves the detail out of dark parts.|oo|OFF
>!LDP LEVEL|Brightness from which the level dependent function works. Higher is brighter.|1…5|1
>!DARK DTL SW|Turns the dark detail function on or off.|oo|OFF
@/105
>!DARK DTL LEVEL|Strength of the dark detail.|1…5|2
>!DARK DTL POINT|Level where the dark detail starts.|1…5|1
>!DARK DTL POINT(END)|Highest level where the dark detail works.|1…5|2
## SKIN DETAIL|Softer detail on skin tones.
!SW|Turns the skin tone detail on or off.|oo|OFF|${HS?'':'Does not work with AVC-Intra4K-LT.'}
@110/
!TABLE SELECT|Which skin tone tables are used.|A, B, C, A+B, A+C, B+C, A+B+C|A
!GET|Takes the colour in the centre of the picture as the skin tone.|ex
!ZEBRA SW|Shows a zebra pattern on the skin tone that is picked.|oo|OFF
!EFFECT LEVEL|How strong the effect is. Higher is stronger.|0…31|16
!DETECT TABLE|The table you look at and adjust.|A, B, C|A
!I CENTER|Centre of the picked colour area on the I axis.|0…255|35
!I WIDTH|Width of the picked colour area on the I axis, around I CENTER.|0…255|55
!Q WIDTH|Width of the picked colour area on the Q axis, around I CENTER.|0…127|22
!Q PHASE|Phase of the picked colour area with regard to the Q axis.|0…255|0
## MATRIX|Colour matrix.
!SW|Turns the matrix on or off.|oo|OFF
${['(R-G)_N','(R-G)_P','(R-B)_N','(R-B)_P','(G-R)_N','(G-R)_P','(G-B)_N','(G-B)_P','(B-R)_N','(B-R)_P','(B-G)_N','(B-G)_P'].map(n=>(n=='(B-G)_P'?'@/106\n':'')+'!'+n+`|Adjusts this part of the linear matrix.|−127…127|0`).join('\n')}
## COLOR CORRECTION|Saturation and hue of 12 colours.
!SW|Turns the colour correction on or off.|oo|OFF
${(()=>{const C=[['R','red'],['Mg','magenta'],['B','blue'],['Cy','cyan'],['G','green'],['Yl','yellow']],o=[];C.forEach(([k,n],i)=>{const [q,m]=C[(i+1)%6];[[k,n],[k+'-'+q,`the colours between ${n} and ${m}`]].forEach(([a,t])=>{if(a=='R-Mg')o.push('@111/');if(a=='Yl-R')o.push('@/107');o.push(`!${a} (SAT)|Saturation of ${t}.|−63…63|0`,`!${a} (PHASE)|Hue of ${t}.|−63…63|0`)})});return o.join('\n')})()}
## SKIN CORRECTION|Fine adjustment of colours near skin tones.
!SKIN AREA SW|Turns this adjustment on or off.|oo|OFF
!SKIN AREA HUE|Hue of colours near skin tones.|−63…63|0
@112/
!SKIN AREA TONE|Tone of colours near skin tones.|−63…63|0
## EXT.FUNC|Extra functions.
>!HI-COLOR SW|Keeps the colour in very bright parts.|oo|OFF
>!HI-COLOR LVL|How much colour stays in very bright parts.|1…32|32
>CAC|Corrects colour fringes of the lens (chromatic aberration compensation).|oo|ON
FOCUS DISP|Unit of the focus distance.|Meter, Feet|Feet
## LENS SETTING|${HS?'Automatic iris.':'Automatic iris and lens type.'}
!A.IRIS TYPE|Where the speed of the automatic iris is set: on the lens or in this menu.|LENS, CAM|LENS
!A.IRIS LEVEL EFFECT|Level the automatic iris aims for.|0…100|30
!A.IRIS SPEED|Speed of the automatic iris when A.IRIS TYPE is CAM.|1…20|10
!A.IRIS WINDOW|Part of the picture that is measured: near the centre, near the bottom, or a spot in the centre.|NORMAL1, NORMAL2, CENTER|NORMAL1
!A.IRIS PEAK/AVE|How much the peaks count in the measurement.|0…100|30
<LENS CONNECT TYPE|How the camera talks to the lens: the Lens Data System, the 12-pin connector, cooke/i, or not at all.|LDS, B4, Cooke-i, OFF|OFF|LDS does not support the ULTRA PRIME lens.
>## WHITE SHADING|Corrects colour differences across the picture.
>!WHITE SHADING SW|Turns the white shading correction on or off.|oo|OFF
>!WHITE SHADING CHANNEL SEL|Colour that is corrected.|R, G, B|R
>!H.SAW|Correction from left to right, as a slope.|−255…255|0
>!H.PARA|Correction from left to right, as a curve.|−255…255|0
>!V.SAW|Correction from top to bottom, as a slope.|−255…255|0
>!V.PARA|Correction from top to bottom, as a curve.|−255…255|0

# REC SETTINGS|Recording: file names, special recording functions, time code, metadata and what is drawn into the sub recording.
#= FILE NAME STYLE|Way the files are named: camera index and reel number (CINE), or the P2 way.|CINE, P2|CINE
@/108
## REC FUNCTION|Special ways of recording.
REC MODE|Normal, interval (short recordings at a fixed interval) or one-shot (a fixed length at each press of REC).|NORMAL, INTERVAL, ONE SHOT|NORMAL|Always NORMAL with variable frame rate on.
REC TIME|Length of one one-shot recording, from 00s01f to 59s23f.||00s01f|The last frame number depends on the frequency.
INTERVAL TIME|Time between recordings in interval recording, from 0h00min00s02f to 1h00min00s00f.||0h05min00s00f
START DELAY|Wait before an interval or one-shot recording starts.|0s…10s|0s
PRE REC MODE|Also records the few seconds before you press REC.|oo|OFF|Always OFF with INTERVAL or ONE SHOT.
#= FILE SPLIT|Splits recordings over 4 GB into pieces of 4 GB, or keeps one file.|ONE FILE, SPLIT|ONE FILE|Works for codecs in OP-1b format. With an OP-Atom main codec the sub codec is always split. ProRes is always one file.
@113/
## TC|Time code and user bits.
SET TC|Start value of the time code: hours, minutes, seconds and frames.||00
SET UB|User bits, each pair from 00 to FF.||00|Only when UB MODE is USER.
TC/UB/Dur.|Shows the time code, the user bits or the duration.|TC, UB, Dur.|TC
FREE/REC RUN|The time code always runs, or only while recording.|FREE RUN, REC RUN|FREE RUN|Always REC RUN with variable frame rate on.
DF/NDF|Drop frame or non-drop frame counting.|DF, NDF|NDF|Only with 59.94i, 59.94p and 29.97p.
UB MODE|What the user bits hold: frame rate information, your own value, the user bits from TC IN/OUT, the time${HS?' or the date':', the date, or the camera index and reel number'}.|FRAME RATE, USER, EXT INPUT, TIME, DATE${HS?'':', USER CLIP NAME (TYPE3)'}|FRAME RATE
TC IN/OUT SEL|Uses the TC IN/OUT connector as input or as output.|TC IN, TC OUT|TC IN
TC OUT|Time code that is sent out.|TCG, TCG/TCR|TCG
TC OUT REF|Which signal the time code output keeps step with.|RECORDING, SDI OUT|RECORDING
## REC METADATA|Extra information stored with a clip.
LOAD|Loads a metadata file from the SD card.
@/109
RECORD|Adds the loaded metadata to the recordings.|oo|OFF
USER CLIP NAME|What goes into the user clip name. TYPE3 is the camera index and reel number. With RECORD on, TYPE1 is the loaded text and TYPE2 adds a counter. With RECORD off, TYPE1 is the global clip ID and TYPE2 the clip name.|TYPE1, TYPE2, TYPE3|TYPE3|${HS?'':'Always TYPE3 with the V-RAW recorder connected.'}
CAM INDEX|Camera letter for TYPE3.|A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z|A
NEXT REEL COUNT|Reel number for TYPE3.|001…999|001|A card that already has a reel number keeps it.
COUNTER RESET|Sets the counter of TYPE2 back.
PROPERTY|Shows the loaded metadata. You cannot change it here.
## REC BEEP SOUND|Beep when recording starts or stops.
MODE|When the beep sounds.|OFF, START, STOP, START & STOP|OFF|With START & STOP, the beep at the stop is 1.5 times as long.
@114/
VOLUME|Volume of the beep.|${PH}|MEDIUM
#= WINDOW BURN SW|Draws text into the recording of the sub recorder.|oo|OFF
## WINDOW BURN SETTINGS|What text goes where.
${[['UPPER LEFT','top left'],['UPPER CENTER','top centre'],['UPPER RIGHT','top right'],['LOWER LEFT','bottom left'],['LOWER CENTER','bottom centre']].map(([n,w])=>`${n}|Text at the ${w}.|${BURN}|NONE`).join('\n')}
LOWER RIGHT|Text at the bottom right. Only this place can show the time code.|${BURN}, TC|NONE
${[1,2,3].map(i=>`CUSTOM BURN DATA${i}|Your own text number ${i}, up to 20 characters. Empty from the factory.`).join('\n')}
@/110
#= WATER MARK SW|Draws a see-through text into the recording of the sub recorder.|oo|OFF
## WATER MARK SETTINGS|Text and place of the water mark.
MARK POSITION|Place of the water mark.|UPPER LEFT, UPPER CENTER, UPPER RIGHT, CENTER LEFT, CENTER, CENTER RIGHT, LOWER LEFT, LOWER CENTER, LOWER RIGHT|CENTER
MARK LEVEL|How see-through the water mark is. 0% is solid.|0%, 25%, 50%, 75%|0%
CHAR EDIT|Text of the water mark, up to 32 characters. Empty from the factory.
CHAR SIZE|Size of the text.|SMALL, LARGE|LARGE
#= FRAME MARK SW|Draws a frame mark into the recording of the sub recorder.|oo|OFF
## FRAME MARK SETTINGS|Shape of the frame mark.
FRAME ASPECT|Shape of the frame mark.|${ASP}|2.39:1
<- CUSTOM ASPECT|Shape when FRAME ASPECT is CUSTOM.|0.01:1…2.99:1|2.39:1
FRAME LEVEL|How see-through the area outside the frame is. 0% is solid black.|0%, 25%, 50%, 75%|0%

# AUDIO SETTINGS|Sound inputs, levels and monitoring.
@115/
#= AUDIO RECORD|Records sound with the picture.|oo|ON|With OFF there is no sound track in the editing software.
## AUDIO INPUT|What is connected and which input goes to which channel.
AES/EBU IN|Records the digital sound on AUDIO IN 1 and 2 in four channels.|oo|OFF|With ON you cannot choose analogue inputs or set the level.
FRONT MIC POWER|Power for the front microphone (phantom power).|oo|ON
FRONT MIC LEVEL|Level of the front microphone.|−40dB, −50dB|−40dB
REAR1 MIC POWER|Power for a microphone on AUDIO IN 1 (phantom power).|oo|OFF
REAR2 MIC POWER|Power for a microphone on AUDIO IN 2 (phantom power).|oo|OFF
REAR MIC LEVEL|Level of the microphones on AUDIO IN 1 and 2.|−40dB, −50dB, −60dB|−60dB
REAR LINE LEVEL|Line level on AUDIO IN 1 and 2.|4dB, 0dB, −3dB|4dB
${MICS.map(([n,w])=>`${n} MIC LOWCUT|Takes low rumble out of ${w}.|oo|OFF`).join('\n')}
@/111
CH IN SEL|Which inputs go to channels 1 and 2, and which to 3 and 4.|1t2FRONT 3t4REAR, 1t2REAR 3t4FRONT|1t2FRONT 3t4REAR
TEST TONE|Sends a test tone while the colour bars are shown.|oo|ON
## AUDIO LEVEL|Recording levels.
${MICS.map(([n,w])=>`${n} LEVEL|Level of ${w} automatic or by hand.|AUTO, MANUAL|AUTO`).join('\n')}
${MICS.map(([n,w])=>(n=='REAR1'?'@116/\n':'')+`${n} VOL|Recording level of ${w}.|0…100|70|Only when ${n} LEVEL is MANUAL.`).join('\n')}
${MICS.map(([n,w])=>`${n} LIMITER|Holds back loud peaks on ${w}.|oo|OFF`).join('\n')}
HEADROOM|Room above the standard level.|18dB, 20dB|20dB
## AUDIO OUTPUT|Headphones and warning sound.
MONITOR SEL1|Channels you hear on PHONES.|CH1/2, CH3/4|CH1/2
MONITOR SEL2|One channel, stereo or a mix on PHONES.|MONO CH1, MONO CH2, STEREO CH1/2, MIX CH1/2, MONO CH3, MONO CH4, STEREO CH3/4, MIX CH3/4|STEREO CH1/2|The choices follow MONITOR SEL1.
MONITOR DELAY|Delays the sound on PHONES so that it matches the picture on a monitor.|oo|OFF
MONITOR VOL|Volume of PHONES.|0…100|70
ALARM|Volume of the warning sound on PHONES.|${PH}, OFF|MEDIUM

@/112
# OUTPUT SETTINGS|What the video outputs carry and show.
## SDI OUT|The SDI OUT1 to SDI OUT4 connectors.
P to PsF|Sends a progressive picture as PsF.|oo|OFF|${HS?'Only at 1920×1080 with 23.98p, 25.00p or 29.97p.':'Only at 2048×1080 or 1920×1080 with a low progressive frequency (the manual lists 23.98p, 24.00p and 25.00p). With variable frame rate on also only with ProRes 4444 XQ or ProRes 4444.'}
<4K OUT TYPE|How a 4K picture is spread over the four connectors: four quarters (SQUARE) or two-sample interleave.|SQUARE, 2 SAMPLE INT|SQUARE
3G-SDI OUT|3G-SDI method: Level A or Level B (DL).|LEVEL-A, LEVEL-B|LEVEL-B
SDI REC REMOTE|Starts and stops an outside recorder on the SDI and monitor outputs together with the camera.|oo|OFF|Works on MON OUT2 only when MON OUT2 SIGNAL SEL is MON OUT1.
@117/
## MON OUT|The MON OUT1 and MON OUT2 connectors.
<MON OUT FORMAT|Signal on the monitor outputs. The choices depend on FREQUENCY and MAIN CODEC; 4:4:4 codecs only leave PsF.|1920/23.98PsF, 1920 over 59.94p, 1920 over 59.94i, 1920/24PsF, 1920 over 60p, 1920 over 60i, 1920/25PsF, 1920 over 50p, 1920/29.97PsF, 1920/50p, 1920/50i, 1920/59.94p, 1920/59.94i|1920/23.98PsF
>MON OUT FORMAT|Signal on the monitor outputs: 1920 "over" a p or i frequency, 1920 PsF, 1080i or 720p. SYSTEM MODE decides which ones you can pick and may change the choice.||1920p over 60p
3G-SDI OUT|3G-SDI method: Level A or Level B (DL).|LEVEL-A, LEVEL-B|LEVEL-B
MON OUT2 SIGNAL SEL|MON OUT2 carries the same as VF SDI (as 1080p or 1080i) or the same as MON OUT1.|VF SDI (1080p), VF SDI (1080i), MON OUT1|VF SDI (1080p)
MON OUT1 STATUS|Shows the status texts on MON OUT1.|oo|OFF
MON OUT2 STATUS|Shows the status texts on MON OUT2.|oo|OFF
MENU DISP|Shows the menu on the monitor outputs.|oo|ON
PLAY DISP & CTRL|Shows the PLAY screen on the monitor outputs.|oo|OFF
## VF OUT|The VF and VF SDI connectors.
VF SDI OUT FORMAT|Signal on VF SDI.|1080P, 1080i|1080P
PLAYBACK VF IMAGE|What the viewfinder shows during playback: the clip or the camera.|PLAYBACK, CAMERA|PLAYBACK
<SURROUND VIEW SW|Shows a bit of the picture outside the recorded area in the viewfinder.|oo|OFF
<SURROUND VIEW AREA|Which area is used for the surround view.|UPPER (NORMAL), LOWER|UPPER (NORMAL)|With LOWER the recorded picture moves about 396 µm up from the centre of the lens. Mind this with a zoom lens.
<SURROUND VIEW LINE SW|Draws a line around the recorded area.|oo|ON
@118/
<SURROUND VIEW COLOR|Colour of that line.|${COL}|WHITE
<SURROUND VIEW LEVEL|Level of the area outside.|OFF, 75%, 50%, 25%|OFF
SMOOTH MODE|Makes the picture in the viewfinder smoother, for example at 24P with a half shutter.|oo|OFF
## MON OUT INDICATOR|Information over the picture on the monitor outputs.
${oo(I1.slice(0,3))}
@/113
${oo(I1.slice(3))}
${TC}
${oo(I2)}
${oo([['CLIP NAME','the clip name']])}
@119/
${T3}
${RC}
## MON OUT MARKER|Marker lines on the monitor outputs and the control panel.
MON OUT1 SW|Shows the markers on MON OUT1.|oo|OFF
MON OUT2 SW|Shows the markers on MON OUT2.|oo|ON
LCD SW|Shows the markers on the control panel.|oo|ON
@/114
PB MARKER SW|Also shows the markers during playback.|oo|OFF
MARKER & CHAR LVL|Brightness of the markers and texts.|50%…100% (10 step)|70%|Works on the frame marker only when FRAME COLOR is WHITE.
${CEN}
@120/
## VF INDICATOR|Information over the picture in the viewfinder.
INDICATOR SW|Shows the chosen items (ON) or hides them all (OFF).|oo|ON
${oo(I1.slice(0,5))}
@/115
${oo(I1.slice(5))}
${TC}
${oo(I2)}
REC TALLY|How recording is shown: a red lamp, a green lamp or the text REC.|RED, GREEN, CHAR|RED
${oo([['CLIP NAME','the clip name']],'OFF')}
@121/
${T3}
INDICATOR OUT SEL|Which connector carries these items.|${OUT}|VF & VF SDI
${RC}
## VF MARKER|Marker lines in the viewfinder.
MARKER SW|Shows the markers on VF and VF SDI.|oo|ON
PB MARKER SW|Also shows the markers during playback.|oo|OFF
@/116
MARKER & CHAR LVL|Brightness of the markers and texts.|50%, 60%, 70%|50%|Works on the marker only when its colour is WHITE.
${CEN}
MARKER OUT SEL|Which connector carries the markers.|${OUT}|VF & VF SDI
@122/
## VF FOCUS ASSIST|Aids for focusing in the viewfinder.
EXPAND SW|Turns the enlarged view on or off.|oo|OFF
- POS|Place in the picture that is enlarged.|0…8|4
- VALUE|Enlargement.|x2, x3, x4|x2
- MODE|The enlarged view goes off after ten seconds, stays on, or stays until you record.|10SEC, HOLD, UNTIL REC|10SEC
IN COLOR/SQ./MONO SW|Main switch for the aids below: peaking, focus squares and black and white.|oo|OFF
- FOCUS IN COLOR SW|Colours the sharp edges (peaking).|oo|OFF
-- PEAKING VALUE|Strength of the peaking.|LOW, MID, HIGH|MID
@/117
-- COLOR SEL|Colour of the peaking.|RED, GREEN, WHITE|RED
- FOCUS SQUARES SW|Shows squares that tell how sharp each part is.|oo|OFF
- MONO SW|Makes the picture black and white while IN COLOR/SQ./MONO SW is on.|oo|OFF
FOCUS BAR SW|Shows a bar that tells how sharp the picture is.|oo|ON
IN COLOR/SQ./MONO OUT SEL|Which connector carries these aids.|${OUT}|VF & VF SDI
FOCUS BAR OUT SEL|Which connector carries the focus bar.|${OUT}|VF & VF SDI
## VF EI ASSIST|Aids for the exposure in the viewfinder.
ZEBRA SW|Shows zebra stripes on bright parts.|oo|OFF
ZEBRA1 DETECT|Level for zebra pattern 1.|0%…109%|80%
ZEBRA2 DETECT|Level for zebra pattern 2.|0%…109%|100%
ZEBRA2 MODE|Turns zebra pattern 2 on or off, or sets it to SPOT.|ON, SPOT, OFF|OFF
ZEBRA OUT SEL|Which connector carries the zebra.|${OUT}|VF & VF SDI
WFM SW|Shows the waveform monitor.|oo|OFF
- TYPE|Waveform of the brightness only, or of brightness and the three colours.|Y, YGBR|Y
- TRANSPARENCE|How see-through the waveform is.|0%, 25%, 50%, 75%|50%
Y GET SW|Measures the brightness of a spot in the picture.|oo|OFF|The user box does not work while this is ON.
- UNIT|Shows the measurement in stops or in percent.|STOP, %|STOP|Can be chosen when MAIN COLOR is V-Log${HS?'':' or V-709'}.
@123/
- AREA SIZE|Size of the measured spot.|S, M, L|M
FALSE COLOR SW|Shows the exposure as colours.|oo|OFF
<FALSE COLOR SEL|Kind of false colour.|FALSE, EL ZONE|FALSE|EL ZONE only when MAIN COLOR is V-Log or V-709.
WFM OUT SEL|Which connector carries the waveform.|${OUT}|VF & VF SDI
FALSE COLOR OUT SEL|Which connector carries the false colours.|${OUT}|VF & VF SDI

# FILE|${HS?'Files on the SD card: lens correction data and settings.':'Settings files on the SD card.'}
>## CAC FILE|Correction data for colour fringes of a lens.
>LOAD(SD CARD)|Loads a correction file from the SD card and stores it in the camera under a file number.
@/118
>LIST/DELETE|Shows the correction files in the camera and deletes them.
## SETUP FILE|Setup files on the SD card.
LOAD(SD CARD)|Loads a setup file from the SD card into the camera.
SAVE(SD CARD)|Writes the current settings over a setup file on the SD card.
SAVE AS(SD CARD)|Saves the current settings as a new setup file, with a file name or a title.

# PERIPHERAL|GPS and network.
#= GPS|Receives the position, stores it with the clip and sends it over SDI OUT.|oo|OFF
#= NETWORK SEL|Network connection: cable, wireless or off.|LAN, WLAN, OFF|OFF
## NETWORK FUNC|Who may connect.
USER ACCOUNT|User account for the network functions.
ACCOUNT LIST|Shows the accounts. Here you also add and delete them.
## LAN PROPERTY|Network settings for the LAN connector.
MAC ADDRESS|Shows the MAC address of the LAN connector. It cannot be changed.
DHCP|Gets the network settings automatically.|ENABLE, DISABLE|ENABLE|Not together with DHCP SERVER.
${net('')}
DHCP SERVER|Lets the camera give out addresses over the cable.|ENABLE, DISABLE|DISABLE|Not together with DHCP.
## WIRELESS PROPERTY|Settings of the wireless network.
MAC ADDRESS|Shows the MAC address of the wireless network. It cannot be changed.
TYPE|Connects a phone, tablet or computer straight to the camera (DIRECT), or connects the camera to an access point (INFRA).|DIRECT, INFRA|DIRECT
@124/
SSID INPUT MODE|Picks the access point from a list or lets you type its name.|SELECT, MANUAL|SELECT|Only with INFRA.
SSID|Shows the network name.||AU-VREC1
BAND|Radio band.|2.4GHz, 5GHz|2.4GHz
CHANNEL(2.4GHz)|Channel with DIRECT on 2.4 GHz.|AUTO, CH1, CH6, CH11|AUTO
CHANNEL(5GHz)|Channel with DIRECT on 5 GHz.|AUTO, CH36, CH40, CH44, CH48, CH100, CH104, CH108, CH112, CH116, CH132, CH136, CH140, CH149, CH153, CH157, CH161, CH165|AUTO|The channels depend on the wireless module.
@/119
ENCRYPTION|Encryption method.|WPA-TKIP, WPA-AES, WPA2-TKIP, WPA2-AES, NONE|WPA2-AES
ENCRYPT KEY|Key: 8 to 63 characters, or 64 hexadecimal digits.||01234567890123456789abcdef
DHCP|Gets the network settings automatically with INFRA.|ENABLE, DISABLE|ENABLE
${net(', or when DHCP finds none')}
DHCP SERVER|Lets the camera give out addresses with DIRECT.|ENABLE, DISABLE|ENABLE
## NETWORK TOOLS|Checks and reset.
STATUS DISPLAY|Shows the state of the network.
INITIALIZE|Sets the network back to the factory settings.
`;
/* ---- turn the text into menus: [{n,what,p,scr:[{n,what,p,one,items:[{n,what,opts,def,warn,p,ext}]}]}] ---- */
const M=[];let p=HS?97:102,m,s;
const item=(l,ext)=>{let [n,what,o='',d,warn]=l.split('|');o=o=='oo'?'ON, OFF':o=='yn'?'YES, NO':o=='ex'?'EXECUTE, CANCEL':o;return {n,what:what.trim(),opts:o,def:d||'',ext,warn:((ext?'Extended menu: this line only shows with Enhanced SW on. ':'')+(warn||'')).trim(),p}};
for(const raw of TXT.split('\n')){let l=raw.trim();if(!l)continue;
 if(l[0]=='@'){const q=l.slice(1).split('/')[HS?1:0];if(q)p=+q;continue}
 if(l[0]=='<'){if(HS)continue;l=l.slice(1)}else if(l[0]=='>'){if(!HS)continue;l=l.slice(1)}
 const ext=l[0]=='!';if(ext)l=l.slice(1);
 if(l.startsWith('# ')){const [n,w]=l.slice(2).split('|');M.push(m={n,what:w,p,scr:[]});s=null;continue}
 if(l.startsWith('#= ')){const it=item(l.slice(3));m.scr.push({n:it.n,what:it.what,p,one:true,items:[it]});continue}
 if(l.startsWith('## ')){const [n,w]=l.slice(3).split('|');m.scr.push(s={n,what:w||'',p,items:[]});continue}
 s.items.push(item(l,ext))}
window.V35_MENUS=M;
}

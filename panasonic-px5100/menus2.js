/* Panasonic AJ-PX5100 menu, part 2 (manual p. 178-198), and the code that turns both texts into menus. See menus1.js for the way of writing. */
(()=>{
const {mark,box}=window.PX5_KIT,lp=(a,f)=>a.map(f).join('\n');
const NORM=' Fixed when RECORDING is not NORMAL or REC SIGNAL is SDI.';
const RATE='256Kbps, 512Kbps, 1Mbps, 1.5Mbps, 2.5Mbps, 3.5Mbps, 6Mbps, 9Mbps',CAMT='Used when the camera starts the stream (START TRIGGER at CAMERA).';
const INP='Set for each input: FRONT for the microphone on the camera, W.L. for the wireless receiver, REAR for the connectors at the back.';
const VR=' With CH3/4 at VR SELECT this line belongs to the channel in brackets.';
const fvr=(a,b)=>`FRONT VR CH${a}(CH${b})|For which input the F.AUDIO LEVEL dial at the front works on channel ${a}.|FRONT, W.L., REAR, ALL, OFF|OFF|${VR}`;
const near=(n,b,d)=>`${n}|The voltage that counts as almost empty for ${b}.|12.0V…15.0V|${d}|Only with MANUAL at BATTERY MODE.`;
const type=(t,f,n,x)=>`TYPE ${t} FULL|The voltage that counts as full for a TYPE ${t} battery.|13.0V…17.0V|${f}|${x}
TYPE ${t} NEAR END|The voltage that counts as almost empty for a TYPE ${t} battery.|11.0V…15.0V|${n}|${x}
TYPE ${t} END|The voltage that counts as empty for a TYPE ${t} battery.|11.0V…15.0V|12.5V|${x}`;
const stat=(n,w)=>`${n} NEAR END|The percentage that counts as almost empty for ${w}.|4%, 5%, 6%, 7%, 8%, 9%, 10%, 12%, 14%, 16%, 18%, 20%|5%|Without a percentage from the battery, the camera uses the voltage of TYPE A.
${n} END|The percentage that counts as empty for ${w}.|1%…10%|1%|Without a percentage from the battery, the camera uses the voltage of TYPE A.`;
const ip=(c,srv)=>`IP ADDRESS|The address of the camera, when DHCP is off.||192.168.0.1
SUBNET MASK|The subnet mask, when DHCP is off.||255.255.255.0
DEFAULT GATEWAY|The gateway, when DHCP is off.||192.168.0.254
PRIMARY DNS|The first DNS server, when DHCP is off.||0.0.0.0
SECONDARY DNS|The second DNS server, when DHCP is off.||0.0.0.0
DHCP SERVER|Lets the camera hand out addresses to other devices${c}.|ed|${srv}`;
/* these groups are in the main menu and again in the OPTION MENU */
const FTP=`SETTING DATA|Takes the settings from the camera, or straight from the SD card.|INTERNAL, SD CARD|INTERNAL|With SD CARD, put the card in before you switch the camera on.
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
SAVE LOG (SD CARD)|Writes the last 1000 lines of the upload list to the SD card.`;
const STR=`START TRIGGER|Who starts the stream: the camera, or a receiver on the network.|CAMERA, RECEIVER|RECEIVER
SETTING DATA|Takes the settings from the camera, or straight from the SD card.|INTERNAL, SD CARD|INTERNAL|With SD CARD, put the card in before you switch the camera on.
SERVER ADDR.|The address of the device that receives the stream.|||${CAMT}
RTSP PORT|The RTSP port of the receiver.||554|${CAMT}
LOAD (SD CARD)|Reads the settings for the stream from the SD card.
SAVE (SD CARD)|Writes the settings for the stream to the SD card.
START|Starts or stops the stream from the camera.|oo||${CAMT}`;
const LANP=`MAC ADDRESS|Shows the hardware address of the LAN connector.
DHCP|Gets an address by itself.|ed|ENABLE|Cannot be on together with DHCP SERVER.
${ip(' on the wired network','DISABLE')}`;
const WLP=`MAC ADDRESS|Shows the hardware address of the wireless LAN.
TYPE|Connects straight to a phone, tablet or computer (DIRECT), or through an access point (INFRA).|DIRECT, INFRA|DIRECT
SSID INPUT MODE|Choose the access point from a list, or type its name.|SELECT, MANUAL|SELECT|Only with INFRA at TYPE.
SSID|The name of the network.||AJ-PX5100G
BAND|The radio band.|2.4GHz, 5GHz|2.4GHz
CHANNEL (2.4GHz)|The channel for DIRECT at 2.4GHz.|AUTO, CH1, CH6, CH11|AUTO
CHANNEL (5GHz)|The channel for DIRECT at 5GHz.|AUTO, CH36, CH40, CH44, CH48, CH149, CH153, CH157, CH161, CH165|AUTO|The list depends on the wireless module.
ENCRYPTION|The type of encryption.|WPA-TKIP, WPA-AES, WPA2-TKIP, WPA2-AES, NONE|WPA2-AES
ENCRYPT KEY|The key: 8 to 63 characters, or 64 hexadecimal digits.|||The factory key is printed in the manual, so set your own.
DHCP|Gets an address by itself, with INFRA at TYPE.|ed|ENABLE
${ip(', with DIRECT at TYPE','ENABLE')}`;
const G4=`APN|The access point name from your provider.
USER ID|The user name from your provider.
PASSWORD|The password from your provider.
DIAL NO.|The number to dial, from your provider.`;
const TOOLS=`LOG DISPLAY|Shows the log of the connection.
STATUS DISPLAY|Shows the state of the network.
INITIALIZE|Puts the network settings back to the factory settings.
PING|Tests the connection to an address.`;
const NET=`The way to the network: wireless, a 4G/LTE modem, or the LAN connector.|WLAN, 4G/LTE, LAN, OFF|OFF|The camera must restart after a change.`;
const CU=`CODEC USAGE|Makes a small proxy file next to the main recording, on the P2 card or also on the SD card, or a stream.|PROXY REC(P2), PROXY REC(P2&SD), STREAMING, OFF|OFF|Fixed at OFF with ONE FILE at FILE SPLIT.`;
const PRM=`PROXY REC MODE|The quality of the proxy file.|STD 2CH MP4, LOW 2CH MOV, HQ 2CH MOV, HQ 4CH MOV, SHQ 2CH MOV, AVC-G6 2CH MOV|STD 2CH MP4|This is the list for 1080. 720 has HQ 2CH MOV (the factory setting there), SHQ 2CH MOV and AVC-G6 2CH MOV. SD has STD 2CH MP4 and LOW 2CH MOV.`;
const SM=`STREAMING MODE|The quality of the stream.|LOW, HQ, AVC-G6, SHQ (QoS), AVC-G (QoS)|HQ`;
const TS=`TC SUPER|Puts the time code into the proxy picture, at the top or at the bottom.|UPPER, LOWER, OFF|OFF|Not with 720P and not with AVC-G6 2CH MOV.`;
const PD=`PROXY DISP|Shows information about the proxy recording. With OFF, warnings appear for three seconds.|oo|OFF|The same setting is in VF INDICATOR.`;
const QOS=`QoS MAX RATE|The highest data rate of the stream.|${RATE}|9Mbps|${CAMT} 9Mbps is not possible with SHQ (QoS).
QoS MIN RATE|The lowest data rate of the stream.|${RATE}|256Kbps|${CAMT}
STREAMING LATENCY|NORMAL for a steady stream, SHORT for less delay.|NORMAL, SHORT|NORMAL|${CAMT}`;
window.PX5_TXT.push(`
@178
# REC/PB|Recording and playback.
## REC FUNCTION|Special ways of recording.
RECORDING|Normal, one short cut at a time with pauses (INTERVAL), one short cut per press (ONE SHOT), or round and round over two cards (LOOP).|NORMAL, INTERVAL, ONE SHOT, LOOP|NORMAL|Only NORMAL with SDI at REC SIGNAL, or with AVC-G50 or AVC-G25.
HOLD|Remembers RECORDING after switching off.|oo|OFF
REC TIME|The length of one cut for INTERVAL and ONE SHOT, up to 59 seconds and 29 frames (24 frames at 50 Hz).||00s01frm
PAUSE TIME|The pause between two cuts for INTERVAL, up to almost 24 hours.||00h04min59s29frm|In a PAL region the factory setting is 00h04min59s24frm.
START DELAY|The wait after a press on REC for INTERVAL.|0s…10s|0s
ONE CLIP REC|Joins several recordings into one clip.|oo|OFF|${NORM} Not with SIMUL REC.
PRE REC|Also keeps the seconds before you press REC.|oo|OFF|${NORM}
PRE REC TIME|How many seconds before the press.|0s…8s|8s|With DV and DVCPRO it goes up to 15s.
SIMUL REC|Records the same on two cards.|oo|OFF|Not with ONE CLIP REC, with a proxy recording, or when RECORDING is not NORMAL.
@179
## REC/PB SETUP|Cards, files and lamps.
REC MEDIA|Records on P2 cards (slots 1 and 2) or on microP2 cards (slots 3 and 4).|P2, microP2|microP2|A card in the other slots is not used for recording.
FILE SPLIT|Cuts a long recording into files of 4 GB (SPLIT) or 128 seconds (SHORT SPLIT), or keeps one file (ONE FILE, for AVC-LongG on microP2 cards above 32 GB).|ONE FILE, SPLIT, SHORT SPLIT|SPLIT|A clip in one file cannot be copied to a P2 card, a 32 GB microP2 card or a storage device.
START TEXT MEMO|Adds a text memo at the start of each recording.|oo|OFF|Only with NORMAL at RECORDING.
P.ON REC SLOT SEL|After switching on: the slot that was used last, or slot 1 (or 3).|HOLD, SLOT 1/3|HOLD
REC START|Lets REC start during playback too (ALL).|ALL, NORMAL|NORMAL
REC TALLY|How the camera shows that it records: red lamps, a green lamp, or the word REC in the viewfinder.|RED, GREEN, CHAR|RED|With GREEN and CHAR the front, back and rear tally lamps stay dark.
ACCESS LED|The lamps at the P2 cards.|oo|ON
SEEK POS SEL|Where the FF and REW buttons jump to during a pause: the start of a clip, or also a text memo.|CLIP, CLIP&TEXT MEMO|CLIP
@180
## DUAL CODEC SETUP|A small proxy file next to the main recording, or a stream.
${CU}
${PRM}
${SM}
${TS}
${PD}
${QOS}
@181
## TC/UB|Time code and user bits.
UBG MODE|What goes into the user bits: your own value, the time, the date, the value at TC IN (EXT), the time code, camera data, or the value that goes on from the card (REGEN).|USER, TIME, DATE, EXT, TCG, FRAME RATE, REGEN|USER
VITC UBG MODE|The same for the user bits in the VITC.|USER/EXT, TIME, DATE, TCG, FRAME RATE, REGEN|USER/EXT|Not shown at 720P. FRAME RATE is used there.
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
@182
INITIALIZE|Clears all loaded data.
PROPERTY|Shows the loaded data, so that you can correct it.|||Only while the thumbnail screen is open.
LANGUAGE|The language for these data.|ENGLISH, JAPANESE|JAPANESE|Only shown with NTSC (J) at AREA SELECT.
# I/F SETUP|Outputs, inputs, audio, network, LCD monitor and battery.
## OUTPUT SEL|What comes out of the connectors.
OUTPUT ITEM|The text over the outgoing picture: only the menu, the time code, or everything from the viewfinder.|MENU ONLY, TC, STATUS|MENU ONLY
SDI OUT1|Output at SDI OUT1.|oo|ON
SDI OUT1 MODE|During playback, SDI OUT1 gives the clip (MEM) or still the camera (CAM).|MEM, CAM|MEM
SDI OUT1 CHAR|Text over the picture at SDI OUT1.|oo|OFF
SDI OUT2|Output at SDI OUT2.|oo|OFF
SDI OUT2 HDR|High dynamic range at SDI OUT2.|oo||Only with HLG at GAMMA MODE SEL. The manual gives no factory setting.
VIDEO OUT|Output at VIDEO OUT.|oo|OFF
SDI2/HDMI OUT|The same format as the camera, or a smaller SD picture.|SYSTEM MODE, DOWNCON|SYSTEM MODE
1080P SDI2/HDMI OUT|At 1080P: leaves the output progressive, or turns it into 1080i.|1080P, 1080i|1080P|Not used with DOWNCON at SDI2/HDMI OUT.
3G-SDI OUT|The type of 3G-SDI at 1080P.|LEVEL-A, LEVEL-B|LEVEL-B
MONITOR OUT MODE|During playback, the monitor outputs give the clip (MEM) or still the camera (CAM).|MEM, CAM|MEM
@183
MONITOR OUT ZEBRA|Zebra at SDI OUT2, HDMI OUT and VIDEO OUT.|oo|OFF
SDI EDH|Adds an error check to SD SDI.|oo|ON
HDSDI REMOTE|Lets REC on the camera also start a recorder at SDI OUT1 or SDI OUT2.|oo|OFF|Not with interval, one-shot and loop recording.
THUMBNAIL OUT|Sends the thumbnail screen to the outputs too.|oo|OFF
## SDI OUT1 MARKER|Markers in the picture at SDI OUT1.
MARKER SW|All these markers on or off.|oo|OFF
${mark}
${box('at SDI OUT1')}
@184
## MONI OUT MARKER|Markers in the picture at SDI OUT2, HDMI OUT and VIDEO OUT.
${mark}
${box('at the monitor outputs')}
## DOWNCON SETTING|The smaller SD picture.
DOWNCON MODE|Fits a wide picture into 4:3: cut the sides, bars above and below, or squeeze.|SIDE CROP, LETTER BOX, SQUEEZE|SQUEEZE
DETAIL|Extra sharpening for this picture.|oo|ON
H.DTL LEVEL|Strength of that sharpening from left to right.|0…31|8
V.DTL LEVEL|Strength of that sharpening from top to bottom.|0…31|4
DTL CORING|Keeps noise out of that sharpening.|0…15|1
H.DTL FREQ.|How fine the detail is that gets sharpened.|2.5MHz, 3MHz, 3.5MHz, 4MHz, 4.5MHz|3.5MHz
@185
2D LPF|A filter against false colours in fine patterns.|oo|OFF
## GENLOCK|Running in step with other equipment.
GENLOCK|The clock of the camera itself, the signal at GENLOCK IN, or the signal at SDI IN.|INT, GL IN, SDI IN|INT|With SDI at REC SIGNAL the camera always follows SDI IN.
GL PHASE|Which output runs in step with GENLOCK IN: HD SDI, or the smaller SD picture. The two are about 90 lines apart.|HD SDI, COMPOSITE|HD SDI|Not shown in SD mode.
H PHASE COARSE|Large horizontal timing steps.|−100…100|0
H PHASE FINE|Small horizontal timing steps.|−100…100|0
## MIC/AUDIO|Microphones, levels and monitoring.
VR SELECT|Which pair of channels the audio dials work on. The other pair is automatic, or set in this menu.|CH1/2, CH3/4|CH1/2
${fvr(1,3)}
${fvr(2,4)}
AUTO LVL CH3(CH1)|Automatic level for channel 3.|oo|ON|${VR}
@186
AUTO LVL CH4(CH2)|Automatic level for channel 4.|oo|ON|${VR}
LVL CONTROL CH3(CH1)|The level of channel 3, when its automatic level is off.|0…100|70|${VR}
LVL CONTROL CH4(CH2)|The level of channel 4, when its automatic level is off.|0…100|70|${VR}
${lp([1,2,3,4],i=>`MIC LOWCUT CH${i}|Cuts rumble and wind on channel ${i}, for one kind of input.|FRONT, W.L., REAR, OFF|OFF|${INP}`)}
${lp([1,2,3,4],i=>`LIMITER CH${i}|Limits loud peaks on channel ${i}.|oo|OFF|Not while the level is automatic.`)}
TEST TONE|A tone with the colour bars: on all channels if CH1 is at FRONT (NORMAL), always, or on each of channels 1 and 2 that is at FRONT (CHSEL).|NORMAL, ALWAYS, CHSEL, OFF|NORMAL
FRONT MIC POWER|Phantom power for the microphone at MIC IN.|oo|ON
REAR MIC POWER|Phantom power for the microphones at the back.|oo|ON|With OFF there is no power, also not with the switch at +48V.
MONITOR SELECT|What ST on the MONITOR SELECT switch gives: stereo, or both channels mixed.|STEREO, MIX|STEREO
@187
FRONT MIC LEVEL|The input level of MIC IN.|−40dB, −50dB|−40dB
REAR MIC CH1/3 LVL|The input level of a microphone at AUDIO IN CH1/3.|−50dB, −60dB|−60dB
REAR MIC CH2/4 LVL|The input level of a microphone at AUDIO IN CH2/4.|−50dB, −60dB|−60dB
REAR LINE IN LVL|The line level of the inputs at the back.|−3dB, 0dB, 4dB|4dB|In a PAL region the factory setting is 0dB.
AUDIO OUT LVL|The level at AUDIO OUT.|−3dB, 0dB, 4dB|4dB|In a PAL region the factory setting is 0dB.
HEADROOM|The room above the standard level.|18dB, 20dB|20dB|In a PAL region the factory setting is 18dB.
WIRELESS WARN|Warns when the wireless microphone has bad reception.|oo|OFF
WIRELESS TYPE|A wireless receiver with one or two channels.|SINGLE, DUAL|SINGLE
## USB/LAN|USB, network, upload and streaming.
USB MODE SELECT|What USB is for: a storage device at the camera, or the camera as a card reader on a computer.|STORAGE, DEVICE|STORAGE|Fixed while USB MODE is ON.
USB MODE|Starts the chosen USB mode.|oo|OFF|Always OFF after switching on. As a card reader the menu does not open: press EXIT to leave.
NETWORK SEL|${NET}
- NETWORK FUNC|What a computer or tablet on the network may do.
HTTP SERVER|Shows clips in a web browser, with or without control of recording and time code.|BROWSE, BROWSE (+CTRL), DISABLE|DISABLE
PLAYLIST|The playlist edit mode.|oo|OFF
IP REMOTE|Lets the remote operation panel AK-HRP200G work over the network.|ed|DISABLE|The REMOTE connector then does not work.
USER ACCOUNT|The name of the user account.
ACCOUNT LIST|Shows the accounts. Here you add and delete them, or change a password.
@188
- FTP CLIENT SERVICE|Sending clips to a server.
${FTP}
- STREAMING SETTING|Live video over the network.
${STR}
- LAN PROPERTY|The LAN connector.
${LANP.replace('DHCP SERVER|','@189\nDHCP SERVER|')}
- WIRELESS PROPERTY|The wireless module.
${WLP}
- 4G/LTE PROPERTY|A 4G/LTE modem.
${G4}
- NETWORK TOOLS|Checks for the connection.
${TOOLS}
- .
@190
## LCD MONITOR|The screen on the side of the camera.
BACKLIGHT|The brightness of the light behind the screen.|−3, −2, −1, 0, 1|0
BRIGHTNESS|The brightness of the picture.|−15…15|0
COLOR LEVEL|The colour of the picture.|−15…15|0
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
@191
CARD NEAR END ALARM|A sound when the P2 card is almost full.|oo|OFF
CARD NEAR END TIME|How long before the end the card warning comes.|2min, 3min|2min
CARD END ALARM|A sound when the P2 card is full.|oo|ON
CARD REMAIN/Seg|How much time one block of the card bar stands for.|3min/Seg, 5min/Seg|3min/Seg
## BATTERY SETTING|The voltages that count as full, almost empty and empty.
BATTERY MODE|Automatic, or your own values below.|AUTO, MANUAL|AUTO
${near('HYTRON140 NEAR END','HYTRON140','13.1V')}
${near('DIONIC 90 NEAR END','DIONIC90','13.7V')}
${near('ENDURA10 NEAR END','ENDURA10','13.4V')}
${near('PAG L96e NEAR END','PAG L96e','13.0V')}
${type('A','15.6V','13.2V','From the factory it fits the IDX ENDURA ELITE.')}
${type('B','15.9V','12.9V','From the factory it fits the Anton/Bauer DIONIC HC.')}
@192
${type('C','15.9V','13.2V','')}
${stat('BATT STAT','a battery that sends its charge')}
${stat('ENDURA STAT','an IDX ENDURA battery that sends its charge')}
# FILE|Saving and loading settings. Not available while the thumbnail screen is open or during playback.
## SETUP DATA (SD CARD)|Menu settings on an SD card.
LOAD|Reads a settings file from the card.
SAVE|Writes over a file that is already on the card.
SAVE AS|Writes a new file with its own name and title.
## SETUP DATA SELECT|Which parts of the menu go into a settings file.
@193
${lp([['SYSTEM','the SYSTEM menu','OFF'],['CAMERA ID','the camera ID','OFF'],['USER MENU SEL','the choice for the USER MENU','ON'],['PAINT(LEVEL)','the values in the PAINT menu','ON'],['PAINT([S]SELECT)','the lines with [S] in the PAINT menu','ON'],['VF','the VF menu','ON'],['CAMERA','the CAMERA menu','ON'],['REC/PB','the REC/PB menu','ON'],['CLIP','the CLIP menu','ON'],['I/F SETUP','the I/F SETUP menu','ON'],['MAINTENANCE','the MAINTENANCE menu','ON'],['OPTION MENU','the OPTION MENU','OFF']],([n,w,d])=>`${n}|Takes ${w} along.|✔, no ✔|${d=='ON'?'✔':'no ✔'}`)}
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
@194
## .
FORMAT SD CARD|Erases the SD card.
LOAD USER DATA|Loads the settings that you kept with SAVE USER DATA.
## INITIALIZE|Back to a known set of settings.
LOAD FACTORY DATA|Puts all menus back to the factory settings.|||Scene files, user data, lens files and black shading data stay.
SAVE USER DATA|Keeps the current settings in the camera as your own set.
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
${lp(['R','G','B'],c=>lp(['H SAW','H PARA','V SAW','V PARA'],s=>`${c} ${s}|White shading of ${{R:'red',G:'green',B:'blue'}[c]}: the ${s.slice(2)=='SAW'?'sawtooth':'parabola'} shape ${s[0]=='H'?'across':'up and down'} the picture.|−255…255|0`))}
@195
## LENS FILE ADJ.|Corrections for one lens, saved in a lens file.
LENS FILE ADJ. MODE|While you adjust a lens, switches off the gain and flare of the PAINT menu.|oo|OFF
LENS R GAIN OFFSET|Corrects red for this lens.|−200…200|0
LENS B GAIN OFFSET|Corrects blue for this lens.|−200…200|0
${lp([['R','red'],['G','green'],['B','blue']],([a,b])=>`LENS ${a} FLARE|Corrects stray light in ${b} for this lens.|0…100||The manual gives no factory setting.`)}
## CAC ADJ.|Correction of colour fringes.
CAC CONTROL|This correction on or off.|oo|ON
LIST/DELETE|Shows the 32 places for correction files, and deletes one.|${Array.from({length:32},(_,i)=>'No'+(i+1)).join(', ')}|No1
# SYSTEM|Recording format, region, GPS and version.
## SYSTEM MODE|What the camera records.
LINE&FREQ|The number of lines and the frequency.|1080-59.94P, 1080-50P, 1080-59.94i, 1080-50i, 1080-23.98PsF, 720-59.94P, 720-50P, 480-59.94i, 576-50i|1080-59.94i|Another frequency needs a restart. In a PAL region the factory setting is 1080-50i.
@196
REC FORMAT|The codec and frame rate of the recording. The table on page 79 shows what belongs to each choice at LINE&FREQ.|AVC-I200/60P, AVC-I200/60i, AVC-I200/50P, AVC-I200/50i, AVC-I200/30PN, AVC-I200/24PN, AVC-I200/25PN, AVC-I100/60P, AVC-I100/60i, AVC-I100/50P, AVC-I100/50i, AVC-I100/30PN, AVC-I100/24PN, AVC-I100/25PN, AVC-I50/60i, AVC-I50/50P, AVC-I50/50i, AVC-G50/60P, AVC-G50/60i, AVC-G50/50P, AVC-G50/50i, AVC-G50/30PN, AVC-G50/24PN, AVC-G50/25PN, AVC-G25/60P, AVC-G25/60i, AVC-G25/50P, AVC-G25/50i, AVC-G25/30PN, AVC-G25/24PN, AVC-G25/25PN, AVC-G12/60P, AVC-G12/60i, AVC-G12/50P, AVC-G12/50i, AVC-G12/30PN, AVC-G12/24PN, AVC-G12/25PN, DVCPRO HD/60P, DVCPRO HD/60i, DVCPRO HD/50P, DVCPRO HD/50i, DVCPRO50/60i, DVCPRO50/50i, DVCPRO/60i, DVCPRO/50i, DV/60i, DV/50i||This list holds every format of the manual. The camera only shows those that fit LINE&FREQ.
AUDIO SMPL RES|The depth of the sound.|16BIT, 24BIT|16BIT|A choice with AVC-Intra 100 and 50. AVC-LongG 50 and 25 need 24BIT, DVCPRO and DV need 16BIT.
REC SIGNAL|Records the camera, or the signal at SDI IN.|CAM, SDI|CAM|Always CAM after switching on.
ASPECT|The picture shape in SD.|16:9, 4:3|16:9|Only in SD.
SCAN REVERSE|Turns the picture upside down and left to right, for anamorphic and film lenses.|oo|OFF
COMPRESSION MODE|DARK gives fewer compression errors in very dark parts.|NORMAL, DARK|NORMAL|Only with DVCPRO HD at 720P.
## SYSTEM SETUP|Setup level and GPS.
SETUP(7.5%)|The black step of 7.5% in the analogue picture.|oo|ON|From the factory OFF in Japan and in PAL regions.
GPS|Stores the place with each clip, from the built-in receiver or from another device on the network.|INTERNAL, EXTERNAL, OFF|OFF
@197
P.OFF GPS DATA|After switching on, uses the last known place until there is a new one, or no place.|HOLD, CLEAR|CLEAR
## HOURS METER|Hours of use.
OPERATION|Shows how long the camera has been on in total.
P.ON TIMES|Shows how often it was switched on.
## VERSION|Names and numbers of this camera.
VERSION|Shows the version, model name, serial number, network ID and unique ID.
## .
UPDATE|Installs new camera software from the SD card.|||Only with an update file on the card.
@154
# USER MENU SEL|Chooses what the USER MENU shows. That is the short menu that opens with one press on MENU. Tick lines or whole pages, up to 64.
@197
# OPTION MENU|A separate menu. Hold BACKLIGHT and press MENU to open it.
## NETWORK MODE|The settings for upload and streaming together. They are the same as in the main menu.
${CU}
- FTP MODE › FTP CLIENT SERVICE|Sending clips to a server.
${FTP}
- FTP MODE › DUAL CODEC SETUP|The proxy file.
${PRM}
${TS}
${PD}
- STREAMING MODE › STREAMING SETTING|Live video over the network.
${STR}
- STREAMING MODE › DUAL CODEC SETUP|The quality of the stream.
${SM}
${QOS.replace('STREAMING LATENCY','@198\nSTREAMING LATENCY')}
- .
NETWORK SEL|${NET}
- LAN PROPERTY|The LAN connector.
${LANP}
- WIRELESS PROPERTY|The wireless module.
${WLP}
- 4G/LTE PROPERTY|A 4G/LTE modem.
${G4}
- NETWORK TOOLS|Checks for the connection.
${TOOLS}
## OPTION|Lock and fan.
ENG SECURITY|Keeps every menu closed except the USER MENU.|oo|OFF|Ask your dealer to undo it.
FAN MODE|Lets the fan run when the camera gets warm, or keeps it still.|AUTO, OFF|AUTO|With OFF the camera can get too warm to work. It is AUTO again after switching on.
## AREA SETTING|The region.
AREA SELECT|The region where you use the camera. NTSC (J) is Japan.|NTSC, NTSC (J), PAL|NTSC|The camera asks for it at the first start.
`);
/* ---- turn the text into menus: [{n,what,p,scr:[{n,what,p,items:[{n,what,opts,def,warn,p}|{h,what}]}]}] ; {h} opens a deeper level, {h:''} closes it. A › in {h} stands for one more level ---- */
const M=[];let p=155,m,s;
for(const raw of window.PX5_TXT.join('\n').split('\n')){const l=raw.trim();if(!l)continue;
 if(l[0]=='@'){p=+l.slice(1);continue}
 if(l.startsWith('# ')){const [n,w]=l.slice(2).split('|');M.push(m={n,what:w,p,scr:[]});s=null;continue}
 if(l.startsWith('## ')){const [n,w]=l.slice(3).split('|');m.scr.push(s={n:n=='.'?'':n,what:w||'',p,items:[]});continue}
 if(l.startsWith('- ')){const [n,w]=l.slice(2).split('|');s.items.push({h:n=='.'?'':n,what:w||'',p});continue}
 let [n,what,o='',d,warn]=l.split('|');o=o=='oo'?'ON, OFF':o=='ed'?'ENABLE, DISABLE':o;
 s.items.push({n,what,opts:o,def:d||'',warn:(warn||'').trim(),p})}
window.PX5_MENUS=M;
})();

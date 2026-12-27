/* Menus of the Sony PDW-F1600. Source: Operation Manual, 1st Edition (2008). Line: name | choices (; between them, ~ short value, = meaning) | factory value | what | page | search words */
const XDS=(()=>{
const CH='CH1;CH2;CH3;CH4;CH5;CH6;CH7;CH8;CH1/2;CH3/4;CH5/6;CH7/8',PCT='-6dB;-9dB;-12dB;-15dB;-17dB',TR='tr1/2;tr3/4;tr5/6;tr7/8',ED='dis (disable)~dis;ena (enable)~ena',CT='white=white letters on black;black=black letters on white;W/out=white letters with a black outline;B/out=black letters with a white outline',VSD='12H;13H;15H;16H;17H;18H;19H;9H=50i only;10H=50i only;14H=50i only';
const D={
f0:['HOME',48,'The first page of the function menu, beside the picture. Press F1 to F6 to change a line.',`
CHAR SEL|ON;OFF;LCD=text only on the front display|ON|Shows or hides the text over the picture, on the display and on a monitor.|48|character superimpose burn in timecode tekst in beeld
PB/EE|PB=playback;EE=the input signal|PB|Chooses the picture and sound that you get in stop, standby and fast search.|48|e-e input monitor see the input stop ingang zien
REC INH|OFF;ON|OFF|Blocks recording on the disc.|48|record inhibit cannot record protect opnemen blokkeren
CNTR SEL|TC=time code;COUNTER=time recorded or played;UB=user bits|TC|Chooses what the big counter shows.|48|counter teller
TCG SET|||Sets the start value of the time code, or the user bits when CNTR SEL is on UB. Shown only with TCG on INT and PRST/RGN on PRESET.|48,43|timecode start value preset tijdcode instellen`],
f1:['P1 VIDEO',49,'Page P1 of the function menu: picture input and picture levels.',`
V INPUT|HDSDI;SDSDI;i.LINK=needs the board PDBK-201;SG=built-in test signal|HDSDI|Chooses the video input. SG shows only after you hold the button for 3 seconds.|49|video input source test signal colour bars ingang kiezen kleurenbalk
VID. PROC|LOCAL=set the levels here;MENU=set the levels in the setup menu|LOCAL|Chooses where you set the picture levels.|49|video processor
VIDEO|%-∞ to +3 dB|PRESET|Level of the picture. When the value flashes, turn the PUSH SET knob.|49|video level brightness helderheid
CHROMA|%-∞ to +3 dB|PRESET|Level of the colour.|49|chroma saturation colour kleur verzadiging
HUE/CHRM PHS|%-30° to +30°|PRESET|Hue, the shade of the colours.|49|hue tint kleurtoon
SETUP/BLACK|%-30 to +30 IRE, or -210 to +210 mV in 50i, 50P and 25P|PRESET|Black level of the picture.|49|black level setup zwartniveau`],
f2:['P2 AUDIO',49,'Page P2 of the function menu: sound inputs 1 and 2 and what you hear.',`
A1 INPUT|SDI=sound inside the SDI signal;ANALOG1=socket ANALOG AUDIO INPUT 1;AES/EBU1=channel 1 of DIGITAL AUDIO IN|SDI|Chooses the sound that goes to channel 1. Hold the button for 3 seconds to get SG, the test tone, on all channels.|49|audio input channel 1 geluid ingang
A2 INPUT|SDI=sound inside the SDI signal;ANALOG2=socket ANALOG AUDIO INPUT 2;AES/EBU2=channel 2 of DIGITAL AUDIO IN|SDI|Chooses the sound that goes to channel 2.|49|audio input channel 2 geluid ingang
MONITR L|${CH}|CH1|Sound channel that you hear on the left. A pair such as CH1/2 is a mix.|49|monitor headphones left koptelefoon links
MONITR R|${CH}|CH2|Sound channel that you hear on the right. A pair such as CH1/2 is a mix.|49|monitor headphones right koptelefoon rechts
SPEAKER|OFF;ON|OFF|Turns the speaker of the unit on or off.|50|speaker sound no sound luidspreker
LEVEL MT|OFF;LEFT=2 channels;RIGHT=2 channels;LEFT(4)=4 channels;RIGHT(4)=4 channels;LEFT(8)=8 channels;RIGHT(8)=8 channels|OFF|Puts sound meters over the picture on the video monitor screen.|50|audio meters overlay geluidsmeter`],
f3:['P3 AUDIO',50,'Page P3 of the function menu: sound inputs 3 to 8.',`
A3 INPUT|SDI=sound inside the SDI signal;ANALOG1=socket ANALOG AUDIO INPUT 1;AES/EBU3=channel 3 of DIGITAL AUDIO IN|SDI|Chooses the sound that goes to channel 3.|50|audio input channel 3 geluid ingang
A4 INPUT|SDI=sound inside the SDI signal;ANALOG2=socket ANALOG AUDIO INPUT 2;AES/EBU4=channel 4 of DIGITAL AUDIO IN|SDI|Chooses the sound that goes to channel 4.|50|audio input channel 4 geluid ingang
A5 INPUT|SDI=sound inside the SDI signal;ANALOG1=socket ANALOG AUDIO INPUT 1;AES/EBU1=channel 1 of DIGITAL AUDIO IN|SDI|Chooses the sound that goes to channel 5.|50|audio input channel 5 geluid ingang
A6 INPUT|SDI=sound inside the SDI signal;ANALOG2=socket ANALOG AUDIO INPUT 2;AES/EBU2=channel 2 of DIGITAL AUDIO IN|SDI|Chooses the sound that goes to channel 6.|50|audio input channel 6 geluid ingang
A7 INPUT|SDI=sound inside the SDI signal;ANALOG1=socket ANALOG AUDIO INPUT 1;AES/EBU3=channel 3 of DIGITAL AUDIO IN|SDI|Chooses the sound that goes to channel 7.|50|audio input channel 7 geluid ingang
A8 INPUT|SDI=sound inside the SDI signal;ANALOG2=socket ANALOG AUDIO INPUT 2;AES/EBU4=channel 4 of DIGITAL AUDIO IN|SDI|Chooses the sound that goes to channel 8.|50|audio input channel 8 geluid ingang`],
f4:['P4 AUDIO',50,'Page P4 of the function menu: sound levels 5 to 8, mixing and meters.',`
A5 VOL|%-200 to 200|0|Sound level of channel 5, from off to +12 dB. It works with VARIABLE on REC or PB and item 131 on each. When the value flashes, turn the PUSH SET knob.|50|audio level channel 5 volume
A6 VOL|%-200 to 200|0|Sound level of channel 6, from off to +12 dB. It works with VARIABLE on REC or PB and item 131 on each. When the value flashes, turn the PUSH SET knob.|50|audio level channel 6 volume
A7 VOL|%-200 to 200|0|Sound level of channel 7, from off to +12 dB. It works with VARIABLE on REC or PB and item 131 on each. When the value flashes, turn the PUSH SET knob.|50|audio level channel 7 volume
A8 VOL|%-200 to 200|0|Sound level of channel 8, from off to +12 dB. It works with VARIABLE on REC or PB and item 131 on each. When the value flashes, turn the PUSH SET knob.|50|audio level channel 8 volume
MIX/SWAP|OFF;ON|OFF|Turns on the mix or swap of sound inputs that you set up in item 819.|50,61|mix audio inputs swap channels sound on sound geluid mengen
AU METER|FULL=the whole range;FINE=a magnified part||Look of the sound meters on the display.|50,23|audio meters scale fine geluidsmeter`],
f5:['P5 TC',51,'Page P5 of the function menu: time code.',`
TCG|INT=start value set by you, or the time code on the disc;EXT=TIME CODE IN connector;SDI=time code in the SD or HDSDI input|INT|What the time code generator follows.|51|timecode generator external source jam sync tijdcode
PRST/RGN|PRESET=starts from a value;TC=follows the time code reader;VITC=follows the VITC reader|PRESET|How the time code generator gets its value.|51|preset regen regenerate timecode
RUN MODE|FREE RUN=always runs;REC RUN=runs only while recording|REC RUN|When the time code runs.|51|free run rec run time of day tijdcode loopt
DF/NDF|DF=drop frame;NDF=non-drop frame|DF|Frame count of the time code in 59.94i, 59.94P and 29.97P.|51|drop frame
PDPSET|24F TC=first frame of the pulldown from the time code of 24 frames;30F TC=from the time code of 30 frames||Reference for the pulldown of 23.98P clips. For 1080/59.94i, 1080/29.97P and 720/59.94P.|51,62|pulldown 23.98 24p 2-3
TCR|TC;VITC|TC|Kind of time code that the counter shows.|51|timecode reader vitc`],
f6:['P6 REF',51,'Page P6 of the function menu: sync.',`
OUT REF|REF=signal at REF.VIDEO INPUT;INPUT=the video input|REF|What the outputs lock to. For 720P, use REF and a signal at REF.VIDEO INPUT.|51,42|genlock reference sync synchronisatie
SYNC|%-128 to 127||Moves the sync of the HD output by up to 15 µs earlier or later. When the value flashes, turn the PUSH SET knob.|51|sync phase h phase
FINE|%0 to 1023||Fine setting of the sync of the HD output, up to 200 ns.|51|fine phase`],
f7:['P7 OTHER',51,'Page P7 of the function menu.',`
CONV IMP|OFF;ON|OFF|Shows how the picture is converted.|51|converter status
ERR LOG|||Opens a list of errors.|51|error log fouten
CLIP FLG|OK;NG;KEEP;DELETE=takes the flag away||Puts a flag on the clip while you record or play it. The button opens a page with F1 OK, F2 NG, F3 KEEP, F5 DELETE and F6 EXIT.|51,56|good take bad take circle take mark clip vlag
PC RMT|ENABLE;DISABLE|DISABLE|Allows or cuts the i.LINK connection with a computer (FAM). It works only with M33 PC REMOTE on F-KEY SELECT. It goes back to DISABLE each time you turn the unit on.|52|fam i.link computer`],
hm:['Hour meter',155,'First lines of the setup menu. They only show numbers.',`
H01 OPERATION|||Hours that the unit has been on.|155|hours meter lifetime bedrijfsuren
H02 LASER PARAMETER 0|||Hours that the laser of one optical head gave light. A guide for replacing it. It cannot be reset.|155|laser hours
H03 LASER PARAMETER 1|||The same for the other optical head.|155|laser hours
H11 OPERATION|||Hours that the unit has been on, since the last reset.|155|hours
H13 SEEK RUNNING 0|||Hours that one optical head moved. A guide for replacing the seek motor.|155|seek hours
H14 SPINDLE RUNNING|||Hours that the disc motor turned. A guide for replacing it.|155|spindle hours
H15 LOADING COUNTER|||How often a disc was loaded.|156|load count
H17 SEEK RUNNING 1|||Hours that the other optical head moved.|156|seek hours`],
s0:['Basic menu',121,'The part of the setup menu that is always shown. Press MENU to open it.',`
001 PREROLL TIME|%0 s to 30 s|5 s|Time that the unit goes back before a cue point. Use at least 5 seconds for editing.|122|preroll editing
002 CHARACTER H-POSITION|%00 to 28, hexadecimal|0C|Moves the text over the picture to the left or right.|122|text position timecode burn in tekst positie
003 CHARACTER V-POSITION|%00 to 32, hexadecimal|2A|Moves the text over the picture up or down.|122|text position
005 DISPLAY INFORMATION SELECT|time data & status~T&sta;time data & UB~T&UB=with user bits;time data & CNT~T&CNT=with the counter;time data & timecode~T&T;time data & clip no~T&clp;time data only~time|time data & status|What the text over the picture shows.|123|burn in text timecode only status hide
006 LOCAL FUNCTION ENABLE|all disable~dis;stop & eject~st&ej=only STOP and EJECT work;all enable~ena|stop & eject|Which buttons still work while another device controls the unit.|123|buttons locked remote front panel does nothing knoppen werken niet
007 DISC TIMER DISPLAY|+/-12H~+-12H;24H|+/-12H|Counter in 12 or 24 hours.|123|counter
009 CHARACTER TYPE|${CT}|white|Look of the text over the picture.|123|text style timecode font
011 CHARACTER V-SIZE|x1;x2|x1|Height of the text over the picture.|123|text size bigger groter
012 CONDITION DISPLAY ON VIDEO MONITOR|disable~dis;enable~ena|disable|Shows a green, yellow or red mark for the condition of the disc, on a monitor.|123,47|disc health check condition schijf conditie
013 SYSTEM FREQUENCY SELECT MENU|off;on|off|Set to on to choose another system frequency: 59.94i, 29.97P, 50i, 25P or 23.98P in 1080, 59.94P or 50P in 720. Each frequency has its own menu settings.|124,43|frame rate 50i 59.94i system frequency beeldsnelheid
016 ALARM DISPLAY|off;on (limited)~limit;on|on|Which warnings show on the display.|124,158|alarm messages warnings meldingen
017 SUB STATUS DISPLAY SELECT|off;tc mode~tc;disc remain~rmain=space left in minutes;clip no~clip;playback remain~pbr=time left in the clip;edit mode~edit;edit mode & tc mode~ed&tc|off|Adds more information to the text over the picture.|124|remaining time disc space left resterende tijd
024 MENU CHARACTER TYPE|${CT}|white|Look of the menu text on a monitor.|124|menu text
028 HD CHARACTER|off;f-key=follows CHAR SEL|f-key|Text over the picture on HDSDI OUTPUT 2 (SUPER).|124|superimpose hd clean
029 STORED OWNERSHIP|off;on|off|Allows changes to the owner data in the UMID (country, organization, user).|124,171|umid owner
031 RECORDING FORMAT|HD422;HD420HQ~420HQ;HD420SP~420SP;IMX50Mbps~IMX50;IMX40Mbps~IMX40;IMX30Mbps~IMX30;DVCAM|HD422|Format of new recordings.|125|codec bitrate recording format mpeg hd422 hd420 imx dvcam opnameformaat
033 BATTERY END VOLTAGE|10.5V;11.0V;11.5V;12.0V;12.5V;13.0V;13.5V|10.5V|Battery voltage at which the unit turns off. The warning flashes 0.7 V earlier.|125|battery empty accu leeg
034 MENU STATUS DISPLAY ON VIDEO MONITOR|disable~dis;enable~ena|disable|Shows the menu status in the text line, when item 005 is on T&sta.|125|menu bank status
035 CLIP TITLE NAMING SELECT|off;on|off|Lets you give your own titles to clips.|125,107|clip title name naam titel
>TITLE|disable;enable|disable|Gives new clips the title.|125|
>PREFIX|%up to 10 characters|TITLE|First part of the title.|125|
>NUMERIC|%00001 to 99999|00001|First number behind the title.|125|
036 FILE NAMING|||Names of the clip files.|125,107|file name clip name bestandsnaam
>NAMING FORM|C****=standard names;free=your own names|C****|Allows clip files with your own names.|125|
>AUTO NAMING|C****=standard names;title=the title from item 035;plan=the name in the planning metadata|C****|Name that new clips get, when NAMING FORM is on free.|125|
B01 RECALL SETUP BANK-1|on||Loads the settings that you saved in bank 1. B02 and B03 do the same for banks 2 and 3.|125|load preset settings laden
B11 SAVE SETUP BANK-1|on||Saves the present settings in bank 1. B12 and B13 do the same for banks 2 and 3.|125|save preset settings bewaren
B20 RESET SETUP MENU|off;on=factory values;bank-4=settings of bank 4||Sets the present menu back.|126|factory reset fabrieksinstellingen`],
s1:['100: Control panel',129,'Part of the extended menu. Turn it on in M40 of the maintenance menu.',`
101 SELECTION FOR SEARCH DIAL ENABLE|dial direct~dial;via search key~key|dial direct|Dial direct: turn the dial to search. Via search key: press SHTL/JOG or VAR/JOG first.|129|jog shuttle dial does nothing draaiwiel
105 REFERENCE SYSTEM ALARM|off;on|on|The STOP button flashes when the sync signal is missing or wrong.|129|stop button flashes blinking knippert sync
107 REC INHIBIT LAMP FLASHING|off=the lamp lights;on=the lamp flashes|off|What the REC INHI lamp does when recording is blocked.|129|rec inhi
108 AUTO EE SELECT|stop/f.fwd/f.rev~S/F/R;stop|stop/f.fwd/f.rev|When you see the input by itself, with PB/EE on EE.|129|e-e input
109 FORCED EE WHEN DISC UNLOAD|on=always the input signal;off=follows PB/EE|on|What you see when there is no disc.|129|no disc e-e
114 AUDIO MONITOR OUTPUT LEVEL|variable~var;fixed|fixed|Variable: the LEVEL knob also sets the AUDIO MONITOR connectors.|129|speaker monitor volume luidspreker
118 KEY INHIBIT SWITCH EFFECTIVE AREA|||What still works when KEY INHI is on.|129|key lock knoppen blokkeren
>FUNCTION-KEY|disable~dis;enable~ena|disable|The function buttons.|129|
>CONTROL PANEL|disable~dis;enable~ena|disable|The other buttons and switches on the front.|129|
119 VARIABLE SPEED LIMIT IN KEY|off (-2 to +2)~off;on (0 to +1)~on|off (-2 to +2)|Speed range of variable playback from the front.|129|slow motion speed
121 FRAME PB MODE|auto=field playback;frame=more detail in still pictures|auto|Playback by field or by frame.|129|still picture sharp stilstaand beeld
130 DISPLAY DIMMER CONTROL|10%;25%;50%;75%;100%|75%|Brightness of the front display.|129|screen brightness scherm helderheid
131 AUDIO VOLUME|each=every knob sets its own channel;all=the CH-1 knob sets all channels|each|What the CH knobs do.|130|master audio level all channels
140 AREA MARKER|off;on|off|Shows the SD picture area on the front display.|130|safe area marker
142 REPEAT MODE|off;play|off|Plays again and again.|130|loop repeat herhalen
143 INDEX PICTURE POSITION|0sec;1sec;2sec;3sec;4sec;5sec;6sec;7sec;8sec;9sec;10sec|0sec|Which picture of a new clip becomes its small picture.|130,63|thumbnail index picture miniatuur
145 MODE KEY ENABLE DURING RECORDING|all enable~ena=STOP, PLAY, EJECT, SHTL/JOG and VAR/JOG stop the recording;stop=only STOP|all enable|Which buttons stop a recording.|130|recording stops by accident opname stopt per ongeluk
150 REC MODE|normal;disc exchange cache~D.EXC=keeps about 30 seconds in memory while you change the disc;clip continuous rec~C.REC=goes on in the same clip after a pause|normal|How the unit records.|130,56,57|disc change without gap cache continuous recording one clip schijf wisselen
151 GUI OPERATION|enable~ena;via stop~stop=only when stopped;disable~dis|enable|When the Thumbnail Menu and Disc Menu may open.|130|menu does not open thumbnail menu
153 FIND MODE|clip=first picture of the clip;clip & rec start mark~R.ST=each start of a recording|clip & rec start mark|Where PREV and NEXT go.|130,77|previous next jump
154 SINGLE CLIP PLAY MODE|off;on|off|On: plays only the chosen clip and stops at its end.|130,62|play one clip stop at end afspelen een clip`],
s2:['200: Remote control',130,'Part of the extended menu.',`
201 PARA RUN|disable~dis;enable~ena|disable|Lets two or more recorders run together. Set it on all of them.|130|parallel run sync two decks gelijk lopen
212 VIDEO REMOTE CONTROL SELECT|down=the down converter;up=the up converter;up & down~u&d=both|down|What a video control unit on VIDEO CONTROL changes when you set its image enhancer.|131|hkdv-900
214 REMOTE INTERFACE|9PIN=REMOTE(9P) connector;SDI=commands in the SD/HDSDI input;i.LINK=needs the board PDBK-201|9PIN|Which device controls the unit with the switch on REMOTE.|131,57|remote control camcorder sdi trigger afstandsbediening
215 i.LINK MODE|FAM (PC REMOTE)~FAM=a computer opens the files;TS=HDV signal|FAM (PC REMOTE)|What the S400 connector does. Only with the optional board PDBK-201.|131|firewire hdv
257 NETWORK ENABLE|network~net;network & remote(9PIN)~n&9P|network|At which position of the switch the network works.|131|network ftp not working netwerk`],
s3:['300 and 400: Editing',131,'Part of the extended menu.',`
301 VAR SPEED RANGE FOR SYNCHRONIZATION|-2 to +2;wide=-2.20 to +2.20 times|-2 to +2|Speed range of variable playback from the REMOTE(9P) connector.|131|variable speed
311 ANALOG AUDIO EDIT PRESET REPLACE FOR CH1|no definition~nodef;analog ch1~ch 1;analog ch2~ch 2;analog ch1+ch2~ch1+2|analog ch1|Which analog edit preset of the editor switches digital channel 1. For editors that cannot control digital sound.|131|edit preset audio channel 1
312 ANALOG AUDIO EDIT PRESET REPLACE FOR CH2|no definition~nodef;analog ch1~ch 1;analog ch2~ch 2;analog ch1+ch2~ch1+2|analog ch2|Which analog edit preset of the editor switches digital channel 2. For editors that cannot control digital sound.|131|edit preset audio channel 2
313 ANALOG AUDIO EDIT PRESET REPLACE FOR CH3|no definition~nodef;analog ch1~ch 1;analog ch2~ch 2;analog ch1+ch2~ch1+2|no definition|Which analog edit preset of the editor switches digital channel 3. For editors that cannot control digital sound.|131|edit preset audio channel 3
314 ANALOG AUDIO EDIT PRESET REPLACE FOR CH4|no definition~nodef;analog ch1~ch 1;analog ch2~ch 2;analog ch1+ch2~ch1+2|no definition|Which analog edit preset of the editor switches digital channel 4. For editors that cannot control digital sound.|131|edit preset audio channel 4
317 AUDIO EDIT MODE|cut edit=can give noise at the edit;cross fade|cross fade|Sound at the edit point in linear editing.|132,60|click at edit crossfade
320 DIGITAL AUDIO PB PROCESS ON EDIT POINT|cut;fade|fade|Sound at an edit point.|132|click sound edit
329 ANALOG AUDIO EDIT PRESET REPLACE FOR CH5|no definition~nodef;analog ch1~ch 1;analog ch2~ch 2;analog ch1+ch2~ch1+2|no definition|Which analog edit preset of the editor switches digital channel 5. For editors that cannot control digital sound.|132|edit preset audio channel 5
330 ANALOG AUDIO EDIT PRESET REPLACE FOR CH6|no definition~nodef;analog ch1~ch 1;analog ch2~ch 2;analog ch1+ch2~ch1+2|no definition|Which analog edit preset of the editor switches digital channel 6. For editors that cannot control digital sound.|132|edit preset audio channel 6
331 ANALOG AUDIO EDIT PRESET REPLACE FOR CH7|no definition~nodef;analog ch1~ch 1;analog ch2~ch 2;analog ch1+ch2~ch1+2|no definition|Which analog edit preset of the editor switches digital channel 7. For editors that cannot control digital sound.|132|edit preset audio channel 7
332 ANALOG AUDIO EDIT PRESET REPLACE FOR CH8|no definition~nodef;analog ch1~ch 1;analog ch2~ch 2;analog ch1+ch2~ch1+2|no definition|Which analog edit preset of the editor switches digital channel 8. For editors that cannot control digital sound.|132|edit preset audio channel 8
344 ASSEMBLE AUTO EDIT POSTROLL RECORDING|off;on|on|Records about 2 more seconds after a clip that a nonlinear editor adds.|132|postroll
401 FUNCTION MODE AFTER CUE-UP|stop;still|stop|What the unit does after it went to a cue point.|132|cue up`],
s5:['500: Disc protection',132,'Part of the extended menu.',`
501 STILL TIMER|%0.5 s to 30 min, or off|8 m|After this time in stop or still, the unit stops the disc to protect it.|132|standby off disc stops by itself schijf stopt vanzelf`],
s6:['600: Time code and data',133,'Part of the extended menu.',`
601 VITC POSITION SEL-1|%12H to 20H, or 9H to 22H in 50i, 50P and 25P|16H|First line for VITC on the SD output. In 50i, 50P and 25P the factory value is 19H.|133|vitc line
602 VITC POSITION SEL-2|%12H to 20H, or 9H to 22H in 50i, 50P and 25P|18H|Second line for VITC on the SD output. In 50i, 50P and 25P the factory value is 21H.|133|vitc line
605 TCG REGEN MODE|TC&UB;TC;UB|TC&UB|What the time code generator takes over: time code, user bits or both.|133|regen timecode user bits
607 U-BIT BINARY GROUP FLAG|000=not specified;001=ISO characters;010=not defined;011=not defined;100=not defined;101=page / line;110=not defined;111=not defined|000|Kind of data in the user bits.|133|user bits
610 REGEN CONTROL MODE|auto(assem & insert)edit;auto assemble edit;manual=follows TCG and PRST/RGN on page P5;assemble & insert=always follows the disc|auto(assem & insert)edit|In which edits the time code goes on from the disc by itself.|134|regen timecode editing continuous
611 TC OUTPUT PHASE IN EE MODE|through~thru=as it comes in;video input phase~v-in;video output phase~v-out|video output phase|Timing of TIME CODE OUT while you see the input.|134|timecode out delay
612 TC OUTPUT MUTING IN SEARCH MODE|on;off|on|No time code at TIME CODE OUT during jog and shuttle.|134|timecode out search
618 UPCONV EMBEDDED VITC|VITC;LTC|VITC|Which time code of an SD disc goes into the HDSDI output.|134|up convert timecode
619 VITC|off;on|on|Records VITC during IMX recording.|134|imx vitc
651 UMID SDI OUTPUT|off;on|on|Puts the UMID in the SDI output.|134,171|umid
652 UMID SD VANC LINE|${VSD}|17H|Line for the UMID in SD.|134|umid line
653 UMID HD VANC LINE|%9H to 25H|17H|Line for the UMID in HD. Lines 21H to 25H are only for 59.94P and 50P.|135|umid line
657 ESSENCE MARK SDI OUTPUT|off;on|on|Puts the essence marks in the SDI output.|135|shot mark sdi
660 ESSENCE MARK SD VANC LINE|${VSD}|17H|Line for the essence marks in SD.|135|
665 ESSENCE MARK HD VANC LINE|%9H to 25H|17H|Line for the essence marks in HD. Lines 21H to 25H are only for 59.94P and 50P.|135|
666 METADATA ITEM OUT|off;on|on|Puts recorded VANC data in the MXF files.|135|vanc mxf metadata
668 USER META DATA OUTPUT IN MXF|off;on|on|Puts user metadata in the MXF files.|135|mxf metadata`],
s7:['700: Picture',136,'Part of the extended menu.',`
703 BLANK LINE SELECT|||Blanks single lines above the picture on the output.|136|blanking lines
>ALL LINE|- - -=every line apart;blank~blnk;through~thru|- - -|All lines at once.|136|
>LINE|blank~blnk;half;through~thru|blank|There is one setting per line. Lines 12 to 19 in 59.94i, 59.94P and 29.97P (UC), 12 to 20 (J) and 9 to 22 in 50i, 50P and 25P have blank and through. Only the last line, 20, 21 or 23, has half. Line 23 starts at half.|136|
705 EDGE SUBCARRIER REDUCER MODE|on;off|off|Turn on when you play a composite recording.|136|composite
707 FORCED VERTICAL INTERPOLATION OFF|auto;forced YADD off~off|auto|Smooths up and down movement of the picture in jog and slow playback.|136|jog jitter
710 INTERNAL VIDEO SIGNAL GENERATOR|75% Color Bars~CB75;100% Color Bars~CB100;Multi Burst~MLTBS;10 steps~10STEP;Pulse and Bar~PLSBR;Ramp~RAMP;Black~BLACK;ARIB Color Bars~ARIB CB|75% Color Bars|Test picture that you get with V INPUT on SG.|136|colour bars test pattern kleurenbalk
713 VIDEO SETUP REFERENCE LEVEL|||Black setup on the composite output, in 59.94i, 59.94P and 29.97P.|137|setup 7.5
>OUTPUT LEVEL|0.0%;7.5%|7.5%|The factory value is 7.5% for UC and 0.0% for J.|137|
715 VIDEO GAIN CONTROL|%-2048 to 848|0|Level of the picture.|137|video level
716 CHROMA GAIN CONTROL|%-2048 to 848|0|Level of the colour.|137|chroma level
717 CHROMA PHASE CONTROL|%-128 to 127|0|Hue.|137|hue
718 SETUP LEVEL/BLACK LEVEL|%-272 to 272|0|Black level.|137|black level
719 SYSTEM PHASE SYNC|%-128 to 127|0|Moves the sync of the output.|137|sync phase
720 SYSTEM PHASE SC|%0 to 511|0|Moves the subcarrier of the output.|137|subcarrier phase
723 INPUT VIDEO BLANK|||Blanks single lines above the picture of the input before recording.|137|blanking lines input
>ALL LINE|- - -=every line apart;blank~blnk;through~thru|- - -|All lines at once.|137|
>LINE|blank~blnk;through~thru|through|There is one setting per line: lines 12 to 20, or 9 to 22 in 50i, 50P and 25P.|137|
726 H BLANKING WIDTH|narrow~narow;wide|narrow|Width of the blanking of the analog output. Use narrow for editing.|137|blanking
728 OUTPUT SCH PHASE|%-512 to 511|0|Subcarrier phase against the sync.|137|sch phase
731 WIDE MODE|||Wide picture information on the SD output.|138|wss 16:9 aspect ratio
>INPUT|auto=when the input has it;on;off|auto|Records the information.|138|
>OUTPUT|through~thru=not added;auto=added|through|Adds the information in squeeze mode. Also set the last line of item 703 to through.|138|
740 MASTER LEVEL (HD)|%-2048 to 846|0|Level of the HD outputs.|138|hd level
741 Y LEVEL (HD)|%-2048 to 846|0|Brightness level of the HD outputs.|138|luminance
742 PB LEVEL (HD)|%-2048 to 846|0|PB level of the HD outputs.|138|
743 PR LEVEL (HD)|%-2048 to 846|0|PR level of the HD outputs.|138|
745 SETUP LEVEL (HD)|%-272 to 272|0|Black level of the HD outputs.|138|
746 SYNC PHASE (HD)|%-128 to 127|0|Moves the sync of the HD outputs.|138|
747 FINE (HD)|%0 to 1023|0|Fine setting of the sync of the HD outputs.|138|`],
s8:['800: Sound',138,'Part of the extended menu.',`
802 DIGITAL AUDIO MUTING IN SHUTTLE MODE|off;on|off|No sound during shuttle.|138|mute search
807 AUDIO OUTPUT PHASE|%0 to FF, hexadecimal|80|Moves the digital sound earlier (below 80) or later. 128 steps are about 2.7 ms.|139|audio delay lip sync geluid vertraging
808 INTERNAL AUDIO SIGNAL GENERATOR|silence~silnc;1kHz sine~1kHz|1kHz sine|Test sound that you get with SG.|139|test tone testtoon
815 AUDIO SAMPLING RATE CONVERTER|off;on|off|Converts the sampling rate of the AES/EBU inputs.|139|sample rate aes
819 AUDIO INPUT ARRANGE|||Mixes sound inputs, swaps channels, or mixes an input with the sound on the disc (PB). Choose two inputs for each recording channel. It works with MIX/SWAP on page P4 on ON.|139,61|mix audio inputs swap channels sound on sound
823 NON-AUDIO FLAG PB|||Marks the playback as data, not sound.|139|dolby e non-audio
>CH1/CH2|on;auto=follows the disc|auto|CH3/CH4, CH5/CH6 and CH7/CH8 have the same choices.|139|
824 ANALOG LINE OUTPUT SELECT|${TR}|tr1/2|Tracks on ANALOG AUDIO OUTPUT 1 and 2.|139|analog output channels
827 AES/EBU AUDIO OUTPUT SELECT|||Tracks on the DIGITAL AUDIO OUT connectors.|139|aes output channels
>CH1/CH2|${TR}|tr1/2|OUT 1/2.|139|
>CH3/CH4|${TR}|tr3/4|OUT 3/4.|139|
828 SDI AUDIO OUTPUT SELECT|||Tracks in the SDI outputs.|139|sdi embedded output channels
>CH1/CH2|${TR}|tr1/2|Channels 1 and 2.|139|
>CH3/CH4|${TR}|tr3/4|Channels 3 and 4.|139|
831 TS OUT AUDIO MODE|4ch;2ch|2ch|Number of sound channels in the i.LINK TS (HDV) output. Only with the board PDBK-201.|139|hdv audio
834 AUDIO INPUT LEVEL|||What is connected to the ANALOG AUDIO INPUT connectors.|140|microphone mic line microfoon
>CH1|line;mic|line|Connector 1. Mic needs M393 on AGC/limiter.|140|
>CH2|line;mic|line|Connector 2.|140|
839 AUDIO AGC/LIMITER MODE|mono=each channel apart;stereo=both together|mono|How AGC and the limiter work on channels 1 and 2.|140|agc limiter
840 AUDIO AGC SELECT|off;${PCT}|off|Automatic level for a microphone. It needs M393 on AGC/limiter. It works with VARIABLE on PRESET, and only for inputs on mic.|140|automatic gain agc automatisch
841 AUDIO LIMITER SELECT|off;${PCT}|off|Stops a microphone from getting too loud. It needs M393 on AGC/limiter. It works with VARIABLE on PRESET, and only for inputs on mic.|140|limiter distortion vervorming`],
s9:['900: Digital processing',140,'Part of the extended menu.',`
920 SD-SDI H-ANC CONTROL|||Extra data in the SD output.|140|sd-sdi embedded
>AUDIO 5CH-8CH|off;on|on|Adds sound channels 5 to 8.|140|
>RP188 ATC|off;on|on|Adds the RP188 time code.|140|
923 AUTO SQUEEZE|off;on|off|Turns the auto squeeze mode on or off. The manual does not explain more.|140|
930 DOWN CONVERTER MODE (DC)|EDGE CROP~CROP=cuts the sides;LETTER BOX~L-BOX=black bars above and below;SQUEEZE~SQUEZ=pressed together|EDGE CROP|How the HD picture fits on an SD screen.|140|aspect ratio 4:3 letterbox squeeze crop beeldverhouding
931 DOWN CONVERTER LETTER BOX MODE (DC)|16:9;14:9;13:9|16:9|Shape of the picture in letter box.|140|letterbox 14:9
932 H CROP POSITION (DC)|%-120 to 120|0|Moves the picture left or right in edge crop.|140|crop position
934 CROSS COLOR (DC)|%0 to 15|8|Cross colour of the SD picture.|140|
935 DETAIL GAIN (DC)|%0 to 7F, hexadecimal|0|Sharpness of the SD picture.|141|sharpness scherpte
936 LIMITER (DC)|%0 to 3F, hexadecimal|20|Most detail that may be added.|141|
937 CRISP (DC)|%0 to F, hexadecimal|0|Weak signals below this level are not made sharper.|141|noise
938 LEVEL DEPEND THRESHOLD (DC)|%0 to F, hexadecimal|8|Brightness range that is made sharper.|141|
939 H DETAIL FREQUENCY (DC)|2.6MHz;3.4MHz;3.9MHz;4.6MHz|3.9MHz|Middle frequency of the sharpening.|141|
940 H/V RATIO (DC)|%0 to 7|3|Balance between horizontal and vertical sharpening.|141|
942 V FILTER SELECT (DC)|%1 to 3|1|Vertical filter of the SD picture, in 1080 only.|141|
943 CROSS COLOR CRISP (DC)|%0 to F, hexadecimal|4|Cross colour crisp level of the SD picture.|141|
950 UP CONVERTER MODE|EDGE CROP~CROP;LETTER BOX~L-BOX;SQUEEZE~SQUEZ|EDGE CROP|How an SD picture fits on the HD screen.|141|sd to hd up convert aspect ratio
951 H CROP POSITION (UC)|%-120 to 120|0|Place of the picture in edge crop.|141|
952 LETTER BOX POSITION (UC)|%-120 to 120|0|Moves the part that is cut out up or down in letter box.|141|
953 UP CONVERTER PROCESS (UC)|FIELD;ADAPTIVE=frame or field, chosen by the unit|ADAPTIVE|Pictures used to make HD from SD.|141|
954 DETAIL GAIN (UC)|%0 to 7F, hexadecimal|40|Sharpness of the HD picture.|141|sharpness scherpte
955 LIMITER (UC)|%0 to 3F, hexadecimal|20|Most detail that may be added.|141|
956 CRISP THRESHOLD (UC)|%0 to F, hexadecimal|8|Weak signals below this level are not made sharper.|141|noise
957 LEVEL DEPEND THRESHOLD (UC)|%0 to F, hexadecimal|8|Brightness range that is made sharper.|141|
958 H DETAIL FREQUENCY (UC)|3.2MHz;4.5MHz;5.0MHz;4.0MHz|5.0MHz|Middle frequency of the sharpening.|141|
959 H/V RATIO (UC)|%0 to 7|3|Balance between horizontal and vertical sharpening.|142|
965 IMAGE ENHANCER (INPUT UP CONVERTER)|||Up converter for an SD signal at the input.|142|record sd as hd up convert input
>ENH SETTING|pb=as items 950 to 959;input=the lines below||Which settings the input uses.|142|
>CONVERT|CROP;L-BOX;SQUEZ|CROP|How the SD picture fits on the HD screen.|142|
>H CROP P|%-120 to 120|0|Place of the picture in edge crop.|142|
>L BOX P|%-120 to 120|0|Place of the cut in letter box.|142|
>CNV PROC|FIELD;ADAPT|ADAPT|Pictures used to make HD from SD.|142|
>DETAIL|%0 to 7F, hexadecimal|40|Sharpness.|142|
>LIMITER|%0 to 3F, hexadecimal|20|Most detail that may be added.|142|
>CRISP|%0 to F, hexadecimal|8|Weak signals below this level are not made sharper.|142|
>DEPEND|%0 to F, hexadecimal|8|Brightness range that is made sharper.|142|
>H DETL F|3.2MHz;4.5MHz;5.0MHz;4.0MHz|5.0MHz|Middle frequency of the sharpening.|142|
>HV RATIO|%0 to 7|3|Balance between horizontal and vertical sharpening.|142|`],
m3:['Maintenance M3: Others',144,'Hold PAGE/HOME and SHIFT and press MENU. M0, M1, M2 and M6 are described only in the Maintenance Manual.',`
M30 SOFTWARE VERSION|||Shows the software version.|144|firmware version
M31 SERIAL NUMBER|||Shows the serial number.|144|serial number serienummer
M33 FILE I/F CONFIG|||Settings for computers that open files.|144|
>PROAV DISPLAY|DISABLE;ENABLE|DISABLE|Shows or hides the PROAV folder.|144|
>PC REMOTE|ENABLE=always allowed;F-KEY SELECT=follows PC RMT on page P7|ENABLE|Whether a computer may connect over i.LINK (FAM).|144,52|fam i.link computer
M36 HOURS METER RESET|||Shows and resets the hour meter.|144|reset hours
M37 AUDIO CONFIG|||Sound levels and kind of sound.|144|audio level reference
>M370: HEAD ROOM|-20dB;-18dB;-16dB;-12dB;EBUL=only in 50i, 50P and 25P|-20dB|Reference level of the sound.|144|
>M371: DATA LEN|16bit x 8ch;24bit x 4ch|16bit x 8ch|Bits and channels of the sound.|144|8 channels 4 channels 24 bit
>M372: NON-AUDIO INPUT|Audio;data|Audio|There is one line for each pair of tracks. Choose data for signals that are not sound.|144|
>M373: INPUT LEVEL|+4dB;0dB;-3dB;-6dB;EBUL=only in 50i, 50P and 25P|+4dB|Highest level of the analog inputs. CH1/CH3 and CH2/CH4 each have a line.|144|
>M377: OUTPUT LEVEL|+4dB;0dB;-3dB;-6dB;EBUL=only in 50i, 50P and 25P|+4dB|Reference level of the sound outputs.|144|
M38 F-KEY CONFIG|||Puts your own items in the function menu.|145|assign function menu own page custom eigen menu
>M380: HOME2|||Chooses items for the page HOME2.|145|
>M381: PAGE8 ASSIGN|||Chooses a setup menu item for the page P8.|145|
>M382: PAGE8 NAME|||Name of that item.|145|
>M38F: NV-RAM CONTROL|||Saves the settings of M380 to M382.|145|
M39 OTHER CONFIG|||Other settings.|145|
>M390: MIXED REC|DISABLE;ENABLE|DISABLE|Allows clips of different formats on one disc.|145,54|mix formats on one disc
>M391: VITC REC|DIS;ENA|DIS|Records the VITC of the HDSDI input in the user bits.|145|
>M392: PB POS|KEEP=where playback stopped;FORCED TOP=at the first picture|KEEP|Where playback starts when you change between the clips and the clip list.|145|
>M393: AUDIO DSP|linear edit=no microphone input;AGC/limiter=for a microphone, no linear editing|linear edit|What the sound processor is used for. It does one thing at a time.|145,60|microphone does not work linear editing microfoon werkt niet
M3B VANC RX PARAMETER|||Which extra data (VANC) of the HDSDI input is recorded.|146|vanc captions afd
>M3B0: LINE|%OFF, or 9LINE to 20LINE, or to 25LINE in 59.94P and 50P|OFF|Line with the data.|146|
>M3B0: DID|%00h to FFh||DID of the data.|146|
>M3B0: SDID|%00h to FFh||SDID of the data.|146|
>M3B1: LINE1 SEL|%OFF, or 9LINE to 20LINE, or to 25LINE in 59.94P and 50P|OFF|Records up to four packets of this line.|146|
>M3B2: LINE2 SEL|%OFF, or 9LINE to 20LINE, or to 25LINE in 59.94P and 50P|OFF|The same for a second line.|146|
M3C POWER SAVE CONTROL|OFF;ON|OFF|Turns on the power saving mode.|146|power save battery energie besparen
M3D DATE/TIME PRESET|||Sets the date and time.|146,34|clock date time klok datum tijd
M3E USB MEMORY UTIL|||For software updates. See the Maintenance Manual.|146|firmware update
M3F FACTORY SETUP|||Described in the Maintenance Manual only.|146|`],
m4:['Maintenance M4: Setup',146,'Settings for the setup menu itself.',`
M40 EXTENDED MENU|DISABLE~dis;ENABLE~ena|DISABLE|Shows the extended part of the setup menu, items 100 to 999.|146,148|more settings hidden menu missing menu ontbreekt
M41 CUSTOMIZE|DISABLE~dis;ENABLE~ena|DISABLE|Turns on the customize function of the setup menu.|146|
M46 MENU DATA CONTROL|||Backup of the setup menu.|147|backup settings
>M461: MENU STATUS DISPLAY|||Shows in which bank the present settings are saved.|147|
>M462: SAVE MENU DATA|||Saves the setup menu for a short time, for example before a software update.|147|
>M463: LOAD MENU DATA|||Loads the saved settings again.|147|
M47 SETUP BANK4|CURRENT TO BANK4;BANK1 TO BANK4;BANK2 TO BANK4;BANK3 TO BANK4;RESET BANK4||Fills or resets bank 4.|147|bank 4
M48 AUTO RECALL|off;from BANK1;from BANK2;from BANK3;from BANK4|off|Loads a bank each time the unit is turned on.|147|startup settings start instellingen
M49 RESET ALL SETUP|||Sets all menus to the factory values. After this, set the system frequency and the time zone again.|147|factory reset everything fabrieksinstellingen`],
m5:['Maintenance M5: Network',147,'Network settings. Turn the unit off and on after a change.',`
M50 DHCP|DISABLE~dis;ENABLE~ena|DISABLE|Gets the network address by itself.|147|dhcp automatic ip
M51 IP ADDRESS PRESET|%four numbers|192.168.001.010|Network address. Only with DHCP off.|147,149|ip address network adres
M52 SUBNET MASK PRESET|%four numbers|255.255.255.000|Subnet mask. Only with DHCP off.|147|subnet
M53 DEFAULT GATEWAY PRESET|%four numbers|000.000.000.000|Gateway. Only with DHCP off.|148|gateway router
M54 LINK SPEED|AUTO;10Mbps;100Mbps;1000Mbps|AUTO|Speed of the network.|148|network speed
M55 DUPLEX|AUTO;Full Duplex;Half Duplex|AUTO|Way of talking on the network.|148|duplex
M56 JUMBO FRAME|9014;4088;OFF(1514)|OFF(1514)|Bigger network packets. Works only with LINK SPEED on 1000Mbps, and all other devices must support them.|148|jumbo frame mtu
M57 DNS1|%four numbers|000.000.000.000|Address of the first DNS server. Only with DHCP off.|148|dns
M58 DNS2|%four numbers|000.000.000.000|Address of the second DNS server.|148|dns
M59 UPnP|DISABLE;ENABLE|DISABLE|Lets other XDCAM devices on the network find this unit.|148,97|find device network direct ftp
M5F RESET NET CONFIG|||Sets the network settings back.|148|reset network`],
tm:['Thumbnail Menu',71,'Press MENU in the clip thumbnail screen to open it. The arrow at the bottom means that there are more lines.',`
Clip Information|Date;Time Code;Duration;Sequence Number|Time Code|Text under the small pictures.|79|thumbnail text
Select Index Picture|||Chooses another picture of the clip as its small picture.|79|thumbnail poster frame miniatuur
Clip Properties|||Shows name, titles, format, time code, length and dates of the clip. You can also change the name and titles there.|80|clip info details rename clip hernoemen
Add Sub Clips|||Adds the chosen clips to the clip list. Quick way: SHIFT and PUSH SET. A list can hold 300.|86|edit list cut montage
Delete Clip|||Deletes the clip. Clip lists that use it are deleted too. Quick way: SHIFT and RESET.|84|erase remove wissen
Lock/Unlock Clip|||Protects the clip against deleting and changes, or ends that. Quick way: SHIFT and STOP.|83|protect beveiligen
Set Clip Flag|OK;NG;KP (KEEP);none||Puts a flag on the clip, so you can find the good ones again.|82|good take bad take circle take vlag
Skip Scroll|||Jumps through many small pictures, one tenth of all at a time.|74|scroll fast
Thumbnail Search|||Opens the menu with the ways to search with small pictures.|71|find scene zoeken
Thumbnail View|||Opens the menu with the ways to go to other menus.|71|
Filter Clips|Clip Flag: OK;Clip Flag: NG;Clip Flag: KP(KEEP);Clip Flag: none;Current Planning Metadata;AV Format of Selected Clip=clips in the same format as the chosen clip||Shows only one kind of clip.|78|show only good clips select type filter filteren
Upload Clips via Direct FTP|Selected Clips;All Clips & ClipList||Sends clips to another XDCAM device or a computer on the network.|98|copy send transfer kopieren versturen`],
tf:['Thumbnail Menu of filtered clips',78,'Press MENU when Filter Clips shows a selection. These commands are listed in a table.',`
Clip Information|||Text under the small pictures.|78|
Lock or Delete All Filtered Clips|Lock All Filtered Clips;Unlock All Filtered Clips;Delete All Filtered Clips||Works on all clips of the selection.|78,79|delete all ng clips
Filter Clips(Narrowing)|||Filters the selection again.|78,79|
Copy to Clip List|||Makes a new clip list of the selection, so you can play it.|78,79|
Upload Clips via Direct FTP|||Sends the selection to another device.|79|`],
tl:['Thumbnail Menu of a clip list',86,'Press MENU in the clip list thumbnail screen, the chapter thumbnail screen or the time code screen of a clip list. These commands are named in the steps of the manual.',`
Add Sub Clips|||Chooses clips and puts them in the list.|87|add clip edit list
Move Sub Clips|||Puts sub clips in another place in the list.|88|order volgorde
Trim Sub Clip|||Changes the In and Out points of a sub clip.|88|trim in out inkorten
Cue up Inpoint|||While trimming: goes to the In point. Cue up Outpoint does the same for the Out point.|89|
Reset Inpoint|||While trimming: the old In point comes back. Reset Outpoint does the same for the Out point.|89|
Delete Sub Clips|||Takes sub clips out of the list. The clip on the disc stays.|89|remove from list
Set Start Time Code|||Sets the time code at which the clip list starts.|89|clip list timecode start
Reset to Zero|||In the time code screen: sets 00:00:00:00.|90|
Save Preset TC|||In the time code screen: keeps this time code. Recall Preset TC brings it back.|90|
Delete Essence Mark|||In the chapter thumbnail screen: deletes a shot mark.|76|remove marker shot mark
Move Essence Mark|||In the chapter thumbnail screen: moves a shot mark.|76|marker position shot mark
Set Index Picture|||In the expand or chapter thumbnail screen: makes the chosen picture the small picture of the clip.|80|thumbnail`],
dm:['Disc Menu',71,'Hold SHIFT and press SUB CLIP/DISC MENU to open it. There must be a disc in the unit.',`
Load Clip List|||Loads a clip list from the disc, so you can play or change it.|71,90|open edit list laden
Save Clip List|||Saves the clip list under the same name.|71,90|save edit list bewaren
Save Clip List as...|||Saves the clip list under a new name. A disc can hold 99.|71,90|save as
Delete Clip List|||Deletes a clip list from the disc.|71,91|remove list
Clear Clip List|||Empties the clip list in the memory of the unit.|71,91|new list leeg
Load Planning Metadata/Select Drive|||Loads a file with clip names, made before the shoot, from the disc or a USB drive.|71,92|planning metadata clip names usb
Planning Metadata Properties|||Shows what is in the loaded planning file.|71,93|
Clear Planning Metadata|||Takes the planning file out of the memory of the unit.|71,93|
Lock or Delete All Clips|Lock All Clips;Unlock All Clips;Delete All Clips||Works on all clips of the disc. Locked clips are not deleted.|72,83,84|erase all protect all alles wissen
Disc Properties|||Shows ID, titles, length, space left and how often the disc was rewritten.|72,92|disc info space left remaining ruimte
Format Disc|||Erases the whole disc, locked clips too.|72,94|format erase disc schijf wissen
Download Clip via Direct FTP|||Gets a clip from another device on the network.|72,101|copy transfer kopieren
Settings|||Settings for the small pictures and menus.|72|
>SET Key on Thumbnail|Cue up & Still;Cue up & Play||What a press of the PUSH SET knob does with a clip chosen.|72,77|play from thumbnail
>Sort Clip List by...|Name (A-Z);Date (Newest First)||Order of the clip lists.|72,91|sort sorteren
>Sort Planning Metadata by...|Name (A-Z);Date (Newest First)||Order of the planning files.|72,93|
>Display Title|On: Title1 "title1";On: Title2 {title2};Off||Shows a title in place of the clip name.|72,67|clip title
>Planning Clip Name in Clip Info. Area|Off;ASCII Clip Name;Clip Name||Shows the clip name from the planning file.|72,93|
>Disable "Format Disc"|Disable;Enable||Blocks the Format Disc command.|72,94|prevent format
>Select Font|European Alphabet;Korean;Simplified Chinese;Traditional Chinese||Language of clip names, outside Japan.|72,68|language taal
>Select USB Keyboard Language|||Language of a USB keyboard.|72|keyboard toetsenbord
>Select Mouse Pointer Speed|5 Fast;4;3 Middle;2;1 Slow||Speed of a USB mouse.|72,82|mouse muis`]};
const pages={};for(const k in D){const [n,p,what,t]=D[k],items=[];for(const l of t.trim().split('\n')){const [nm,o,def,w,pg,kw]=l.split('|'),sub=nm[0]=='>',c=/^(s|m|hm)/.test(k)&&nm.match(/^([A-Z]?[0-9][0-9A-F]*|[A-Z]\d\w) (.*)/),it={key:nm.replace(/^>/,''),no:c?c[1]:'',n:c?c[2]:nm.replace(/^>/,''),opts:o&&o[0]!='%'?o.split(';').map(s=>{const [a,m]=s.split(/=(.*)/),[f,sh]=a.split('~');return {f,sh:sh||f,m:m||''}}):null,range:o&&o[0]=='%'?o.slice(1):'',def:def||'',what:w,p:pg.split(',').map(Number),kw:kw||''};if(sub)(items.at(-1).sub??=[]).push(it);else items.push(it)}pages[k]={n,p,what,items}}
const flat=k=>pages[k].items.flatMap(i=>[i,...(i.sub||[]).map(s=>({...s,par:i}))]),id=(k,i)=>(i.par?i.par.key+' > ':'')+i.key;
return {pages,flat,id,go:(k,n)=>{const i=flat(k).find(i=>id(k,i)==n||id(k,i).startsWith(n));if(!i)throw Error('no item '+k+' '+n);return id(k,i)+'|'+k}}})();

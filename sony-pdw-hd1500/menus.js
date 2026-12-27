/* Menus of the Sony PDW-HD1500. Source: Operation Manual, 1st Edition (2008). Line: name | choices (; between them, ~ short value, = meaning) | factory value | what | page | search words */
const XDS=(()=>{
const CH='CH1;CH2;CH3;CH4;CH5;CH6;CH7;CH8;CH1/2;CH3/4;CH5/6;CH7/8',PCT='-6dB;-9dB;-12dB;-15dB;-17dB',TR='tr1/2;tr3/4;tr5/6;tr7/8',ED='dis (disable)~dis;ena (enable)~ena',CT='white=white letters on black;black=black letters on white;W/out=white letters with a black outline;B/out=black letters with a white outline',VSD='12H;13H;15H;16H;17H;18H;19H;9H=50i only;10H=50i only;14H=50i only';
const inp=n=>`A${n} INPUT|SDI=sound inside the SDI signal;ANALOG${n%2?1:2}=socket ANALOG AUDIO INPUT ${n%2?1:2};AES/EBU=DIGITAL AUDIO IN ${n<3?'1/2':'3/4'}|SDI|Chooses the sound that goes to channel ${n}.${n==1?' Hold the button for 3 seconds to get SG, the test tone, on all eight channels.':''}|${n<2?40:41}|audio input channel ${n} geluid ingang`;
const D={
f0:['HOME',40,'The first page of the function menu, beside the picture. Press F1 to F6 to change a line.',`
CHAR SEL|ON;OFF;LCD=text only on the front display|OFF|Shows or hides the text over the picture, on the display and on a monitor.|40|character superimpose burn in timecode tekst in beeld
PB/EE|PB=playback;EE=the input signal|PB|Chooses the picture and sound that you get in stop, standby and fast search.|40|e-e input monitor see the input stop ingang zien
REC INH|OFF;ON|OFF|Blocks recording on the disc.|40|record inhibit cannot record protect opnemen blokkeren
CNTR SEL|TC=time code;COUNTER=time recorded or played;UB=user bits|TC|Chooses what the big counter shows.|40|counter teller
TCG SET|||Sets the start value of the time code, or the user bits when CNTR SEL is on UB. Shown only with TCG on INT and PRST/RGN on PRESET.|40,35|timecode start value preset tijdcode instellen`],
f1:['P1 VIDEO',40,'Page P1 of the function menu: picture input and picture levels.',`
V INPUT|HDSDI;i.LINK=needs an optional board;SG=built-in test signal|HDSDI|Chooses the video input. SG shows only after you hold the button for 3 seconds.|40|video input source test signal colour bars ingang kiezen kleurenbalk
VID. PROC|LOCAL=set the levels here;MENU=set the levels in the setup menu|LOCAL|Chooses where you set the picture levels.|40|video processor
VIDEO|%-∞ to +3 dB|PRESET|Level of the picture. When the value flashes, turn the PUSH SET knob.|40|video level brightness helderheid
CHROMA|%-∞ to +3 dB|PRESET|Level of the colour.|40|chroma saturation colour kleur verzadiging
HUE/CHRM PHS|%-30° to +30°|PRESET|Hue, the shade of the colours.|40|hue tint kleurtoon
SETUP/BLACK|%-30 to +30 IRE in 59.94i, -210 to +210 mV in 50i|PRESET|Black level of the picture.|40|black level setup zwartniveau`],
f2:['P2 AUDIO',40,'Page P2 of the function menu: sound inputs 1 and 2 and what you hear.',`
${inp(1)}
${inp(2)}
MONITR L|${CH}|CH1|Sound channel that you hear on the left. A pair such as CH1/2 is a mix.|41|monitor headphones left koptelefoon links
MONITR R|${CH}|CH1|Sound channel that you hear on the right. A pair such as CH1/2 is a mix.|41|monitor headphones right koptelefoon rechts
SPEAKER|OFF;ON|OFF|Turns the speaker of the unit on or off.|41|speaker sound no sound luidspreker
LEVEL MT|OFF;LEFT=2 channels;RIGHT=2 channels;LEFT(4)=4 channels;RIGHT(4)=4 channels;LEFT(8)=8 channels;RIGHT(8)=8 channels|OFF|Puts sound meters over the picture on the video monitor screen.|41|audio meters overlay geluidsmeter`],
f3:['P3 AUDIO',41,'Page P3 of the function menu: sound inputs 3 and 4.','\n'+[3,4].map(inp).join('\n')],
f4:['P4 TC',41,'Page P4 of the function menu: time code.',`
TCG|INT=start value set by you, or the time code on the disc;EXT=TIME CODE IN connector;SDI=time code in the HDSDI input|INT|What the time code generator follows.|41|timecode generator external source jam sync tijdcode
PRST/RGN|PRESET=starts from a value;TC=follows the time code reader;VITC=follows the VITC reader|PRESET|How the time code generator gets its value.|41|preset regen regenerate timecode
RUN MODE|FREE RUN=always runs;REC RUN=runs only while recording|REC RUN|When the time code runs.|41|free run rec run time of day tijdcode loopt
DF/NDF|DF=drop frame;NDF=non-drop frame|DF|Frame count of the time code in 59.94i.|41|drop frame
TCR|TC;VITC|TC|Kind of time code that the counter shows.|41|timecode reader vitc`],
f5:['P5 REF',42,'Page P5 of the function menu: sync.',`
OUT REF|REF=signal at REF.VIDEO INPUT;INPUT=the video input|REF|What the outputs lock to.|42,34|genlock reference sync synchronisatie
SYNC|%-128 to 127||Moves the sync of the HD output by up to 15 µs earlier or later. When the value flashes, turn the PUSH SET knob.|42|sync phase h phase
FINE|%0 to 1023||Fine setting of the sync of the HD output, up to 200 ns.|42|fine phase`],
f6:['P6 OTHER',42,'Page P6 of the function menu.',`
CONV IMP|OFF;ON|OFF|Shows on the display how the picture is converted to SD.|42|down converter status
ERR LOG|||Opens a list of errors.|42|error log fouten`],
hm:['Hour meter',114,'First lines of the setup menu. They only show numbers.',`
H01 OPERATION|||Hours that the unit has been on.|114|hours meter lifetime bedrijfsuren
H02 LASER PARAMETER 0|||Hours that the laser of one optical head gave light. A guide for replacing it. It cannot be reset.|114|laser hours
H03 LASER PARAMETER 1|||The same for the other optical head.|114|laser hours
H11 OPERATION|||Hours that the unit has been on, since the last reset.|114|hours
H13 SEEK RUNNING 0|||Hours that one optical head moved. A guide for replacing the seek motor.|114|seek hours
H14 SPINDLE RUNNING|||Hours that the disc motor turned. A guide for replacing it.|114|spindle hours
H15 LOADING COUNTER|||How often a disc was loaded.|115|load count
H17 SEEK RUNNING 1|||Hours that the other optical head moved.|115|seek hours`],
s0:['Basic menu',91,'The part of the setup menu that is always shown. Press MENU to open it.',`
001 PREROLL TIME|%0 s to 30 s|5 s|Time that the unit goes back before a cue point. Use at least 5 seconds for editing.|91|preroll editing
002 CHARACTER H-POSITION|%00 to 28, hexadecimal|0C|Moves the text over the picture to the left or right.|91|text position timecode burn in tekst positie
003 CHARACTER V-POSITION|%00 to 32, hexadecimal|2A|Moves the text over the picture up or down.|91|text position
005 DISPLAY INFORMATION SELECT|time data & status~T&sta;time data & UB~T&UB=with user bits;time data & CNT~T&CNT=with the counter;time data & timecode~T&T;time data & clip no~T&clp;time data only~time|time data & status|What the text over the picture shows.|92|burn in text timecode only status hide
006 LOCAL FUNCTION ENABLE|all disable~dis;stop & eject~st&ej=only STOP and EJECT work;all enable~ena|stop & eject|Which buttons still work while another device controls the unit.|92|buttons locked remote front panel does nothing knoppen werken niet
007 DISC TIMER DISPLAY|+/-12H~+-12H;24H|+/-12H|Counter in 12 or 24 hours.|92|counter
009 CHARACTER TYPE|${CT}|white|Look of the text over the picture.|92|text style timecode font
011 CHARACTER V-SIZE|x1;x2|x1|Height of the text over the picture.|92|text size bigger groter
012 CONDITION DISPLAY ON VIDEO MONITOR|disable~dis;enable~ena|disable|Shows a green, yellow or red mark for the condition of the disc, on a monitor.|92,38|disc health check condition schijf conditie
013 SYSTEM FREQUENCY SELECT MENU|off;on|off|Set to on to choose another system frequency, 59.94i or 50i. Each frequency has its own menu settings.|92,25|frame rate 50i 59.94i system frequency beeldsnelheid
016 ALARM DISPLAY|off;on (limited)~limit;on|on|Which warnings show on the display.|93,116|alarm messages warnings meldingen
017 SUB STATUS DISPLAY SELECT|off;tc mode~tc;disc remain~rmain=space left in minutes;clip no~clip;playback remain~pbr=time left in the clip|off|Adds more information to the text over the picture.|93|remaining time disc space left resterende tijd
024 MENU CHARACTER TYPE|${CT}|white|Look of the menu text on a monitor.|93|menu text
028 HD CHARACTER|off;f-key=follows CHAR SEL|f-key|Text over the picture on HDSDI OUTPUT 2 (SUPER).|93|superimpose hd clean
029 STORED OWNERSHIP|off;on|off|Allows changes to the owner data in the UMID (country, organization, user).|93,127|umid owner
033 BATTERY END VOLTAGE|10.5V;11.0V;11.5V;12.0V;12.5V;13.0V;13.5V|10.5V|Battery voltage at which the unit turns off. The warning flashes 0.7 V earlier.|93|battery empty accu leeg
034 MENU STATUS DISPLAY ON VIDEO MONITOR|disable~dis;enable~ena|disable|Shows the menu status in the text line, when item 005 is on T&sta.|93|menu bank status
035 CLIP TITLE NAMING SELECT|off;on|off|Lets you give your own titles to clips.|94,77|clip title name naam titel
>TITLE|disable;enable|disable|Gives new clips the title.|94|
>PREFIX|%up to 10 characters|TITLE|First part of the title.|94|
>NUMERIC|%00001 to 99999|00001|First number behind the title.|94|
036 FILE NAMING|||Names of the clip files.|94,78|file name clip name bestandsnaam
>NAMING FORM|C****=standard names;free=your own names|C****|Allows clip files with your own names.|94|
>AUTO NAMING|C****=standard names;title=the title from item 035|C****|Name that new clips get, when NAMING FORM is on free.|94|
B01 RECALL SETUP BANK-1|on||Loads the settings that you saved in bank 1. B02 and B03 do the same for banks 2 and 3.|94|load preset settings laden
B11 SAVE SETUP BANK-1|on||Saves the present settings in bank 1. B12 and B13 do the same for banks 2 and 3.|94|save preset settings bewaren
B20 RESET SETUP MENU|off;on=factory values;bank-4=settings of bank 4||Sets the present menu back.|94|factory reset fabrieksinstellingen`],
s1:['100: Control panel',97,'Part of the extended menu. Turn it on in M40 of the maintenance menu.',`
101 SELECTION FOR SEARCH DIAL ENABLE|dial direct~dial;via search key~key|dial direct|Dial direct: turn the dial to search. Via search key: press SHTL/JOG or VAR/JOG first.|97|jog shuttle dial does nothing draaiwiel
105 REFERENCE SYSTEM ALARM|off;on|on|The STOP button flashes when the sync signal is missing or wrong.|97|stop button flashes blinking knippert sync
107 REC INHIBIT LAMP FLASHING|off=the lamp lights;on=the lamp flashes|off|What the REC INHI lamp does when recording is blocked.|97|rec inhi
108 AUTO EE SELECT|stop/f.fwd/f.rev~S/F/R;stop|stop/f.fwd/f.rev|When you see the input by itself, with PB/EE on EE.|97|e-e input
109 FORCED EE WHEN DISC UNLOAD|on=always the input signal;off=follows PB/EE|on|What you see when there is no disc.|97|no disc e-e
114 AUDIO MONITOR OUTPUT LEVEL|variable~var;fixed|fixed|Variable: the LEVEL knob also sets the AUDIO MONITOR connectors.|97|speaker monitor volume luidspreker
118 KEY INHIBIT SWITCH EFFECTIVE AREA|||What still works when KEY INHI is on.|97|key lock knoppen blokkeren
>FUNCTION-KEY|disable~dis;enable~ena|disable|The function buttons.|97|
>CONTROL PANEL|disable~dis;enable~ena|disable|The other buttons and switches on the front.|97|
119 VARIABLE SPEED LIMIT IN KEY|off (-1 to +2)~off;on (0 to +1)~on|off (-1 to +2)|Speed range of variable playback from the front.|97|slow motion speed
121 FRAME PB MODE|auto=field playback;frame=more detail in still pictures|auto|Playback by field or by frame.|97|still picture sharp stilstaand beeld
130 DISPLAY DIMMER CONTROL|10%;25%;50%;75%;100%|75%|Brightness of the front display.|97|screen brightness scherm helderheid
131 AUDIO VOLUME|each=every knob sets its own channel;all=the CH-1 knob sets all channels|each|What the CH knobs do.|98|master audio level all channels
140 AREA MARKER|off;on|off|Shows the SD picture area on the front display.|98|safe area marker
142 REPEAT MODE|off;play|off|Plays again and again.|98|loop repeat herhalen
143 INDEX PICTURE POSITION|0sec;1sec;2sec;3sec;4sec;5sec;6sec;7sec;8sec;9sec;10sec|0sec|Which picture of a new clip becomes its small picture.|98,48|thumbnail index picture miniatuur`],
s2:['200: Remote control',98,'Part of the extended menu.',`
201 PARA RUN|disable~dis;enable~ena|disable|Lets two or more recorders run together. Set it on all of them.|98|parallel run sync two decks gelijk lopen
214 REMOTE INTERFACE|9PIN=REMOTE(9P) connector;SDI=commands in the HDSDI input|9PIN|Which device controls the unit with the switch on REMOTE.|98,45|remote control camcorder sdi trigger afstandsbediening
257 NETWORK ENABLE|network~net;network & remote(9PIN)~n&9P|network|At which position of the switch the network works.|98|network ftp not working netwerk`],
s3:['300 and 400: Editing',98,'Part of the extended menu.',`
301 VAR SPEED RANGE FOR SYNCHRONIZATION|-2 to +2;wide=-2.20 to +2.20 times|-2 to +2|Speed range of variable playback from the REMOTE(9P) connector.|98|variable speed
320 DIGITAL AUDIO PB PROCESS ON EDIT POINT|cut;fade|fade|Sound at an edit point.|98|click sound edit
344 ASSEMBLE AUTO EDIT POSTROLL RECORDING|off;on|on|Records about 2 more seconds after a clip that a nonlinear editor adds.|99|postroll
401 FUNCTION MODE AFTER CUE-UP|stop;still|stop|What the unit does after it went to a cue point.|99|cue up`],
s5:['500: Disc protection',99,'Part of the extended menu.',`
501 STILL TIMER|%0.5 s to 30 min, or off|8 m|After this time in stop or still, the unit stops the disc to protect it.|99|standby off disc stops by itself schijf stopt vanzelf`],
s6:['600: Time code and data',99,'Part of the extended menu.',`
601 VITC POSITION SEL-1|%12H to 20H in 59.94i, 9H to 22H in 50i|16H|First line for VITC on the SD output. In 50i the factory value is 19H.|99|vitc line
602 VITC POSITION SEL-2|%12H to 20H in 59.94i, 9H to 22H in 50i|18H|Second line for VITC on the SD output. In 50i the factory value is 21H.|100|vitc line
605 TCG REGEN MODE|TC&UB;TC;UB|TC&UB|What the time code generator takes over: time code, user bits or both.|100|regen timecode user bits
607 U-BIT BINARY GROUP FLAG|000=not specified;001=ISO characters;010=not defined;011=not defined;100=not defined;101=page / line;110=not defined;111=not defined|000|Kind of data in the user bits.|100|user bits
611 TC OUTPUT PHASE IN EE MODE|through~thru=as it comes in;video input phase~v-in;video output phase~v-out|video output phase|Timing of TIME CODE OUT while you see the input.|100|timecode out delay
612 TC OUTPUT MUTING IN SEARCH MODE|on;off|on|No time code at TIME CODE OUT during jog and shuttle.|100|timecode out search
651 UMID OUTPUT|off;on|on|Puts the UMID in the SDI output.|100,127|umid
652 UMID SD VANC LINE|${VSD}|17H|Line for the UMID in SD.|100|umid line
653 UMID HD VANC LINE|%9H to 20H|17H|Line for the UMID in HD.|101|umid line
657 ESSENCE MARK SDI OUTPUT|off;on|on|Puts the essence marks in the SDI output.|101|shot mark sdi
660 ESSENCE MARK SD VANC LINE|${VSD}|17H|Line for the essence marks in SD.|101|
665 ESSENCE MARK HD VANC LINE|%9H to 20H|17H|Line for the essence marks in HD.|101|
666 METADATA ITEM OUT|off;on|on|Puts recorded VANC data in the MXF files.|101|vanc mxf metadata`],
s7:['700: Picture',102,'Part of the extended menu.',`
703 BLANK LINE SELECT|||Blanks single lines above the picture on the output.|102|blanking lines
>ALL LINE|- - -=every line apart;blank~blnk;through~thru|- - -|All lines at once.|102|
>LINE|blank~blnk;half;through~thru|blank|There is one setting per line. Lines 12 to 19 in 59.94i (UC), 12 to 20 in 59.94i (J) and 9 to 22 in 50i have blank and through. Only the last line, 20, 21 or 23, has half. In 50i line 23 starts at half.|102|
705 EDGE SUBCARRIER REDUCER MODE|on;off|off|Turn on when you play a composite recording.|102|composite
707 FORCED VERTICAL INTERPOLATION OFF|auto;forced YADD off~off|auto|Smooths up and down movement of the picture in jog and slow playback.|102|jog jitter
710 INTERNAL VIDEO SIGNAL GENERATOR|75% Color Bars~CB75;100% Color Bars~CB100;Multi Burst~MLTBS;10 steps~10STEP;Pulse and Bar~PLSBR;Ramp~RAMP;Black~BLACK;ARIB Color Bars~ARIB CB|75% Color Bars|Test picture that you get with V INPUT on SG.|102|colour bars test pattern kleurenbalk
713 VIDEO SETUP REFERENCE LEVEL|||Black setup on the composite output, in 59.94i.|103|setup 7.5
>OUTPUT LEVEL|0.0%;7.5%|7.5%|The factory value is 7.5% for UC and 0.0% for J.|103|
715 VIDEO GAIN CONTROL|%-2048 to 848|0|Level of the picture.|103|video level
716 CHROMA GAIN CONTROL|%-2048 to 848|0|Level of the colour.|103|chroma level
717 CHROMA PHASE CONTROL|%-128 to 127|0|Hue.|103|hue
718 SETUP LEVEL/BLACK LEVEL|%-272 to 272|0|Black level.|103|black level
719 SYSTEM PHASE SYNC|%-128 to 127|0|Moves the sync of the output.|103|sync phase
720 SYSTEM PHASE SC|%0 to 511|0|Moves the subcarrier of the output.|103|subcarrier phase
726 H BLANKING WIDTH|narrow~narow;wide|narrow|Width of the blanking of the analog output. Use narrow for editing.|103|blanking
728 OUTPUT SCH PHASE|%-512 to 511|0|Subcarrier phase against the sync.|103|sch phase
731 WIDE MODE|||Wide picture information on the SD output.|103|wss 16:9 aspect ratio
>OUTPUT|through~thru=not added;auto=added|through|Adds the information in squeeze mode. Also set the last line of item 703 to through (line 16 in 59.94i J).|103|
740 MASTER LEVEL (HD)|%-2048 to 846|0|Level of the HD outputs.|103|hd level
741 Y LEVEL (HD)|%-2048 to 846|0|Brightness level of the HD outputs.|103|luminance
742 PB LEVEL (HD)|%-2048 to 846|0|PB level of the HD outputs.|103|
743 PR LEVEL (HD)|%-2048 to 846|0|PR level of the HD outputs.|104|
745 SETUP LEVEL (HD)|%-272 to 272|0|Black level of the HD outputs.|104|
746 SYNC PHASE (HD)|%-128 to 127|0|Moves the sync of the HD outputs.|104|
747 FINE (HD)|%0 to 1023|0|Fine setting of the sync of the HD outputs.|104|`],
s8:['800: Sound',104,'Part of the extended menu.',`
802 DIGITAL AUDIO MUTING IN SHUTTLE MODE|off;on|off|No sound during shuttle.|104|mute search
807 AUDIO OUTPUT PHASE|%0 to FF, hexadecimal|80|Moves the digital sound earlier (below 80) or later. 128 steps are about 2.7 ms.|104|audio delay lip sync geluid vertraging
808 INTERNAL AUDIO SIGNAL GENERATOR|silence~silnc;1kHz sine~1kHz|1kHz sine|Test sound that you get with SG.|104|test tone testtoon
815 AUDIO SAMPLING RATE CONVERTER|off;on|off|Converts the sampling rate of the AES/EBU inputs.|104|sample rate aes
823 NON-AUDIO FLAG PB|||Marks the playback as data, not sound.|104|dolby e non-audio
>CH1/CH2|on;auto=follows the disc|auto|CH3/CH4, CH5/CH6 and CH7/CH8 have the same choices.|104|
824 ANALOG LINE OUTPUT SELECT|${TR}|tr1/2|Tracks on ANALOG AUDIO OUTPUT 1 and 2.|104|analog output channels
827 AES/EBU AUDIO OUTPUT SELECT|||Tracks on the DIGITAL AUDIO OUT connectors.|105|aes output channels
>CH1/CH2|${TR}|tr1/2|OUT 1/2.|105|
>CH3/CH4|${TR}|tr3/4|OUT 3/4.|105|
828 SDI AUDIO OUTPUT SELECT|||Tracks in the SDI outputs.|105|sdi embedded output channels
>CH1/CH2|${TR}|tr1/2|Channels 1 and 2.|105|
>CH3/CH4|${TR}|tr3/4|Channels 3 and 4.|105|
834 AUDIO INPUT LEVEL|||What is connected to the ANALOG AUDIO INPUT connectors.|105|microphone mic line microfoon
>CH1|line;mic|line|Connector 1.|105|
>CH2|line;mic|line|Connector 2.|105|
839 AUDIO AGC/LIMITER MODE|mono=each channel apart;stereo=both together|mono|How AGC and the limiter work on channels 1 and 2.|105|agc limiter
840 AUDIO AGC SELECT|off;${PCT}|off|Automatic level for a microphone. It works with VARIABLE on PRESET, and only for inputs on mic.|105|automatic gain agc automatisch
841 AUDIO LIMITER SELECT|off;${PCT}|off|Stops a microphone from getting too loud. It works with VARIABLE on PRESET, and only for inputs on mic.|105|limiter distortion vervorming`],
s9:['900: Digital processing',106,'Part of the extended menu.',`
920 SD-SDI H-ANC CONTROL|||Extra data in the SD output.|106|sd-sdi embedded
>AUDIO 5CH-8CH|off;on|on|Adds sound channels 5 to 8.|106|
>RP188 ATC|off;on|on|Adds the RP188 time code.|106|
930 DOWN CONVERTER MODE (DC)|EDGE CROP~CROP=cuts the sides;LETTER BOX~L-BOX=black bars above and below;SQUEEZE~SQUEZ=pressed together|EDGE CROP|How the HD picture fits on an SD screen.|106|aspect ratio 4:3 letterbox squeeze crop beeldverhouding
931 DOWN CONVERTER LETTER BOX MODE (DC)|16:9;14:9;13:9|16:9|Shape of the picture in letter box.|106|letterbox 14:9
932 H CROP POSITION (DC)|%-120 to 120|0|Moves the picture left or right in edge crop.|106|crop position
934 CROSS COLOR (DC)|%0 to 15|8|Cross colour of the SD picture.|106|
935 DETAIL GAIN (DC)|%0 to 7F, hexadecimal|0|Sharpness of the SD picture.|106|sharpness scherpte
936 LIMITER (DC)|%0 to 3F, hexadecimal|20|Most detail that may be added.|106|
937 CRISP THRESHOLD (DC)|%0 to F, hexadecimal|0|Weak signals below this level are not made sharper.|106|noise
938 LEVEL DEPEND THRESHOLD (DC)|%0 to F, hexadecimal|8|Brightness range that is made sharper.|106|
939 H DETAIL FREQUENCY (DC)|2.6MHz;3.4MHz;3.9MHz;4.6MHz|3.9MHz|Middle frequency of the sharpening.|106|
940 H/V RATIO (DC)|%0 to 7|3|Balance between horizontal and vertical sharpening.|106|
942 V FILTER SELECT|%1 to 3|1|Vertical filter of the SD picture.|106|
943 CROSS COLOR CRISP|%0 to F, hexadecimal|4|Cross colour crisp level of the SD picture.|106|`],
m3:['Maintenance M3: Others',108,'Hold PAGE/HOME and SHIFT and press MENU. M0, M1, M2 and M6 are described only in the Maintenance Manual.',`
M30 SOFTWARE VERSION|||Shows the software version.|108|firmware version
M31 SERIAL NUMBER|||Shows the serial number.|108|serial number serienummer
M36 HOURS METER RESET|||Shows and resets the hour meter.|108|reset hours
M37 AUDIO CONFIG|||Sound levels and kind of sound.|108|audio level reference
>M370: METER HEAD ROOM|20dB;18dB;16dB;12dB;EBUL=only in 50i|20dB|Reference level of the sound.|108|
>M372: NON-AUDIO INPUT|Audio;data|Audio|There is one line for each pair of tracks. Choose data for signals that are not sound.|108|
>M373: INPUT LEVEL|+4dB;0dB;-3dB;-6dB;EBUL=only in 50i|+4dB|Highest level of the analog inputs. CH1/CH2 and CH3/CH4 each have a line.|108|
>M377: OUTPUT LEVEL|+4dB;0dB;-3dB;-6dB;EBUL=only in 50i|+4dB|Reference level of the sound outputs.|108|
M38 F-KEY CONFIG|||Puts your own items in the function menu.|108|assign function menu own page custom eigen menu
>M380: HOME2|||Chooses items for the page HOME2.|108|
>M381: PAGE7 ASSIGN|||Chooses a setup menu item for the page P7.|108|
>M382: PAGE7 NAME|||Name of that item.|108|
>M38F: NV-RAM CONTROL|||Saves the settings of M380 to M382.|108|
M3B VANC RX PARAMETER|||Which extra data (VANC) of the HDSDI input is recorded.|109|vanc captions afd
>M3BD: LINE|%OFF, or 9LINE to 20LINE|OFF|Line with the data.|109|
>M3BD: DID|%00h to FFh||DID of the data.|109|
>M3BD: SDID|%00h to FFh||SDID of the data.|109|
M3C POWER SAVE CONTROL|OFF;ON|OFF|Turns on the power saving mode.|109|power save battery energie besparen
M3D DATE/TIME PRESET|||Sets the date and time.|109,26|clock date time klok datum tijd
M3E USB MEMORY UTIL|||For software updates. See the Maintenance Manual.|109|firmware update
M3F FACTORY SETUP|||Described in the Maintenance Manual only.|109|`],
m4:['Maintenance M4: Setup',109,'Settings for the setup menu itself.',`
M40 EXTENDED MENU|DISABLE~dis;ENABLE~ena|DISABLE|Shows the extended part of the setup menu, items 100 to 999.|109,107|more settings hidden menu missing menu ontbreekt
M41 CUSTOMIZE|DISABLE~dis;ENABLE~ena|DISABLE|Turns on the customize function of the setup menu.|109|
M46 MENU DATA CONTROL|||Backup of the setup menu.|109|backup settings
>M461: MENU STATUS DISPLAY|||Shows in which bank the present settings are saved.|109|
>M462: SAVE MENU DATA|||Saves the setup menu for a short time, for example before a software update.|109|
>M463: LOAD MENU DATA|||Loads the saved settings again.|109|
M47 SETUP BANK4|CURRENT TO BANK4;BANK1 TO BANK4;BANK2 TO BANK4;BANK3 TO BANK4;RESET BANK4||Fills or resets bank 4.|109|bank 4
M48 AUTO BANK RECALL|off;from BANK1;from BANK2;from BANK3;from BANK4|off|Loads a bank each time the unit is turned on.|109|startup settings start instellingen
M49 RESET ALL SETUP|||Sets all menus to the factory values. After this, set the system frequency and the time zone again.|110|factory reset everything fabrieksinstellingen`],
m5:['Maintenance M5: Network',110,'Network settings. Turn the unit off and on after a change.',`
M50 DHCP|DISABLE~dis;ENABLE~ena|DISABLE|Gets the network address by itself.|110|dhcp automatic ip
M51 IP ADDRESS PRESET|%four numbers|192.168.001.010|Network address. Only with DHCP off.|110,111|ip address network adres
M52 SUBNET MASK PRESET|%four numbers|255.255.255.000|Subnet mask. Only with DHCP off.|110|subnet
M53 DEFAULT GATEWAY PRESET|%four numbers|000.000.000.000|Gateway. Only with DHCP off.|110|gateway router
M54 LINK SPEED|AUTO;10Mbps;100Mbps;1000Mbps|AUTO|Speed of the network.|110,112|network speed
M55 DUPLEX|AUTO;Full Duplex;Half Duplex|AUTO|Way of talking on the network.|110,112|duplex
M56 JUMBO FRAME|9014;4088;OFF(1514)|OFF(1514)|Bigger network packets. Works only with LINK SPEED on 1000Mbps, and all other devices must support them.|110|jumbo frame mtu`],
tm:['Thumbnail Menu',56,'Press MENU in the clip thumbnail screen to open it.',`
Clip Information|Date;Time Code;Duration;Sequence Number|Time Code|Text under the small pictures.|61|thumbnail text
Skip Scroll|||Jumps through many small pictures, one tenth of all at a time.|59|scroll fast
Select Index Picture|||Chooses another picture of the clip as its small picture.|62|thumbnail poster frame miniatuur
Clip Properties|||Shows name, title, time code, length and dates of the clip.|62|clip info details
Add Sub Clips|||Adds the chosen clips to the clip list. Quick way: SHIFT and PUSH SET. A list can hold 300.|66|edit list cut montage
Delete Clip|||Deletes the clip. Clip lists that use it are deleted too. Quick way: SHIFT and RESET.|64|erase remove wissen
Lock/Unlock Clip|||Protects the clip against deleting and changes, or ends that. Quick way: SHIFT and STOP.|63|protect beveiligen
Thumbnail Search|||Opens the menu with the ways to search with small pictures.|56|find scene zoeken
Thumbnail View|||Opens the menu with the ways to go to other menus.|56|`],
tl:['Thumbnail Menu of a clip list',66,'Press MENU in the clip list thumbnail screen or the chapter thumbnail screen. These commands are named in the steps of the manual.',`
Add Sub Clips|||Chooses clips and puts them in the list.|67|add clip edit list
Move Sub Clips|||Puts sub clips in another place in the list.|68|order volgorde
Trim Sub Clip|||Changes the In and Out points of a sub clip.|68|trim in out inkorten
Delete Sub Clips|||Takes sub clips out of the list. The clip on the disc stays.|69|remove from list
Set Start Time Code|||Sets the time code at which the clip list starts.|69|clip list timecode start
Delete Shot Mark|||In the chapter thumbnail screen: deletes shot mark 1 or 2.|60|remove marker
Move Shot Mark|||In the chapter thumbnail screen: moves shot mark 1 or 2.|61|marker position
Set Index Picture|||In the expand thumbnail screen: makes the chosen picture the small picture of the clip.|62|thumbnail`],
dm:['Disc Menu',56,'Hold SHIFT and press SUB CLIP/DISC MENU to open it. There must be a disc in the unit.',`
Load Clip List|||Loads a clip list from the disc, so you can play or change it.|56,70|open edit list laden
Save Clip List|||Saves the clip list under the same name.|56|save edit list bewaren
Save Clip List As...|||Saves the clip list under a new name. A disc can hold 99.|56,70|save as
Delete Clip List|||Deletes a clip list from the disc.|56|remove list
Clear Clip List|||Empties the clip list in the memory of the unit.|56|new list leeg
Lock or Delete All Clips|Lock All Clips;Unlock All Clips;Delete All Clips||Works on all clips of the disc. Locked clips are not deleted.|56,63,64|erase all protect all alles wissen
Disc Properties|||Shows name, length, space left and how often the disc was rewritten.|57,72|disc info space left remaining ruimte
Format Disc|||Erases the whole disc, locked clips too.|57,72|format erase disc schijf wissen
Settings|||Settings for the small pictures.|57|
>SET Key on Thumbnail|Cue up & Still;Cue up & Play||What a press of the PUSH SET knob does with a clip chosen.|57,61|play from thumbnail
>Sort Clip List By...|NAME (A-Z);DATE (Newest First)||Order of the clip lists.|57,71|sort sorteren
>Display Title|On;Off||Shows the title in place of the clip name.|57|clip title`]};
const pages={};for(const k in D){const [n,p,what,t]=D[k],items=[];for(const l of t.trim().split('\n')){const [nm,o,def,w,pg,kw]=l.split('|'),sub=nm[0]=='>',c=/^(s|m|hm)/.test(k)&&nm.match(/^([A-Z]?[0-9][0-9A-F]*|[A-Z]\d\w) (.*)/),it={key:nm.replace(/^>/,''),no:c?c[1]:'',n:c?c[2]:nm.replace(/^>/,''),opts:o&&o[0]!='%'?o.split(';').map(s=>{const [a,m]=s.split(/=(.*)/),[f,sh]=a.split('~');return {f,sh:sh||f,m:m||''}}):null,range:o&&o[0]=='%'?o.slice(1):'',def:def||'',what:w,p:pg.split(',').map(Number),kw:kw||''};if(sub)(items.at(-1).sub??=[]).push(it);else items.push(it)}pages[k]={n,p,what,items}}
const flat=k=>pages[k].items.flatMap(i=>[i,...(i.sub||[]).map(s=>({...s,par:i}))]),id=(k,i)=>(i.par?i.par.key+' > ':'')+i.key;
return {pages,flat,id,go:(k,n)=>{const i=flat(k).find(i=>id(k,i)==n||id(k,i).startsWith(n));if(!i)throw Error('no item '+k+' '+n);return id(k,i)+'|'+k}}})();

/* Menus of the Sony XDS-PD1000 and XDS-PD2000. Source: Operation Manual, 1st Edition. Line: name | choices (; between them, ~ short value, = meaning) | factory value | what | page | search words */
const XDS=(()=>{
const A='SDI=sound inside the SDI signal;ANALOG#=socket ANALOG AUDIO INPUT #;AES/EBU@=DIGITAL AUDIO IN %;DVB-ASI=needs the optional PDBK-202',V='HD-SDI and SD-SDI',CH='CH1;CH2;CH3;CH4;CH5;CH6;CH7;CH8;CH1/2;CH3/4;CH5/6;CH7/8',PH='%-128 to 127',U=' Not shown in 23.98P.',VL='%9H to 20H in 1080 modes, 9H to 25H in 720 modes';
const inp=n=>`A${n} INPUT|${A.replace(/#/g,n%2?1:2).replace('@',n).replace('%',['1/2','3/4','5/6','7/8'][n-1>>1])}|SDI|Chooses the sound that goes to channel ${n}.|42|audio input channel ${n} geluid ingang`;
const vol=n=>`A${n} VOL|%-200 to 200|0|Level of sound channel ${n}. The range is from silent to +12 dB. Works only with the VARIABLE switch on REC or PB and item 131 on "each".|43|audio level gain channel ${n} volume geluidsniveau`;
const HEXQ='%00 to ',PID=(n,d)=>`>${n}|%30 to 1FFE, hexadecimal|${d}|Packet number (PID) of this part of the DVB-ASI output. Each PID must be different.|${/PMT|PCR/.test(n)?87:88}|dvb asi pid`;
const D={
f0:['HOME',41,'The first page of the function menu, beside the picture. Press F1 to F6 to change a line.',`
CHAR SEL|ON;OFF|ON|Shows or hides the text over the picture, on the display and on a monitor.|41|character superimpose burn in timecode tekst in beeld
CNTR SEL|TC=time code;COUNTER=time recorded or played;UB=user bits|TC|Chooses what the big counter shows.|41|counter teller
TCG SET|||Sets the start value of the time code. Shown only with TCG on INT and PRST/RGN on PRESET. With CNTR SEL on UB it is UBG SET and sets the user bits.|41,38|timecode start value preset tijdcode instellen
MONITR L|${CH}|CH1|Sound channel that you hear on the left. A pair such as CH1/2 is a mix.|41|monitor headphones left koptelefoon links
MONITR R|${CH}|CH2|Sound channel that you hear on the right. A pair such as CH1/2 is a mix.|42|monitor headphones right koptelefoon rechts
OUT REF|REF=signal at REF. VIDEO INPUT;INPUT=the video input|REF|What the outputs lock to.|42|genlock reference sync synchronisatie`],
f1:['P1 INPUT',42,'Page P1 of the function menu: picture and sound inputs.',`
INT SG|OFF;ON|OFF|Records the built-in test signal in place of the input. Choose the picture in item 710 and the tone in item 808.|42|colour bars test signal tone kleurenbalk testsignaal
V INPUT|HDSDI;SDSDI;DVB-ASI=needs the optional PDBK-202|HDSDI|Chooses the video input. In 23.98P it is always HDSDI.|42|video input source hd sd sdi ingang kiezen
${[1,2,3,4].map(inp).join('\n')}`],
f2:['P2 INPUT',42,'Page P2 of the function menu: sound inputs 5 to 8.','\n'+[5,6,7,8].map(inp).join('\n')],
f3:['P3 AUDIO',43,'Page P3 of the function menu: sound levels 5 to 8.','\n'+[5,6,7,8].map(vol).join('\n')],
f4:['P4 TC',43,'Page P4 of the function menu: time code.',`
TCG|INT=start value set by you;EXT=TIME CODE IN socket;SYS=SYSTEM TC INPUT socket;SDI=time code in the SDI input|INT|What the time code generator follows.|43|timecode generator external source jam sync tijdcode
PRST/RGN|PRESET=starts from a value;TC=follows the time code reader;VITC=follows the VITC reader|PRESET|How the time code generator gets its value.|43|preset regen regenerate timecode
RUN MODE|FREE RUN=always runs;REC RUN=runs only while recording|REC RUN|When the time code runs.|43|free run rec run time of day tijdcode loopt
DF/NDF|DF=drop frame;NDF=non-drop frame|DF|Frame count for 59.94i, 59.94P and 29.97P.|43|drop frame
PDPSET|24F TC=time code of the A frame;30F TC=time code after pulldown||Time code for pulldown, in 1080/59.94i, 1080/29.97P and 720/59.94P.|43|pulldown 23.98
TCR|TC;VITC|TC|Kind of time code that the counter shows.|43|timecode reader vitc`],
f5:['P5 OTHER',43,'Page P5 of the function menu.',`
INDEX|||Makes the still picture that you see the small picture of the clip.|43,65|thumbnail index picture poster frame miniatuur`],
hm:['Hour meter',100,'First lines of the setup menu. They only show numbers.',`
H01 OPERATION HOURS|||Hours that the unit has been on.|100|hours meter lifetime bedrijfsuren
H02 LASER PARAMETER 0|||Hours that the laser of one optical head gave light. A guide for replacing it.|100|laser hours
H11 OPERATION HOURS|||Hours that the unit has been on, since the last reset.|100|hours
H13 SEEK RUNNING HOURS 0|||Hours that one optical head moved. A guide for replacing the seek motor.|100|seek hours
H14 SPINDLE RUNNING HOURS|||Hours that the disc motor turned. A guide for replacing it.|100|spindle hours
H15 LOADING COUNTER|||How often a disc was loaded.|100|load count`],
s0:['Basic menu',75,'The part of the setup menu that is always shown. Press MENU to open it.',`
002 CHARACTER H-POSITION|%00 to 28, hexadecimal|0C|Moves the text over the picture to the left or right. In 720 modes the factory value is 0B.|75|text position timecode burn in tekst positie
003 CHARACTER V-POSITION|%00 to 32, hexadecimal|2A|Moves the text over the picture up or down. In 720 modes the factory value is 29.|75|text position
005 DISPLAY INFORMATION SELECT|time data & status~T&sta;time data & UB~T&UB;time data & CNT~T&CNT;time data & timecode~T&T;time data only~time|time data & status|What the text over the picture shows.|75|burn in text timecode only status hide
006 LOCAL FUNCTION ENABLE|all disable~dis;stop & eject~st&ej=only STOP and EJECT work;all enable~ena|stop & eject|Which play and record buttons still work while another device controls the unit.|76|buttons locked remote front panel does nothing knoppen werken niet
013 SYSTEM FREQUENCY SELECT MENU|off;on|off|Set to on and press PUSH SET to choose another system frequency.|76,37|frame rate 50i 59.94i 25p 720 system frequency beeldsnelheid
027 SD CHARACTER|||Text over the picture on the SD outputs and the display.|76|superimpose sd
>SD-SDI2|off;on|on|Text on SD-SDI OUTPUT 2 (SUPER).${U}|76|
>MONITOR SD|off;all=both;comp=COMPOSITE OUTPUT 2 only;sdi=SD-SDI MONITOR only|all|Text on SD-SDI MONITOR and COMPOSITE OUTPUT 2.${U}|76|
>LCD/VGA|off;on|on|Text on the front display and the MONITOR (VGA) socket.|76|
028 HD CHARACTER|||Text over the picture on the HD outputs.|76|superimpose hd
>HD-SDI2|off;on|on|Text on HD-SDI OUTPUT 2 (SUPER).|76|
>MONITOR HD|off;sdi|sdi|Text on HD-SDI MONITOR OUTPUT.|76|
031 RECORDING FORMAT|HD422;420HQ;IMX 50Mbps~IMX50;DVCAM|HD422|The format in which the unit records.|76|codec recording format xdcam imx dvcam opnameformaat
B01 RECALL SETUP BANK-1|on||Loads the settings that you saved in bank 1. B02 and B03 do the same for banks 2 and 3.|77|load preset settings laden
B11 SAVE SETUP BANK-1|on||Saves the present settings in bank 1. B12 and B13 do the same for banks 2 and 3.|77|save preset settings bewaren
B20 RESET SETUP MENU|on||Sets the present menu back to the factory values.|77|factory reset fabrieksinstellingen`],
s1:['100: Control panel',79,'Part of the extended menu. Turn it on in M40 of the maintenance menu.',`
101 SELECTION FOR SEARCH DIAL ENABLE|dial direct~dial=turning the dial is enough;via search key~key=press SHTL/JOG or VAR/JOG first|dial direct|How you start shuttle, jog or variable speed.|79|jog wheel dial draaiknop
114 AUDIO MONITOR OUTPUT LEVEL|variable~var=with the LEVEL knob;fixed|fixed|Lets the LEVEL knob change AUDIO MONITOR OUTPUT too.|79|monitor volume level knob
121 FRAME PB MODE|auto=fields;frame=whole frames, with more detail in stills|auto|Fields or frames during variable speed.|79|still picture detail stilstaand beeld
130 DISPLAY DIMMER CONTROL|10%;25%;50%;75%;100%|75%|Brightness of the display.|79|brightness lcd dim display helderheid
131 AUDIO VOLUME|each=a knob for each channel;all=the CH-1 knob for all channels|each|What the four sound knobs do.|79|all ch master volume audio knobs
155 STREAM CHASE|disable (disc style)~disc;enable (growing style)~ena|disable (disc style)|Lets another device read a clip over CIFS while it is still recording. Ask the maker of your editing program if it can read these files.|79|growing file edit while recording cifs network`],
s2:['200: Remote control',79,'Part of the extended menu.',`
208 PROTOCOL FOR REMOTE(9P)|||How the unit talks on the REMOTE (9P) socket.|79|rs-422 vdcp 9-pin controller afstandsbediening
>#2 (PB)|VTR=Sony 9-pin protocol;VDCP||Protocol of the playback port.|79|
212 VIDEO REMOTE CONTROL SELECT|menu;remote (down converter)~dc;remote (up converter)~uc|menu|Lets an HKDV-900 on VIDEO CONTROL adjust the picture.${U}|80|hkdv-900 video control`],
s3:['300 and 500: Editing and disc',80,'Part of the extended menu.',`
320 DIGITAL AUDIO PB PROCESS ON EDIT POINT|cut;fade=fade out and in|fade|Sound where two clips meet. A cut can give a click.|80|audio click clip change tik
501 STILL TIMER|%0.5 sec to 30 min, or off|8 min|Time before the disc drive goes to standby off when the disc is stopped. This protects the disc and the laser.|80|standby off disc stop timer`],
s6:['600: Time code and metadata',80,'Part of the extended menu.',`
601 VITC POSITION SEL-1|%Line 12H to 20H (59.94i, 59.94P, 29.97P) or 9H to 22H (50i, 50P, 25P)|16H|Line for VITC in the SD output. In 50i, 50P and 25P the factory value is 19H.${U}|80|vitc line
602 VITC POSITION SEL-2|%Line 12H to 20H (59.94i, 59.94P, 29.97P) or 9H to 22H (50i, 50P, 25P)|18H|Second line for VITC in the SD output. In 50i, 50P and 25P the factory value is 21H.${U}|81|vitc line
605 TCG REGEN MODE|TC&UB;TC;UB|TC&UB|What is copied when the time code follows another source.|81|regen user bits
607 U-BIT BINARY GROUP FLAG|000:not specified~000;001:iso character~001;010:unassigned-1~010;011:unassigned-2~011;100:unassigned-3~100;101:page / line~101;110:unassigned-4~110;111:unassigned-5~111|000:not specified|Marks what the user bits contain.|81|user bits
618 UPCONV EMBEDDED VITC|VITC;LTC|VITC|Time code of an SD clip that goes into the HD-SDI output.${U}|81|sd clip timecode upconvert
619 VITC|off;on|on|Records the VITC of the unit in IMX recordings.${U}|81|vitc imx
638 TIME CODE FOR VDCP CONTROL|REC:VDCP PB:TC~VDCP;REC:TCG PB:TC~menu;REC:VDCP PB:Zero Base~VDCP/0;REC:TCG PB:Zero Base~menu/0|REC:VDCP PB:TC|Time code that is used when a VDCP controller records or cues.|82|vdcp cue zero base
651 UMID SDI OUTPUT|off;on|on|Puts the UMID in the SDI output.|82|umid
652 UMID SD VANC LINE|12H;13H;15H;16H;17H;18H;19H|17H|Line for the UMID in SD. In 50i, 50P and 25P the choices are 9H, 10H and 12H to 18H.${U}|82|umid
653 UMID HD VANC LINE|${VL}|17H|Line for the UMID in HD.|82|umid
657 ESSENCE MARK SDI OUTPUT|off;on|on|Puts the shot marks in the SDI output.|82|shot mark
660 ESSENCE MARK SD VANC LINE|12H;13H;15H;16H;17H;18H;19H|17H|Line for the shot marks in SD. In 50i, 50P and 25P the choices are 9H, 10H and 12H to 18H.${U}|82|shot mark
665 ESSENCE MARK HD VANC LINE|${VL}|17H|Line for the shot marks in HD.|82|shot mark
666 METADATA ITEM OUT|off;on|on|Writes the recorded VANC data into the MXF files.|82|vanc mxf captions
668 USER META DATA OUTPUT IN MXF|off;on|on|Writes the user metadata into the MXF files.|82|metadata mxf`],
s7:['700: Video',83,'Part of the extended menu.',`
703 BLANK LINE SELECT|||Blanks lines above the picture, line by line. When "through" is chosen for ALL LINE, no line is blanked.${U}|83|vertical blanking lines
>ALL LINE|- - -=each line separately;blank~blnk;throu~thru|- - -|Sets all lines at once.|83|
>LINE 12 to 19|blank~blnk;throu~thru|blank|Lines 12 to 19 in 59.94i, 59.94P and 29.97P, outside Japan. Other modes have other lines.|83|
>LINE 20|blank~blnk;half;throu~thru|blank|Line 20 in 59.94i, 59.94P and 29.97P, outside Japan.|83|
705 EDGE SUBCARRIER REDUCER MODE|on;off|off|Turns the edge subcarrier reducer on or off.${U}|83|esr
707 FORCED VERTICAL INTERPOLATION OFF|auto;forced YADD off~off|auto|During jog and variable speed the unit makes the picture jump less up and down. This turns that off.|83|jog picture jumps springend beeld
710 INTERNAL VIDEO SIGNAL GENERATOR|Off~OFF;75% Color Bars~CB75;100% Color Bars~CB100;Multi Burst~MLTBS;10 steps~10STP;Pulse and Bar~PLSBR;Ramp~RAMP;Black~BLACK;ARIB Color Bars~ARBCB|75% Color Bars|The test picture that INT SG gives.|83|test signal colour bars black kleurenbalk
713 VIDEO SETUP REFERENCE: OUTPUT LEVEL|0.0%;7.5%|7.5%|Setup level that is added to the composite output, in 59.94i, 59.94P and 29.97P. The factory value for Japan is 0.0%.|84|setup pedestal composite
715 VIDEO GAIN CONTROL|%-2048 to 848|0|Video level of the SD output.${U}|84|sd video level gain niveau
716 CHROMA GAIN CONTROL|%-2048 to 848|0|Colour level of the SD output.${U}|84|saturation colour sd verzadiging
717 CHROMA PHASE CONTROL|${PH}|0|Colour phase of the SD output.${U}|84|hue colour sd
718 SETUP LEVEL/BLACK LEVEL|%-272 to 272|0|Black level of the SD output.${U}|84|black level sd zwartniveau
719 SYSTEM PHASE SYNC|${PH}|0|Sync timing of the SD output.${U}|84|h phase timing
720 SYSTEM PHASE SC|%0 to 511|0|Subcarrier phase of the SD output.${U}|84|subcarrier timing
723 INPUT VIDEO BLANKING|||Blanks lines above the picture before recording.|84|blanking input
>ALL LINE|---=each line separately;blank~blnk;throu~thru|---|Sets all lines at once.|84|
>LINE12- to LINE20|blank~blnk;throu~thru|throu|Lines 12 to 20 in 59.94i, 59.94P and 29.97P. In 50i, 50P and 25P these are lines 9 to 22.|84|
726 H BLANKING WIDTH|narrow~narow;wide|narrow|Width of the black edge at the sides of the analog picture. Always use narrow for SDI.${U}|84|horizontal blanking
728 OUTPUT SCH PHASE|%-512 to 511|0|Phase between subcarrier and sync.${U}|84|sch phase
731 WIDE MODE|||Records and gives the widescreen mark.${U}|85|widescreen 16:9 wss
>INPUT|auto;on;off|auto|Stores the widescreen mark while recording.|85|
>OUTPUT|through~thru;auto|through|Adds the widescreen mark to the output with the squeeze mode of the down-converter. Also set the line in item 703 to throu.|85|
740 MASTER LEVEL (HD)|%-2048 to 846|0|Level of Y, PB and PR together in HD.|85|hd video level gain
741 Y LEVEL (HD)|%-2048 to 846|0|Brightness signal level in HD.|85|hd luminance
742 PB LEVEL (HD)|%-2048 to 846|0|Level of the PB colour signal in HD.|85|hd colour
743 PR LEVEL (HD)|%-2048 to 846|0|Level of the PR colour signal in HD.|85|hd colour
745 SETUP LEVEL (HD)|%-272 to 272|0|Black level in HD.|85|hd black level zwart
746 SYNC PHASE (HD)|${PH}|0|Sync timing of the HD output.|85|hd timing genlock
747 FINE (HD)|%0 to 1023|0|Fine sync timing of the HD output.|85|hd timing`],
s8:['800: Audio',85,'Part of the extended menu.',`
802 DIGITAL AUDIO MUTING IN SHUTTLE MODE|off;on|off|Mutes the sound during shuttle.|85|mute shuttle geluid uit
807 AUDIO OUTPUT PHASE|%0 to FF, hexadecimal|80|Timing of the digital sound outputs. Lower than 80 is earlier, higher is later. The full step of 80 is about 2.7 ms.|86|audio delay lip sync vertraging
808 INTERNAL AUDIO SIGNAL GENERATOR|off;silence~silnc;1kHz sine~1kHz=at -20 dB FS|1kHz sine|The test tone that INT SG gives.|86|test tone 1 khz testtoon
815 AUDIO SAMPLING RATE CONVERTER|off;on|off|Sampling rate converter for the AES/EBU inputs.|86|src aes sample rate
823 NON-AUDIO FLAG PB|||Marks the digital sound outputs as data that is not sound.|86|dolby non-audio data
>CH1/CH2 to CH7/CH8|on;auto=follows the recording|auto|There is one line for each pair: CH1/CH2, CH3/CH4, CH5/CH6 and CH7/CH8.|86|
824 ANALOG LINE OUTPUT SELECT|tr1/2;tr3/4;tr5/6;tr7/8|tr1/2|Tracks that go to ANALOG AUDIO OUTPUT 1 and 2.|86|xlr output tracks
828 SDI AUDIO OUTPUT SELECT|||Tracks that go to the SDI sound channels.|86|sdi audio channels
>CH1/CH2|tr1/2;tr3/4;tr5/6;tr7/8|tr1/2|Tracks for SDI channels 1 and 2.|86|
>CH3/CH4|tr1/2;tr3/4;tr5/6;tr7/8|tr3/4|Tracks for SDI channels 3 and 4.|86|
831 TS OUT AUDIO MODE|4ch;2ch|2ch|Number of sound channels in the DVB-ASI output. Needs the PDBK-202.${U}|86|dvb asi audio`],
s9:['900: Outputs and DVB-ASI',86,'Part of the extended menu.',`
920 SD-SDI H-ANC CONTROL|||Extra data in the SD-SDI output.|86|embedded audio sd
>AUDIO 5CH-8CH|off;on|on|Sound channels 5 to 8 in SD-SDI.|86|
>RP188 ATC|off;on|on|Time code in SD-SDI.|86|
925 HDMI OUTPUT SELECT|1080i;480i;480P|1080i|Picture size at HDMI, in 59.94i and 29.97P. In 50i and 25P: 1080i, 576i, 576P. In 59.94P: 720P, 480i, 480P.${U}|87|hdmi resolution resolutie
926 DVB-ASI SETTING|||Settings for DVB-ASI. Needs the PDBK-202.${U}|87|dvb asi transport stream
>I/O MODE|input~in;output~out|output|Uses DVB-ASI as an input or an output.|87|
>TS MODE|HDV;Manual~manu|HDV|HDV, or a bit rate that you choose. Not in 720P.|87|
>ENC RATE(Mbps)|%15.00 to 43.25|25.00|Bit rate, with TS MODE on Manual.|87|
>RESOLUTION|1440;1920|1440|Pixels on a line in 1080i. Under 35 Mbps it is always 1440.|87|
>PROGRAM NUMBER|%1 to 65535|100|Number of the program in the DVB-ASI signal.|87|
>OUTPUT MODE|Packet~packt;Burst|Packet|How the packets are sent.|87|
>PACKET LENGTH|188Byte~188B;204Byte~204B|188Byte|Length of a packet.|87|
>META PACKET OUT|on;off|off|Sends the metadata packets too.|87|
${[['PID(PMT)',81],['PID(PCR)',134],['PID(VIDEO)',810],['PID(AUDIO)',814],['PID(AUX1)',815],['PID(AUX2)',811]].map(a=>PID(...a)).join('\n')}`],
sd:['930: Down-converter',88,'Part of the extended menu. HD to SD.',`
930 DOWN CONVERTER MODE|EDGE CROP~CROP=cuts off the sides;LETTER BOX~L-BOX=bars above and below;SQUEEZE~SQUEZ=squeezed sideways|EDGE CROP|How an HD picture fits in SD.${U}|88|4:3 letterbox crop squeeze sd
931 DOWN CONVERTER LETTER BOX MODE|16:9;14:9;13:9|16:9|Picture shape with LETTER BOX.${U}|88|letterbox 14:9
932 H CROP POSITION (DC)|%-120 to 120|0|Moves the cut to the left or right, with EDGE CROP.${U}|88|crop position
934 CROSS COLOR (DC)|%0 to 15|8|Reduces false colours.${U}|88|cross colour
935 DETAIL GAIN (DC)|%0 to 7FH|0|Sharpness of the edges.${U}|88|sharpness detail scherpte
936 LIMITER (DC)|%0 to 3FH|20H|Most detail that is added.${U}|88|detail limiter
937 CRISP (DC)|%0 to FH|0|Leaves out small signals, so noise is not sharpened.${U}|88|detail noise
938 LEVEL DEPEND THRESHOLD (DC)|%0 to FH|8|Brightness range that is sharpened.${U}|89|detail
939 H DETAIL FREQUENCY (DC)|2.6MHz;3.4MHz;3.9MHz;4.6MHz|3.9MHz|Fineness of the detail that is sharpened.${U}|89|detail frequency
940 H/V RATIO (DC)|%0 to 7|3|Balance between sharpening across and down.${U}|89|detail ratio
942 V FILTER SELECT (DC)|%1 to 3|1|Vertical filter. A higher number gives more vertical detail. Only in 1080 modes.${U}|89|vertical filter
943 CROSS COLOR CRISP (DC)|%0 to FH|4|Threshold for the false colour filter.${U}|89|cross colour`],
su:['950: Up-converter',89,'Part of the extended menu. SD to HD.',`
950 UP CONVERTER MODE|EDGE CROP~CROP;LETTER BOX~L-BOX;SQUEEZE~SQUEZ|EDGE CROP|How an SD picture fits in HD.${U}|89|upconvert sd to hd
951 H CROP POSITION (UC)|%-120 to 120|0|Moves the cut to the left or right, with EDGE CROP.${U}|89|crop
952 LETTER BOX POSITION (UC)|%-120 to 120|0|Moves the cut up or down, with LETTER BOX.${U}|89|letterbox
953 UP CONVERTER PROCESS|FIELD;ADAPTIVE~ADAPT=chooses by itself|ADAPTIVE|Makes HD from fields, or lets the unit choose fields or frames.${U}|89|interlace
954 DETAIL GAIN (UC)|${HEXQ}7F, hexadecimal|40|Sharpness of the edges.${U}|89|sharpness detail
955 LIMITER (UC)|${HEXQ}3F, hexadecimal|20|Most detail that is added.${U}|89|limiter
956 CRISP THRESHOLD (UC)|${HEXQ}0F, hexadecimal|08|Leaves out small signals, so noise is not sharpened.${U}|89|noise detail
957 LEVEL DEPEND THRESHOLD (UC)|${HEXQ}0F, hexadecimal|08|Brightness range that is sharpened.${U}|89|detail
958 H DETAIL FREQUENCY (UC)|3.2MHz;4.5MHz;5.0MHz;4.0MHz|5.0MHz|Fineness of the detail that is sharpened.${U}|89|detail frequency
959 H/V RATIO (UC)|${HEXQ}07, hexadecimal|03|Balance between sharpening across and down.${U}|89|detail ratio
965 IMAGE ENHANCER (INPUT UP CONVERTER)|||Separate up-converter settings for an SD input.${U}|90|sd input upconvert
>ENH SETTING|pb=same as items 950 to 959;input=use the lines below|pb|Which settings an SD input uses.|90|
>CONVERT|EDGE CROP~CROP;LETTER BOX~L-BOX;SQUEEZE~SQUEZ|EDGE CROP|As item 950.|90|
>H CROP P|%-120 to 120|0|As item 951.|90|
>L BOX P|%-120 to 120|0|As item 952.|90|
>CNV PROC|FIELD;ADAPTIVE~ADAPT|ADAPTIVE|As item 953.|90|
>DETAIL|${HEXQ}7F, hexadecimal|40|As item 954.|90|
>LIMITER|${HEXQ}3F, hexadecimal|20|As item 955.|90|
>CRISP|${HEXQ}0F, hexadecimal|08|As item 956.|90|
>DEPEND|${HEXQ}0F, hexadecimal|08|As item 957.|90|
>H DETL F|3.2MHz;4.5MHz;5.0MHz;4.0MHz|5.0MHz|As item 958.|90|
>HV RATIO|${HEXQ}07, hexadecimal|03|As item 959.|90|`],
m2:['Maintenance M2 and M3',92,'Hold PAGE/HOME and SHIFT and press MENU to open the maintenance menu.',`
M22 OPTION SETTING|||Tells the unit which options are built in.|92|options installed
>REDUNDANT PSU|ON;OFF|OFF|Turn on when the second power supply XDBK-101 is built in.|92|backup power second psu
>DVB-ASI I/O|on;off|off|Turn on when the PDBK-202 board is built in.|92|
M30 SOFTWARE VERSION|||Shows the software version.|92|firmware version versie
M31 SERIAL NUMBER|||Shows the serial number and the MAC address.|92|mac address serienummer
M33 FILE I/F CONFIG: FOLDER STYLE|xdcam style~xdcam=as older XDCAM devices;xds style~xds=for several media|xds style|Folders that a computer sees over FTP or CIFS.|92|ftp folders cifs mappen
M36 HOURS METER RESET|||Sets H11, H13, H14 or H15 back to zero.|92|reset hours
M37 AUDIO CONFIG|||Levels and kind of sound.|93|audio reference headroom
>M370: HEAD ROOM|-20dB;-18dB;-16dB;-12dB;EBUL=only in 50i and 25P|-20dB|Reference level of the sound.|93|
>M371: DATA LEN|16bit x 8ch~16x8;24bit x 4ch~24x4|16bit x 8ch|Sound channels in IMX recordings.|93|
>M372: NON-AUDIO INPUT|audio~Audio;data=not sound|audio|There is one line for each pair of tracks. Choose data for signals that are not sound.|93|
>M373: IN LEVEL|+4dB;0dB;-3dB;-6dB;EBUL=only in 50i and 25P|+4dB|Input level, for the odd and the even channels.|93|
>M377: OUT LEVEL|+4dB;0dB;-3dB;-6dB;EBUL=only in 50i and 25P|+4dB|Reference level of the sound outputs.|93|
M395 FRMT DISC|disable~dis;enable~ena|disable|Allows Format Disc in the Clip Menu.|93|cannot format disc schijf formatteren
M396 VERIFY DISC|OFF;ON|OFF|Checks a disc while it is recorded.|93|verify
M3B VANC RX PARAMETER|||Which extra data (VANC) of the HD-SDI input is recorded.|94|vanc captions afd
>M3B0: VANC RX PACKET|||Records the packet with the LINE, DID and SDID that you set.|94|
>M3B1: LINE1 SEL|%OFF, or 9LINE to 20LINE (25LINE in 720 modes)|OFF|First line that is recorded.|94|
>M3B2: LINE2 SEL|%OFF, or 9LINE to 20LINE (25LINE in 720 modes)|OFF|Second line that is recorded.|94|
M3D DATE/TIME PRESET|||Sets the date, time and time zone.|94|clock date time klok datum tijd
M3F FACTORY SETUP|||Described in the Maintenance Manual only.|94|`],
m4:['Maintenance M4 to M6',94,'Setup menu, network and drive.',`
M40 EXTENDED MENU|DISABLE~dis;ENABLE~ena|DISABLE|Shows the extended part of the setup menu, items 100 to 999.|94,91|more settings hidden menu missing menu ontbreekt
M49 RESET ALL SETUP|||Sets all menus to the factory values. After this, set the system frequency and the time zone again.|94|factory reset everything fabrieksinstellingen
M50 DHCP|DISABLE~dis;ENABLE~ena|DISABLE|Gets the network address by itself.|94|dhcp automatic ip
M51 IP ADDRESS|%four numbers|192.168.001.010|Network address. Only with DHCP off.|95|ip address network adres
M52 SUBNET MASK|%four numbers|255.255.255.000|Subnet mask. Only with DHCP off.|95|subnet
M53 DEFAULT GATEWAY|%four numbers|000.000.000.000|Gateway. Only with DHCP off.|95|gateway router
M54 LINK SPEED|AUTO~auto;1Gbps FullDuplex~1G F;100Mbps FullDuplex~100 F;100Mbps HalfDuplex~100 H;10Mbps FullDuplex~10 F;10Mbps HalfDuplex~10 H|AUTO|Speed of the network.|95|network speed
M56 JUMBO FRAME|4088;OFF(1514)|OFF(1514)|Bigger network packets. All devices in between must support them, and LINK SPEED must be 1Gbps FullDuplex.|95|jumbo frame mtu
M5F RESET NET CONFIG|||Sets the network to the factory values.|95|network reset
D0 DRIVE MAINTENANCE|||Maintenance of the disc drive.|95|drive
D1 SSD/HDD|||Internal storage.|95|storage
>D11: RAID|on;off|off|Turn on when the XDBK-102 drive is built in.|95|
>D13: FORMAT|||Erases the internal storage.|95|format storage erase wissen`],
cm:['Clip Menu',61,'Press MENU in a clip list to open it.',`
Delete Clips|Delete Selected Clips;Delete All Clips||Deletes clips. Quick way: SHIFT and RESET. Locked clips stay.|61,64|erase remove wissen
Lock Unlock Clips|Lock Selected Clips;Lock All Clips;Unlock Selected Clips;Unlock All Clips||Protects clips against deleting and changes. Quick way: SHIFT and STOP.|61,64|protect beveiligen
Set Clip Flag|OK;NG;KP(KEEP);none=removes the flag||Marks clips as good, no good or keep.|61,64|flag mark good bad markeren
Format Disc|||Erases a disc. First set M395 to enable. A finalized disc cannot be formatted.|62,66|format erase disc schijf wissen
Finalize Disc|||Closes a write-once disc. After that nothing can be added.|62,66|finalize afsluiten`],
cf:['Clip F Menu',62,'Press PAGE/HOME or F1 to F6 in a clip list to open it.',`
CLIP INFO|DATE;TC=time code of the first frame;DURATION;SQ NO.=number|TC|Text under the small pictures. Not in the details view.|62|thumbnail info
CLIP PROPERTY|||Shows the properties of the clip.|62|properties details
FOLDER|CLIP;XDROOT;BPAV|CLIP|Folder of the disc that you see.|62|user data folder map
EXPAND|||Divides the clip into 12 parts and shows a picture of each. Two more presses give 144 and 1728 parts.|62,63|find scene search in clip zoeken`],
cc:['Clip Copy',55,'Press COPY in a clip list to open it.',`
SOURCE|SELECTED;ALL;PARTIAL|SELECTED|Copies the chosen clips, all clips or a part of a clip.|55|copy all kopiëren
DEST|INTERNAL;DISC|INTERNAL|Where the copy goes, when you copy from a memory card.|55,56|destination
START|||Starts copying.|55|
CANCEL|||Closes the screen.|55|
ABORT|||Stops copying. Clips that are already copied stay.|55|stop copy
DISP OFF|||Hides the progress. Copying goes on.|55|`]};
const pages={};for(const k in D){const [n,p,what,t]=D[k],items=[];for(const l of t.trim().split('\n')){const [nm,o,def,w,pg,kw]=l.split('|'),sub=nm[0]=='>',c=/^(s|m|hm)/.test(k)&&nm.match(/^([A-Z]?[0-9][0-9A-F]*|[A-Z]\d\w) (.*)/),it={key:nm.replace(/^>/,''),no:c?c[1]:'',n:c?c[2]:nm.replace(/^>/,''),opts:o&&o[0]!='%'?o.split(';').map(s=>{const [a,m]=s.split(/=(.*)/),[f,sh]=a.split('~');return {f,sh:sh||f,m:m||''}}):null,range:o&&o[0]=='%'?o.slice(1):'',def:def||'',what:w,p:pg.split(',').map(Number),kw:kw||''};if(sub)(items.at(-1).sub??=[]).push(it);else items.push(it)}pages[k]={n,p,what,items}}
const flat=k=>pages[k].items.flatMap(i=>[i,...(i.sub||[]).map(s=>({...s,par:i}))]),id=(k,i)=>(i.par?i.par.key+' > ':'')+i.key;
return {pages,flat,id,go:(k,n)=>{const i=flat(k).find(i=>id(k,i)==n||id(k,i).startsWith(n));if(!i)throw Error('no item '+k+' '+n);return id(k,i)+'|'+k}}})();

/* Sony PDW-F800 and PDW-700 menus, from the menu list on manual pages 157 to 204. Shared by the guide and the menu simulator.
   @pageF800/page700 U(user menu)|- manualpage TITLE :: what the page is for      (- = that model does not have the page)
   ITEM = field ; note      field: a|*b|c (star = factory value, ~ = start value, no factory value marked), 0..100%/0.1*25 (range, unit, step, factory value; ! = none marked), R relative -99 to 99, ! push to run, ?text display only
   [F800] or [700] in front: that model only.  {ITEM=value} in front: shown only then.  ~ alone: empty line */
const MENU_SRC={
OPERATION:`
@01/01 U 157 OUTPUT1 :: Chooses what comes out of the SDI OUT and TEST OUT connectors.
SDI OUT1 SELECT = *OFF|HDSDI|SDSDI ; Signal on the SDI OUT 1 connector.
~
SDI OUT2 SELECT = *OFF|HDSDI|SDSDI ; Signal on the SDI OUT 2 connector.
SDI OUT2 SUPER = *OFF|ON ; Puts text over the picture on SDI OUT 2. Which text is chosen on the SUPERIMPOSE page.
~
TEST OUT SELECT = *VBS|Y|R|G|B|LCD ; Signal on the TEST OUT connector. VBS is composite video, Y is the HD Y signal, R, G and B are HD RGB signals, LCD follows the LCD monitor. After R, G or B the camcorder returns to Y when you switch it off and on.
TEST OUT SUPER = *OFF|ON ; Puts text over the picture on TEST OUT. With Y, R, G or B the text is always there, unless you switch this item from ON to OFF while it shows.
@02/02 U 158 OUTPUT 2 :: Playback on the outputs, and how HD is converted to SD.
LIVE & PLAY = *OFF|ON ; Keeps the camera picture in the viewfinder during playback.
DOWN CON MODE = *CROP|LETTR|SQEZE ; How the HD picture is fitted into SD. LETTR is there only while LETTER BOX on the SELECT FUNCTION page is at ENABLE. The item is hidden in 1080/23.98P.
WIDE ID = *THROU|AUTO ; AUTO adds wide picture information to the SD output while DOWN CON MODE is at SQEZE. THROU adds nothing.
@03/03 U 159 SUPERIMPOSE :: Which texts go over the picture on SDI OUT 2 and TEST OUT. Works only while SDI OUT2 SUPER or TEST OUT SUPER is on.
SUPER(VFDISP) = OFF|*ON ; The status text of the viewfinder.
SUPER(MENU) = OFF|*ON ; The menu.
SUPER(TC) = *OFF|ON ; The timecode.
SUPER(MARKER) = *OFF|ON ; The markers. On the PDW-F800 for SDI OUT 2 with HD SDI and for TEST OUT, on the PDW-700 for TEST OUT only.
[F800]SUPER(ZEBRA) = *OFF|ON ; The zebra pattern on SDI OUT 2, with HD SDI. Hidden while Slow & Quick Motion is on.
@04/04 U 159 LCD :: The colour LCD monitor on the side.
LCD COLOR = R ; Colour of the LCD monitor.
LCD MARKER&ZEBRA = OFF|*ON ; Shows the markers and the zebra pattern on the LCD monitor.
@05/05 U 160 REC FUNCTION :: Special ways of recording: picture cache, interval recording, disc exchange, clip continuous, and on the PDW-F800 slow and quick motion.
[F800]SLOW & QUICK = *OFF|ON ; Records at another frame rate than you play back, for slow or quick motion. It switches the other functions on this page off.
[F800]{SLOW & QUICK=ON}FRAME RATE = 1..60! ; Frames recorded per second. Up to 48 in 1080/23.98P, up to 50 in 1080/25P, up to 60 in 1080/29.97P. The manual marks no factory value.
CACHE/INTVAL REC = *OFF|CACHE|A.INT|M.INT ; CACHE keeps the last seconds in memory and records them too. A.INT and M.INT record time lapse, automatic or by hand.
{CACHE/INTVAL REC=CACHE}CACHE REC TIME = *0-2S|2-4S|4-6S|6-8S|8-10S|18-20S|28-30S ; How many seconds from before you pressed REC START are recorded too.
{CACHE/INTVAL REC=A.INT}TAKE TOTAL TIME = *5MIN|10MIN|15MIN|20MIN|30MIN|40MIN|50MIN|1H|2H|3H|4H|5H|7H|10H|15H|20H|30H|40H|50H|70H|100H ; How long you shoot in all.
{CACHE/INTVAL REC=A.INT}REC TIME = *5SEC|10SEC|15SEC|20SEC|30SEC|40SEC|50SEC|1MIN|2MIN|3MIN|4MIN|5MIN|6MIN|7MIN|8MIN|9MIN|10MIN|11MIN|12MIN|13MIN|14MIN|15MIN|16MIN|17MIN|18MIN|19MIN|20MIN|21MIN|22MIN|23MIN|24MIN|25MIN|26MIN|27MIN|28MIN|29MIN|30MIN|31MIN|32MIN|33MIN|34MIN|35MIN|36MIN|37MIN|38MIN|39MIN|40MIN|41MIN|42MIN|43MIN|44MIN|45MIN|46MIN|47MIN|48MIN|49MIN|50MIN|51MIN|52MIN|53MIN|54MIN|55MIN|56MIN|57MIN|58MIN|59MIN|60MIN|61MIN|62MIN|63MIN|64MIN|65MIN|66MIN|67MIN|68MIN|69MIN|70MIN|71MIN|72MIN|73MIN|74MIN|75MIN|76MIN|77MIN|78MIN|79MIN|80MIN|81MIN|82MIN|83MIN|84MIN|85MIN ; Length of the finished recording. It cannot be more than one thirtieth of TAKE TOTAL TIME.
{CACHE/INTVAL REC=M.INT}NUMBER OF FRAME = *1|3|6 ; Frames per shot. The choices are 2, 6 and 12 when SYSTEM LINE is 720 and you record HD422 50, HD420 HQ or HD420 SP.
{CACHE/INTVAL REC=M.INT}TRIGGER INTERVAL = *M|1SEC|2SEC|3SEC|4SEC|5SEC|6SEC|7SEC|8SEC|9SEC|10SEC|15SEC|20SEC|30SEC|40SEC|50SEC|1MIN|2MIN|3MIN|4MIN|5MIN|6MIN|7MIN|8MIN|9MIN|10MIN|15MIN|20MIN|30MIN|40MIN|50MIN|1H|2H|3H|4H|6H|12H|24H ; M takes one shot for each press. With a time, shots follow each other at that interval.
{PRELIGHT}PRE-LIGHTING = *OFF|2SEC|5SEC|10SEC ; Switches the video light on this long before each shot. Set the LIGHT switch to AUTO and switch the light itself on.
[700]~
DISC EXCHG CACHE = *OFF|ON ; Keeps recording to memory while you change the disc.
CLIP CONT REC = *OFF|ON ; Puts several start and stop recordings together in one clip.
LIVE LOGGING = *OFF|LIVE|VIEW ; Sends proxy data to a computer on the network while you record.
@06/06 U 161 ASSIGNABLE SW :: Gives the ASSIGN switches a function. The manual lists the functions on pages 221 to 223.
ASSIGN SW <1> = *OFF|FRONT MIC|PICTURE CACHE|SUPER(VFDISP&MENU)|MARKER|RETAKE|ATW|RETURN VIDEO|LENS RET|REC SWITCH|TURBO SWITCH|ZEBRA|FREEZE MIX|COLOR TEMP SW 3200K|COLOR TEMP SW 4300K|COLOR TEMP SW 5600K|COLOR TEMP SW 6300K|ELECTRICAL CC|CC 5600K|SHOT MARK1|SHOT MARK2|CLIP FLAG OK|CLIP FLAG NG|CLIP FLAG KEEP|FOCUS MAG|DIGITAL EXTENDER|CLIP CONT REC ; ASSIGN 1 is a push button near the front.
ASSIGN SW <2> = *OFF|FRONT MIC|PICTURE CACHE|SUPER(VFDISP&MENU)|MARKER|REC VIDEO SOURCE|ZEBRA|FREEZE MIX|DIGITAL EXTENDER|CLIP CONT REC ; ASSIGN 2 is a slide switch, so it has a shorter list. Its position goes before the menu setting.
ASSIGN SW <3> = *OFF|FRONT MIC|PICTURE CACHE|SUPER(VFDISP&MENU)|MARKER|RETAKE|ATW|RETURN VIDEO|LENS RET|REC SWITCH|TURBO SWITCH|ZEBRA|FREEZE MIX|COLOR TEMP SW 3200K|COLOR TEMP SW 4300K|COLOR TEMP SW 5600K|COLOR TEMP SW 6300K|ELECTRICAL CC|CC 5600K|ZOOM TELE/WIDE|ZOOM WIDE/TELE|SHOT MARK1|SHOT MARK2|CLIP FLAG OK|CLIP FLAG NG|CLIP FLAG KEEP|FOCUS MAG|DIGITAL EXTENDER|CLIP CONT REC ; A push button on the disc side.
ASSIGN SW <4> = *OFF|FRONT MIC|PICTURE CACHE|SUPER(VFDISP&MENU)|MARKER|RETAKE|ATW|RETURN VIDEO|LENS RET|REC SWITCH|TURBO SWITCH|ZEBRA|FREEZE MIX|COLOR TEMP SW 3200K|COLOR TEMP SW 4300K|COLOR TEMP SW 5600K|COLOR TEMP SW 6300K|ELECTRICAL CC|CC 5600K|ZOOM TELE/WIDE|ZOOM WIDE/TELE|SHOT MARK1|SHOT MARK2|CLIP FLAG OK|CLIP FLAG NG|CLIP FLAG KEEP|FOCUS MAG|DIGITAL EXTENDER|CLIP CONT REC ; A push button on the disc side.
[F800]ASSIGN SW <5> = *OFF|FRONT MIC|PICTURE CACHE|SUPER(VFDISP&MENU)|MARKER|RETAKE|ATW|RETURN VIDEO|LENS RET|REC SWITCH|TURBO SWITCH|ZEBRA|FREEZE MIX|COLOR TEMP SW 3200K|COLOR TEMP SW 4300K|COLOR TEMP SW 5600K|COLOR TEMP SW 6300K|ELECTRICAL CC|CC 5600K|SHOT MARK1|SHOT MARK2|CLIP FLAG OK|CLIP FLAG NG|CLIP FLAG KEEP|FOCUS MAG|DIGITAL EXTENDER|CLIP CONT REC ; The push button near the FILTER knobs.
ASSIGN SW <RET> = ?~OFF|FRONT MIC|PICTURE CACHE|SUPER(VFDISP&MENU)|MARKER|ATW|RETURN VIDEO|LENS RET|REC SWITCH|TURBO SWITCH|ZEBRA|FREEZE MIX|COLOR TEMP SW 3200K|COLOR TEMP SW 4300K|COLOR TEMP SW 5600K|COLOR TEMP SW 6300K|ELECTRICAL CC|CC 5600K|SHOT MARK1|SHOT MARK2|CLIP FLAG OK|CLIP FLAG NG|CLIP FLAG KEEP|FOCUS MAG|DIGITAL EXTENDER|CLIP CONT REC ; The RET button on the lens.
[700]COLOR TEMP SW = ?~OFF|FRONT MIC|PICTURE CACHE|SUPER(VFDISP&MENU)|MARKER|RETAKE|ATW|RETURN VIDEO|LENS RET|REC SWITCH|TURBO SWITCH|ZEBRA|FREEZE MIX|COLOR TEMP SW 3200K|COLOR TEMP SW 4300K|COLOR TEMP SW 5600K|COLOR TEMP SW 6300K|ELECTRICAL CC|CC 5600K|SHOT MARK1|SHOT MARK2|CLIP FLAG OK|CLIP FLAG NG|CLIP FLAG KEEP|FOCUS MAG|DIGITAL EXTENDER|CLIP CONT REC ; The COLOR TEMP. button near the FILTER knob.
ZOOM SPEED = 0..99*20 ; Speed of the zoom when an ASSIGN switch works it. Needs a lens with serial communication.
RETURN VIDEO = *OFF|ON ; Lets you see return video from the GENLOCK IN connector in the viewfinder.
@07/07 - 161 POWER SAVE :: Switches off connectors you don't use, to save power.
ETHERNET/USB = *DSABL|ENABL ; The network connector and the USB connector.
i.LINK(FAM) = *DSABL|ENABL ; The i.LINK connector for file access. Switch the camcorder off and on after a change.
REC AUDIO OUT = *EE|SAVE ; What the AUDIO OUT connector does during recording.
TEST OUT SAVE = OFF|*ON ; ON gives no signal on TEST OUT while no cable is connected.
Wi-Fi = *DSABL|ENABL ; Wireless LAN. Needs the optional CBK-WA01 adapter and the CBKZ-UPG01 upgrade key.
@08/08 U 161 VF DISP 1 :: Which status texts appear in the viewfinder and on the LCD monitor.
VF DISP = OFF|*ON ; Switches all status texts on or off.
VF DISP MODE = 1|2|*3 ; How many messages appear about changes. 3 shows all, 2 leaves out filter, gain and white balance changes, 1 shows none of them.
DISP EXTENDER = OFF|*ON ; EX while the lens extender is on.
DISP FILTER = OFF|*ON ; Number of the ND filter, and the letter of the CC filter.
DISP WHITE = OFF|*ON ; White balance memory in use.
DISP GAIN = OFF|*ON ; Gain in dB.
DISP SHUTTER = OFF|*ON ; Shutter speed or mode.
DISP AUDIO = OFF|*ON ; Audio level meters.
DISP DISC = OFF|*ON ; Recording time left on the disc.
DISP IRIS = OFF|*ON ; Iris opening of the lens.
@09/09 U 161 VF DISP 2 :: More status texts in the viewfinder and on the LCD monitor.
DISP ZOOM = OFF|*ON ; Zoom position.
DISP COLOR TEMP = *OFF|ON ; Colour temperature.
DISP BATT REMAIN = *INT|VOLT|AUTO ; Battery left. INT shows a percentage when it changes or runs low, AUTO shows it all the time, VOLT shows the voltage. Percentages need a battery that reports them, such as the BP-GL95.
DISP DC IN = *OFF|ON ; DC IN while power comes from the DC IN connector.
DISP 16:9/4:3 ID = *OFF|ON ; Picture shape. Only with the CBKZ-MD01 software.
DISP WRR RF LVL = *OFF|ON ; Reception level of the wireless microphone.
DISP REC FORMAT = *OFF|ON ; Recording format.
DISP CLIP NO(PB) = OFF|*ON ; Clip number and number of clips, during playback.
DISP TIMECODE = *OFF|ON ; Timecode.
DISP ALAC = *OFF|ON ; ALAC while the lens aberration correction works.
@10/10 - 161 VF DISP 3 :: Clip name, scene file number and warnings in the viewfinder.
DISP CLIP NAME = *PLAN|AUTO ; Which kind of clip name is shown.
DISP SCENE FILE = *OFF|ON ; Number of the scene file in use, S1 to S5.
LOW LIGHT = *OFF|ON ; Warns when the picture is on average darker than the level below.
LOW LIGHT LEVEL = R ; Level for the LOW LIGHT warning.
VF BATT WARNING = *10%|20% ; Battery level at which the warning starts to flash.
ABSOLUTE VALUE = *OFF|ON ; Shows menu numbers as absolute values instead of relative to your stored preset.
@11/11 U 162 '!' LED :: Which unusual settings light the ! indicator in the viewfinder.
GAIN <!> = OFF|*ON
SHUTTER <!> = OFF|*ON
[700]WHITE PRESET <!> = OFF|*ON
[F800]WHITE BAL <!> = OFF|*ON
[F800]CC 5600K <!> = OFF|*ON
ATW RUN <!> = OFF|*ON ; Auto tracing white balance is running.
EXTENDER <!> = OFF|*ON ; Lens extender.
[700]FILTER <!> = *OFF|ON
[F800]FILTER ND <!> = *OFF|ON
[F800]FILTER CC <!> = *OFF|ON
OVERRIDE <!> = OFF|*ON ; The auto iris reference has been changed.
@12/- - 162 '!' LED STD :: PDW-F800 only. What counts as normal for each item on the '!' LED page. Anything else lights the ! indicator.
GAIN <!> = *0dB|LOW|MID|HIGH
SHUTTER <!> = *OFF|ESC|1/100|1/125|1/250|1/500|1/1000|1/2000|SLS ; The list changes with the resolution and the system frequency. The manual prints ESC here.
WHITE BAL <!> = P|A|B|PA|PB|*AB
CC 5600K <!> = *OFF|ON
ATW RUN <!> = *OFF|ON
EXTENDER <!> = *OFF|ON
FILTER ND <!> = *1|2|3|4
FILTER CC <!> = A|*B|C|D
OVERRIDE <!> = *OFF|ON
@13/12 U 163 MARKER 1 :: Centre mark, safety zone and aspect markers in the viewfinder.
MARKER = OFF|*ON ; OFF hides all markers.
CENTER = *OFF|ON ; The centre mark.
CENTER MARK = 1|2|*3|4 ; Shape of the centre mark. The manual does not draw the four shapes.
SAFTY ZONE = *OFF|ON ; The safety zone. The manual spells it this way in the list.
SAFTY AREA = 80%|*90%|92.5%|95% ; Size of the safety zone.
ASPECT = *OFF|ON ; Marks another picture shape.
ASPECT SELECT = 15:9|14:9|13:9|*4:3|1.85|2.35 ; Which shape is marked.
ASPECT MASK = OFF|*ON ; Dims the picture outside the marked shape.
ASPECT MASK LVL = 0..15*12 ; How far it is dimmed.
100% MARKER = *OFF|ON ; Outlines the full picture area. On the PDW-F800 not while the focus assist indicator is shown.
@14/13 - 163 MARKER 2 :: A box you can size and move, and the place of the centre mark.
USER BOX = *OFF|ON ; Shows the box.
USER BOX WIDTH = 3..479*240 ; From the centre to the left or right side.
USER BOX HEIGHT = 3..269*135 ; From the centre to the top or bottom.
USER BOX H POS = -477..476*0 ; Moves the box left or right.
USER BOX V POS = -267..266*0 ; Moves the box up or down.
CENTER H POS = -480..479*0 ; Moves the centre mark left or right.
CENTER V POS = -270..269*0 ; Moves the centre mark up or down.
ASPECT SAFE ZONE = *OFF|ON ; Safety zone inside the marked shape.
ASPECT SAFE AREA = 80%|*90%|92.5%|95% ; Size of that zone.
@15/- - 163 FOCUS ASSIST :: PDW-F800 only. An indicator that helps you find the sharpest focus.
FOCUS ASSIST IND = *OFF|ON ; Shows the focus indicator.
FOCUS IND POS = *BOTTM|LEFT|TOP|RIGHT ; Side of the screen where the indicator sits.
FOCUS AREA MARK = *OFF|ON ; Shows the area that is measured.
@16/14 U 163 GAIN SW :: The gain behind the L, M and H positions of the GAIN selector, and behind turbo gain.
GAIN LOW = -6dB|-3dB|*0dB|3dB|6dB|9dB|12dB|18dB|24dB|30dB|36dB|42dB ; Gain at L.
GAIN MID = -6dB|-3dB|0dB|3dB|*6dB|9dB|12dB|18dB|24dB|30dB|36dB|42dB ; Gain at M.
GAIN HIGH = -6dB|-3dB|0dB|3dB|6dB|9dB|*12dB|18dB|24dB|30dB|36dB|42dB ; Gain at H.
GAIN TURBO = -6dB|-3dB|0dB|3dB|6dB|9dB|12dB|18dB|24dB|30dB|36dB|*42dB ; Gain when you push an ASSIGN switch that has TURBO SWITCH.
TURBO SW IND = *OFF|ON ; ON keeps turbo gain until you push the ASSIGN switch again, even if you move the GAIN selector.
SHOCKLESS GAIN = *OFF|ON ; Makes gain changes gradual.
@17/15 U 164 VF SETTING :: Zebra pattern and sharpness of the viewfinder.
ZEBRA = *OFF|ON ; Stripes over parts with a certain brightness.
ZEBRA SELECT = *1|2|BOTH ; Which zebra is shown.
ZEBRA1 DET LVL = 20..107%*70 ; Brightness for zebra 1.
ZEBRA1 APT LVL = 1..20%*10 ; Width of the brightness band for zebra 1.
ZEBRA2 DET LVL = 52..109%*100 ; Zebra 2 shows everything above this brightness.
VF DETAIL LEVEL = R ; Sharpness of the viewfinder picture only.
{SD}VF ASPECT (SD) = *AUTO|16:9 ; Shape of the viewfinder picture. Appears only when REC FORMAT is IMX or DVCAM.
@18/16 U 164 AUTO IRIS :: How the automatic iris measures and reacts.
IRIS OVERRIDE = *OFF|ON ; Lets you change the reference value with the MENU knob.
IRIS SPEED = R ; Speed of the automatic iris.
CLIP HIGH LIGHT = *OFF|ON ; Reacts less to very bright areas.
IRIS WINDOW = *1|2|3|4|5|6|VAR ; Part of the picture that is measured. VAR uses the size and place below.
IRIS WINDOW IND = *OFF|ON ; Shows the measured part as a frame.
IRIS VAR WIDTH = 20..479*240
IRIS VAR HEIGHT = 20..269*135
IRIS VAR H POS = -460..459*0
IRIS VAR V POS = -250..249*0
@19/17 U 164 SHOT ID :: Four names of up to 12 characters that can be recorded over the colour bars.
ID-1 = ?
ID-2 = ?
ID-3 = ?
ID-4 = ?
@20/18 U 164 SHOT DISP :: What is recorded over the colour bars.
SHOT DATE = *OFF|ON
SHOT TIME = *OFF|ON
SHOT MODEL NAME = *OFF|ON
SHOT SERIAL NO = *OFF|ON
SHOT ID SEL = *OFF|ID-1|ID-2|ID-3|ID-4 ; Which name from the SHOT ID page is used.
SHOT 16:9 CHARA = *OFF|ON
SHOT BLINK CHARA = *OFF|ON
@21/19 U 164 SET STATUS :: Which status screens you get when you use the STATUS switch while the menu is off.
STATUS ABNORMAL = OFF|*ON ; Why the ! indicator is lit.
STATUS SYSTEM = OFF|*ON ; Recording format, system frequency and outputs.
STATUS FUNCTION = OFF|*ON ; Functions of the ASSIGN switches, detection levels and more.
STATUS AUDIO = OFF|*ON ; Audio settings, inputs and levels.
@22/20 - 165 WHITE SETTING :: How the white balance works.
WHITE SWITCH <B> = *MEM|ATW ; What position B of the WHITE BAL switch does: a stored white balance, or auto tracing white balance.
SHOCKLESS WHITE = OFF|*1|2|3 ; How long the change takes when you move the WHITE BAL switch. 1 is fastest.
ATW HOLD MEMORY = *OFF|ON ; Also stores the value found by auto tracing in memory A or B.
ATW SPEED = 1|2|3|*4|5 ; Speed of auto tracing white balance. 1 is fastest.
AWB FIXED AREA = *OFF|ON ; Measures the auto white balance in the centre of the screen.
FILTER WHT MEM = *OFF|ON ; Keeps a separate white balance memory for each position of the FILTER selector.
@23/21 - 165 OFFSET WHT :: Makes the auto white balance a little warmer or cooler.
OFFSET WHITE <A> = *OFF|ON ; Uses the offset for memory A.
WARM-COOL <A> = ?colour temperature
WARM-COOL BAL <A> = R
OFFSET WHITE <B> = *OFF|ON ; Uses the offset for memory B.
WARM-COOL <B> = ?colour temperature
WARM-COOL BAL <B> = R
@24/22 - 166 SHT ENABLE :: Which shutter speeds you meet when you use the SHUTTER switch. The list changes with the system frequency. In 1080/23.98P and 720/59.94P with SCAN MODE 23.9P there is a second page.
SHUTTER ECS = OFF|*ON ; Extended clear scan, against flicker of screens.
SHUTTER SLS = *OFF|ON ; Slow shutter.
SHUTTER 1/32 = OFF|*ON
SHUTTER 1/33 = OFF|*ON
SHUTTER 1/40 = OFF|*ON
SHUTTER 1/48 = OFF|*ON
SHUTTER 1/50 = OFF|*ON
SHUTTER 1/60 = OFF|*ON
SHUTTER 1/96 = OFF|*ON
SHUTTER 1/100 = OFF|*ON
SHUTTER 1/120 = OFF|*ON
SHUTTER 1/125 = OFF|*ON
SHUTTER 1/250 = OFF|*ON
SHUTTER 1/500 = OFF|*ON
SHUTTER 1/1000 = OFF|*ON
SHUTTER 1/2000 = OFF|*ON
@25/23 U 166 LENS FILE :: Chooses the lens file that belongs to your lens.
LENS FILE SELECT = 1..32*1
F.ID = ?name of the file
L.ID = ?lens name
L.MF = ?lens maker
@26/24 - 167 FORMAT :: Resolution, frequency and recording format.
SYSTEM LINE = *1080|720 ; Number of lines.
SYSTEM FREQUENCY = ~59.9i|29.9P|23.9P|50i|25P|59.9P|50P ; The choices follow COUNTRY and SYSTEM LINE. The manual marks no factory value. On the PDW-700, 23.9P needs the CBKZ-FC02 software.
{SCAN}SCAN MODE = *59.9P|23.9P ; Shooting frequency in 720/59.9P.
REC FORMAT = *HD422 50|HD420 HQ|HD420 SP|IMX50|IMX40|IMX30|DVCAM ; The IMX formats and DVCAM appear only with the CBKZ-MD01 software. The manual's drawing prints IMX 50 with a space.
{SD}ASPECT RATIO(SD) = *16:9|4:3 ; Picture shape in IMX and DVCAM.
{IMX}AU DATA LEN(IMX) = *16bit|24bit ; Audio data length in the IMX formats.
~
COUNTRY = ~NTSC(J)AREA|NTSC AREA|PAL AREA ; Area of use. You set it when you use the camcorder for the first time.
@27/25 - 168 SOURCE SEL :: Which microphone mode and which picture source are recorded. Most items need an option board.
FRONT MIC SELECT = MONO|*STREO ; Appears when a stereo microphone is connected.
REC VIDEO SOURCE = *CAM|EXT ; Records the camera or a signal from outside. Needs the CBK-HD01 or CBK-SC02 board.
EXT VIDEO SOURCE = VBS|SDSDI|*HDSDI ; VBS with the CBK-SC02 board, SDSDI and HDSDI with the CBK-HD01 board.
WIDE MODE(EXT) = *AUTO|16:9 ; How an SD input is read. AUTO looks for wide picture information, 16:9 always takes it as wide. Needs one of the boards.
SETUP REMOVE = 0.0%|*7.5% ; 7.5% takes the setup level off the input signal. Only in the two NTSC areas, with the CBK-SC02 board.
@28/26 - 168 UMID SET :: Your own data in the unique material identifier of each clip.
COUNTRY CODE = ? ; Up to 4 characters.
ORGANIZATION = ? ; Up to 4 characters.
USER CODE = ? ; Up to 4 characters.
TIME ZONE = *00|01|02|03|04|05|06|07|08|09|0A|0B|0C|0D|0E|0F|10|11|12|13|14|15|16|17|18|19|1A|1B|1C|1D|1E|1F|20|21|22|23|24|25|26|27|28|29|2A|2B|2C|2D|2E|2F|30|31|32|33|34|35|36|37|38|39|3A|3B|3C|3D|3E|3F ; The code is set from 00 to 3F.
@29/27 - 169 CLIP TITLE :: Gives clips a title with a number that counts up.
TITLE = *DSABL|ENABL ; Switches the titles on. The other items appear only then.
{TITLE=ENABL}SELECT PREFIX = !
{TITLE=ENABL}CLEAR NUMERIC = ! ; Puts the number back.
{TITLE=ENABL}LOAD PREFIX DATA = !
{TITLE=ENABL}PREFIX = ?TITLE ; Text before the number, up to 10 characters. The factory text is TITLE.
{TITLE=ENABL}NUMERIC = 1..99999*1 ; The number, shown with five digits.
@30/28 - 169 FILE NAMING :: How clips and clip lists are named on the disc.
NAMING FORM = C****|*FREE ; C**** gives standard names, FREE lets you choose.
{NAMING FORM=FREE}AUTO NAMING = C****|TITLE|*PLAN ; Standard names, the clip title, or the name from planning metadata.
@31/29 - 170 SELECT FUNCTION :: Two functions that need the signal to be delayed. Hidden in 1080/23.98P. After a change the picture and sound can break up for 5 to 10 seconds.
LETTER BOX = *DISABLE|ENABLE ; Adds LETTR to DOWN CON MODE on the OUTPUT 2 page.
FOCUS MAG = *DISABLE|ENABLE ; Lets you give the FOCUS MAG function to an ASSIGN switch.
{DELAY}HD/SD PHASE DELAYED = ? ; Tells you that the HD and SD outputs are no longer in phase.
{FOCUS MAG=ENABLE}REF/HD-Y PHASE DELAYED = ? ; Tells you that the output is no longer in phase with the GENLOCK IN signal.
@32/- - 170 LENS CONFIG :: PDW-F800 only, in 1080/23.98P, 25P and 29.97P.
IMAGE INVERT = *OFF|ON ; Turns the picture back when a cinema lens converter shows it upside down.
@33/30 - 171 MEMORY REC :: Records proxy data to a USB flash drive.
MEMORY REC = *DSABL|ENABL ; Switches this recording on.
COPY CURRENT CLP = ! ; Copies the proxy data of the current clip.
COPY ALL CLIPS = ! ; Copies the proxy data of all clips.
ABORT COPY = ! ; Stops copying.
DEL ALL MEM CLP = ! ; Deletes all clips on the flash drive.
FORMAT MEMORY = ! ; Formats the flash drive.`,
PAINT:`
@01/01 - 171 SW STATUS :: Switches the picture corrections on and off.
GAMMA = OFF|*ON
BLACK GAMMA = *OFF|ON
MATRIX = *OFF|ON ; The linear matrix and the user matrix.
KNEE = OFF|*ON
WHITE CLIP = OFF|*ON
DETAIL = OFF|*ON
APERTURE = OFF|*ON
FLARE = OFF|*ON
TEST SAW = *OFF|ON ; Test signal.
@02/02 - 171 WHITE :: Colour temperature and gain of white balance memories A and B.
COLOR TEMP <A> = ?colour temperature
C TEMP BAL <A> = R ; Finer than COLOR TEMP.
R GAIN <A> = R ; Changes the red gain only.
B GAIN <A> = R ; Changes the blue gain only.
COLOR TEMP <B> = ?colour temperature
C TEMP BAL <B> = R ; Finer than COLOR TEMP.
R GAIN <B> = R
B GAIN <B> = R
@03/03 - 172 BLACK/FLARE :: Black level and flare correction.
MASTER BLACK = R
R BLACK = R
[F800]G BLACK = R
B BLACK = R
MASTER FLARE = R
R FLARE = R
G FLARE = R
B FLARE = R
FLARE = OFF|*ON ; Switches the flare correction.
TEST OUT SELECT = *VBS|Y|R|G|B|LCD ; Signal on the TEST OUT connector.
@04/04 - 173 GAMMA :: Shape of the gamma curve.
GAMMA = OFF|*ON
STEP GAMMA = 0.35..0.90/0.05*0.45 ; Sets the curve in steps. The manual gives the range, not the size of a step: this copy uses 0.05.
MASTER GAMMA = R
R GAMMA = R
G GAMMA = R
B GAMMA = R
TEST OUT SELECT = *VBS|Y|R|G|B|LCD ; Signal on the TEST OUT connector.
GAMMA TABLE = *STD|HG|USER ; Standard gamma, hyper gamma, or your own curve. USER is on the PDW-F800 only.
GAM TABLE (STD) = 1..6*5 ; 1 as an SD camcorder, 2 gain x 4.5, 3 gain x 3.5, 4 as SMPTE-240M, 5 as ITU-R709, 6 gain x 5.0.
GAM TABLE (HG) = 1|2|3|*4 ; 1: 325% into 100%. 2: 460% into 100%. 3: 325% into 109%. 4: 460% into 109%.
[F800]GAM TABLE (USER) = 1..5*1
@05/05 - 174 BLACK GAMMA :: Lifts or lowers the dark parts of the picture.
BLACK GAMMA = *OFF|ON
BLACK GAM RANGE = LOW|L.MID|H.MID|*HIGH ; How far up the brightness scale it works.
MASTER BLK GAMMA = R
R BLACK GAMMA = R
G BLACK GAMMA = R
B BLACK GAMMA = R
TEST OUT SELECT = *VBS|Y|R|G|B|LCD ; Signal on the TEST OUT connector.
@06/06 - 174 [700]KNEE[F800]KNEE 1 :: Compresses the brightest parts so they keep detail.
KNEE = OFF|*ON
[700]KNEE POINT = 50.0..109.0%/0.1*95.0 ; Where the compression starts.
[F800]KNEE POINT (M) = 50.0..109.0%/0.1*95.0 ; Where the compression starts.
[700]KNEE SLOPE = R ; How strong it is.
[F800]KNEE SLOPE (M) = R ; How strong it is.
KNEE SATURATION = OFF|*ON ; Keeps colour in the compressed parts.
KNEE SAT LEVEL = R
WHITE CLIP = OFF|*ON ; Cuts everything above the level below.
WHITE CLIP LEVEL = 90.0..109.0%/0.1*108.0 ; Factory value 108.0% in the NTSC areas and 105.0% in the PAL area.
@07/- - 174 KNEE 2 :: PDW-F800 only. Knee for red, green and blue apart. Works while KNEE SATURATION is off.
KNEE SATURATION = OFF|*ON
KNEE POINT (R) = -45.0..14.0%/0.1*0.0
KNEE SLOPE (R) = R
KNEE POINT (G) = -45.0..14.0%/0.1*0.0
KNEE SLOPE (G) = R
KNEE POINT (B) = -45.0..14.0%/0.1*0.0
KNEE SLOPE (B) = R
@08/07 - 175 DETAIL 1 :: Sharpness of the HD picture.
DETAIL = OFF|*ON
APERTURE = OFF|*ON
DETAIL LEVEL = R ; Overall sharpness.
APERTURE LEVEL = R
DTL H/V RATIO = R ; Level of the vertical detail.
CRISPENING = R
LEVEL DEPEND = OFF|*ON
LEVEL DEPEND LVL = R
DETAIL FREQUENCY = R ; Frequency of the horizontal detail.
@09/08 - 175 DETAIL 2 :: Limits for the sharpness.
KNEE APERTURE = *OFF|ON
KNEE APT LVL = R
DETAIL LIMIT = R ; Limits white and black detail together.
DTL WHT LMT = R ; Limits white detail.
DTL BLK LMT = R ; Limits black detail.
DTL V-BLK LMT = R ; Limits vertical black detail.
V DTL CREATION = NAM|G|*R+G|Y ; Signal from which the vertical detail is made.
H/V CONTROL MODE = H/V|*V ; What DTL H/V RATIO changes: both in opposite directions, or vertical only.
@10/09 - 176 SD DETAIL :: Sharpness of the SD picture.
SD DETAIL = *OFF|ON
SD DETAIL LEVEL = R
SD CRISPENING = R
SD DTL WHT LIMIT = R
SD DTL BLK LIMIT = R
SD LEVEL DEPEND = OFF|*ON
SD LV DEPEND LVL = R
SD DTL FREQUENCY = R
SD DTL H/V RATIO = R
{NTSC}SD CROSS COLOR = R ; Less cross colour. Appears only in the two NTSC areas.
@11/10 - 177 SKIN DETAIL :: Changes the sharpness of one colour, such as a skin tone.
SKIN DETAIL ALL = *OFF|ON ; Switches all three colours on or off.
SKIN DETECT = ! ; Opens the page that picks the colour from the picture.
SKIN AREA IND = *OFF|ON ; Shows a zebra pattern where the colour was found.
SKIN DTL SELECT = *1|2|3 ; Which of the three colours the items below belong to.
SKIN DETAIL = OFF|*ON
SKIN DETAIL LVL = R
SKIN DTL SAT = R
SKIN DTL HUE = 0..359*0 ; Centre of the colour.
SKIN DTL WIDTH = 0..359*39 ; Width of the colour range.
@12/11 - 178 MTX LINEAR :: Linear colour matrix.
MATRIX = *OFF|ON ; The linear matrix and the user matrix.
MATRIX(USER) = *OFF|ON
MATRIX(PRESET) = OFF|*ON
MATRIX(PRST) SEL = 1|*2|3|4|5|6
MATRIX(USER) R-G = R
MATRIX(USER) R-B = R
MATRIX(USER) G-R = R
MATRIX(USER) G-B = R
MATRIX(USER) B-R = R
MATRIX(USER) B-G = R
@13/12 - 178 MTX MULTI :: Changes 16 separate colours without touching the others.
MATRIX = *OFF|ON
MATRIX (MULTI) = *OFF|ON
MATRIX AREA IND = *OFF|ON ; Shows a zebra pattern on the chosen colour.
MATRIX COLOR DET = ! ; Opens the page that picks a colour from the picture.
MTX (MULTI) AXIS = *B|B+|MG-|MG|MG+|R|R+|YL-|YL|YL+|G-|G|G+|CY|CY+|B- ; Which of the 16 colours you change.
MTX (MULTI) HUE = R
MTX (MULTI) SAT = R
@14/13 - 179 V MODULATION :: Corrects shading from top to bottom.
V MOD = OFF|*ON
MASTER VMOD = R
R VMOD = R
G VMOD = R
B VMOD = R
TEST OUT SELECT = *VBS|Y|R|G|B|LCD ; Signal on the TEST OUT connector.
@15/14 - 179 SATURATION :: Colour strength in the dark parts.
LOW KEY SAT = *OFF|ON
L KEY SAT LEVEL = R
L KEY SAT RANGE = LOW|L.MID|H.MID|*HIGH ; How far up the brightness scale it works.
Y BLACK GAMMA = *OFF|ON
Y BLK GAM LEVEL = R
Y BLK GAM RANGE = LOW|L.MID|H.MID|*HIGH ; How far up the brightness scale it works.
@16/15 - 179 NOISE SUPPRESS :: Less noise in the picture.
NOISE SUPPRESS = OFF|*ON
@17/16 - 179 SCENE FILE :: Stores and recalls paint settings.
1 = ?STANDARD ; Scene file 1 in the camcorder.
2 = ?STANDARD
3 = ?STANDARD
4 = ?STANDARD
5 = ?STANDARD
STANDARD = ! ; Goes back to the settings of the reference file.
SCENE RECALL = ! ; Loads a scene file from the camcorder or a Memory Stick.
SCENE STORE = ! ; Stores the settings in the camcorder or on a Memory Stick.
F.ID = ? ; Name of the file, up to 16 characters.`,
MAINTENANCE:`
@01/01 - 180 WHITE SHADING :: Evens out colour across a white picture.
WHT SHAD CH SEL = *R|G|B|TEST ; Colour you adjust. TEST follows TEST OUT SELECT.
TEST OUT SELECT = *VBS|Y|R|G|B|LCD ; Signal on the TEST OUT connector.
R/G/B WHT H SAW = R ; Left to right.
R/G/B WHT H PARA = R ; Sides against the middle.
R/G/B WHT V SAW = R ; Top to bottom.
R/G/B WHT V PARA = R ; Top and bottom against the middle.
WHITE SAW/PARA = OFF|*ON ; Switches these corrections.
@02/02 - 180 BLACK SHADING :: Evens out the black across the picture.
BLK SHAD CH SEL = *R|G|B|TEST|LCD ; Colour you adjust. TEST follows TEST OUT SELECT.
TEST OUT SELECT = *VBS|Y|R|G|B|LCD ; Signal on the TEST OUT connector.
R/G/B BLK H SAW = R
R/G/B BLK H PARA = R
R/G/B BLK V SAW = R
R/G/B BLK V PARA = R
BLACK SAW/PARA = OFF|*ON ; Switches these corrections.
MASTER BLACK = R
MASTER GAIN(TMP) = -6dB|-3dB|*0dB|3dB|6dB|9dB|12dB|18dB|24dB|30dB|36dB|42dB ; Temporary gain while you adjust.
@03/03 - 180 LEVEL ADJUST :: Levels of the video outputs.
VBS VIDEO LEVEL = R ; Composite video.
HD-Y LEVEL = R ; HD Y signal.
TEST OUT SELECT = *VBS|Y|R|G|B|LCD ; Signal on the TEST OUT connector.
@04/04 - 181 BATTERY 1 :: When the battery warnings come. Info is for a BP-GL65 or GL95, Sony for a BP-L60S or L80S.
Info BEFORE END = 5..100%/5*5 ; First warning, in percent left.
Info END = *0%|1%|2%|3%|4%|5% ; Last warning, in percent left.
Sony BEFORE END = 11.5..17.0V/0.1*11.5
Sony END = 11.0..11.5V/0.1*11.0
Other BEFORE END = 11.5..17.0V/0.1*11.8 ; For batteries of other makers.
Other END = 11.0..14.0V/0.1*11.0
DC IN BEFORE END = 11.5..17.0V/0.1*11.8 ; For power on the DC IN connector.
DC IN END = 11.0..14.0V/0.1*11.0
DETECTED BATTERY = ?type ; Shows Info, Sony, Other or DC IN.
@05/05 - 182 BATTERY 2 :: Voltages at which the segments of the battery bar go out, for batteries of the type Other.
TYPE DETECTION = *AUTO|OTHER ; OTHER treats every battery as another maker's.
SEGMENT NO.7 = 11.0..17.0V/0.1*17.0
SEGMENT NO.6 = 11.0..17.0V/0.1*16.0
SEGMENT NO.5 = 11.0..17.0V/0.1*15.0
SEGMENT NO.4 = 11.0..17.0V/0.1*14.0
SEGMENT NO.3 = 11.0..17.0V/0.1*13.0
SEGMENT NO.2 = 11.0..17.0V/0.1*12.0
SEGMENT NO.1 = 11.0..17.0V/0.1*11.0
@06/06 - 183 AUDIO-1 :: Microphones, inputs, speaker and earphone.
FRONT MIC SELECT = MONO|*STREO ; Mode of the front microphone.
AUDIO CH3/4 MODE = CH1/2|*SW ; Channels 3 and 4 take the same sources as 1 and 2, or follow their own AUDIO IN switches.
REAR XLR AUTO = *OFF|ON ; Notices by itself that something is plugged into the rear XLR connectors.
FRONT MIC REF = -60dB|*-50dB|-40dB ; Reference level of the front microphone.
REAR MIC REF = *-60dB|-50dB|-40dB ; Reference level of a microphone on AUDIO IN.
MIN ALARM VOL = *OFF|SET ; Alarm tone with the ALARM knob turned fully down: nearly silent, or faintly audible.
SP ATT LEVEL = *OFF|3dB|6dB|9dB ; Makes the speaker quieter. The earphones do not change.
HEADPHONE OUT = *MONO|STREO ; Mode of the rear EARPHONE connector.
@07/07 - 183 AUDIO-2 :: Reference levels, automatic level control and limiters.
AU DATA LEN(IMX) = *16bit|24bit ; Only with the CBKZ-MD01 software.
AU REF LEVEL = *-20dB|-18dB|-16dB|-12dB|EBUL ; Level of the 1 kHz test signal.
AU REF OUT = *0dB|+4dB|-3dB|EBUL ; Reference level at the output.
AU CH12 AGC MODE = *MONO|STREO ; Automatic level for channels 1 and 2 apart, or as a pair.
AU CH34 AGC MODE = *MONO|STREO|OFF ; The same for channels 3 and 4, or no automatic level.
AU AGC SPEC = *-6dB|-9dB|-12dB|-15dB|-17dB ; Level at which the automatic control saturates.
AU LIMITER MODE = *OFF|-6dB|-9dB|-12dB|-15dB|-17dB ; Limiter for loud sound while you set the level by hand.
AU OUT LIMITER = OFF|*ON ; Limiter at the output.
@08/08 - 184 AUDIO-3 :: Test tone, and which knob sets which level. SIDE is a LEVEL knob on the side, FRONT the MIC LEVEL knob at the front, F+S both together.
AU SG (1KHz) = ON|*OFF|AUTO ; Test tone with the colour bars. AUTO gives it only while the AUDIO SELECT CH-1 switch is at AUTO.
MIC CH1 LEVEL = SIDE1|*FRONT|F+S1 ; Knob for the front microphone on channel 1.
MIC CH2 LEVEL = SIDE2|*FRONT|F+S2 ; Knob for the front microphone on channel 2.
REAR1/WRR LEVEL = *SIDE1|FRONT|F+S1 ; Knob for AUDIO IN CH1 and the wireless microphone.
REAR2/WRR LEVEL = *SIDE2|FRONT|F+S2 ; Knob for AUDIO IN CH2 and the wireless microphone.
AUDIO CH3 LEVEL = *FIX|FRONT ; Fixed level, or the MIC LEVEL knob. Needed only when AU CH34 AGC MODE is OFF.
AUDIO CH4 LEVEL = *FIX|FRONT ; Fixed level, or the MIC LEVEL knob. Needed only when AU CH34 AGC MODE is OFF.
@09/09 - 186 WRR SETTING :: The wireless receiver in the slot. The first items need the DWR-S01D digital receiver. TX* stands for the channel you choose.
WRR VALID CH SEL = *ALL|CH1 ; Uses both channels of the receiver, or channel 1 only.
WRR CH SELECT = *TX1|TX2 ; Channel the items below belong to.
WRR DELAY COMP = OFF|*ON ; Corrects the delay of wireless sound. All sound on the outputs is then about 8 ms late.
TX* = ?transmitter name
TX* AUDIO PEAK = ?--- ; Shows PEAK when the transmitter is too loud.
TX* INPUT LEVEL = ?MIC or LINE
TX* ATT LEVEL = ?set by the transmitter ; The range depends on the transmitter.
TX* LCF FREQ = ?set by the transmitter ; Low cut filter. The range depends on the transmitter.
TX* SYSTEM DELAY = *AUTO|0.0ms|0.1ms|0.2ms|0.3ms|0.4ms|0.5ms|0.6ms|0.7ms|0.8ms|0.9ms|1.0ms|1.1ms|1.2ms|1.3ms|1.4ms|1.5ms|1.6ms|1.7ms|1.8ms|1.9ms|2.0ms|2.1ms|2.2ms|2.3ms|2.4ms|2.5ms|2.6ms|2.7ms|2.8ms|2.9ms|3.0ms|3.1ms|3.2ms|3.3ms|3.4ms|3.5ms|3.6ms|3.7ms|3.8ms|3.9ms|4.0ms|4.1ms|4.2ms|4.3ms|4.4ms|4.5ms|4.6ms|4.7ms|4.8ms|4.9ms|5.0ms|5.1ms|5.2ms|5.3ms|5.4ms|5.5ms|5.6ms|5.7ms|5.8ms|5.9ms|6.0ms|6.1ms|6.2ms|6.3ms|6.4ms|6.5ms|6.6ms|6.7ms|6.8ms|6.9ms|7.0ms|7.1ms|7.2ms|7.3ms|7.4ms|7.5ms|7.6ms|7.7ms|7.8ms|7.9ms|8.0ms ; AUTO brings the delay to zero. Or set how much delay the wireless system has, from 0.0 to 8.0 ms.
@10/10 - 187 TIMECODE :: How timecode and user bits are made.
TC OUT = *AUTO|GENE ; AUTO gives the generator while you record and the disc's timecode while you play. GENE always gives the generator.
DF/NDF = *DF|NDF ; Drop frame or non-drop frame. Not in the 50 Hz formats and 23.98P.
EXT-LK DF/NDF = *INT|EXT ; Where the drop frame mode comes from while locked to an outside timecode.
EXT-LK UBIT = *INT|EXT ; Where the user bits come from while locked to an outside timecode.
LTC UBIT = *FIX|TIME ; Records your own user bits, or the time of day.
VITC UBIT (SD) = *FIX|TIME ; The same for VITC. Only with the CBKZ-MD01 software.
WATCH AUTO ADJ = OFF|*ON ; Sets the internal clock from the user bits of an outside timecode.
UBIT GROUP ID = *000|101
VITC INS LINE 1 = 12H|13H|14H|15H|*16H|17H|18H|19H ; Line for VITC. In the PAL area 9H to 22H, factory value 19H. Only with the CBKZ-MD01 software.
VITC INS LINE 2 = 12H|13H|14H|15H|16H|17H|*18H|19H ; Second line for VITC. In the PAL area 9H to 22H, factory value 21H. Only with the CBKZ-MD01 software.
@11/11 - 188 ESSENCE MARK :: Shot marks from the lens, and what PREV and NEXT look for.
RET SHOT MARK 1 = OFF|*ON ; Records shot mark 1 with the RET button on the lens.
RET SHOT MARK 2 = OFF|*ON ; Records shot mark 2 with the RET button on the lens.
INDEX PIC. POS = 0..10SEC*0 ; Which moment of a clip becomes its thumbnail.
FIND MODE = *R.ST|CLIP ; PREV and NEXT stop at a Rec Start mark, or at the first frame of a clip.
@12/12 - 189 CAM CONFIG 1 :: Tally, beep, status LCD and recording from another device.
REC TALLY BLINK = OFF|*ON ; Flashes the tally when the battery or the disc is almost at its end.
REC START BEEP = *OFF|ON ; Sound when recording starts and stops.
SUB LCD MODE SEL = *TIMER|OFF|CONT ; Whether the timecode stays on the status LCD after you switch off: for a time, not at all, or always.
SUB LCD TIMER = *1H|3H|8H ; How long, with TIMER.
HDSDI REMOTE I/F = *OFF|CHARA|G-TLY|R-TLY ; Starts and stops a recorder on the HD SDI output or the camera adapter. The other choices set how the viewfinder shows that it records: REC2, the green tally or the red tally.
PROAV DISPLAY = *DSABL|ENABL ; Shows the PROAV folder over FAM and FTP.
MIXED RECORDING = *DSABL|ENABL ; Allows clips of different formats on one disc.
SINGLE CLIP MODE = *OFF|ON ; Plays one clip and stops.
PB POSITION = *KEEP|TOP ; Where playback starts after you change between clips and a clip list.
@13/13 - 190 CAM CONFIG 2 :: Test signals, colour bars, remote control and fan.
TEST SAW SELECT = *SAW|REC ; Kind of test signal.
COLOR BAR SELECT = *ARIB|100%|75%|SMPTE ; Kind of HD colour bars.
USER & ALL ONLY = *OFF|ON ; Shows only the USER menu in the TOP menu.
RM COMMON MEMORY = *OFF|ON ; Uses the same settings with and without a remote control unit.
RM REC START = *RM|CAM|PARA ; Which record buttons work with a remote control unit: its own, the camcorder's, or both.
SHT DISP MODE = *SEC|DEG ; Shutter in seconds or degrees.
RM F NO DISPLAY = *CTRL|RET ; Iris value on a remote control unit: as sent by the camera, or as reported by the lens.
FAN CONTROL = *AUTO|R.MIN|MIN ; Automatic, slow while recording, or always slow. Near the alarm temperature the fan runs fast anyway.
FOCUS MAG SW = *MTRY|ALT ; Magnifies while you hold the ASSIGN switch, or switches on and off with each push. ALT goes off after five seconds.
@14/14 - 191 CAM CONFIG 3 :: Lens aberration correction and SD output.
ALAC = OFF|*AUTO ; Corrects lens errors with a lens that supports it.
DC SDI BANDWIDTH = *WIDE|NARW ; Bandwidth of the SD SDI output.
@15/15 - 191 PRESET WHITE :: The white balance you get at PRST.
COLOR TEMP <P> = ?colour temperature
C TEMP BAL <P> = R ; Finer than COLOR TEMP.
R GAIN <P> = R
G GAIN <P> = R ; The manual prints G GAIN here.
AWB ENABLE <P> = *OFF|ON ; Allows auto white balance while the WHITE BAL switch is at PRST.
@-/16 - 192 WHITE FILTER :: PDW-700 only. Electrical colour filters, because this model has no colour filter wheel.
ND FILTER CTEMP = *OFF|ON ; Gives each ND filter its own colour temperature.
ND FLT CTEMP <1> = *3200K|4300K|5600K|6300K ; For ND filter 1.
ND FLT CTEMP 2-4 = 3200K|4300K|*5600K|6300K ; For ND filters 2 to 4.
ELECTRICAL CC<A> = *3200K|4300K|5600K|6300K ; The four values an ASSIGN switch with ELECTRICAL CC steps through.
ELECTRICAL CC<B> = 3200K|*4300K|5600K|6300K
ELECTRICAL CC<C> = 3200K|4300K|*5600K|6300K|-----
ELECTRICAL CC<D> = 3200K|4300K|5600K|*6300K|-----
@16/17 - 192 DCC ADJUST :: Dynamic contrast control: keeps detail in bright parts. Works with the OUTPUT/DCC switch at CAM, DCC ON.
DCC FUNCTION SEL = *DCC|FIX ; Moves the knee point with the light, or keeps it fixed.
DCC D RANGE = 400%|450%|500%|550%|*600% ; Dynamic range.
DCC POINT = R ; Lowest knee point.
DCC GAIN = R
DCC DELAY TIME = R ; How fast it reacts.
DCC PEAK FILTER = R ; How strongly it reacts to peaks.
@17/18 - 193 AUTO IRIS 2 :: More settings for the automatic iris.
IRIS WINDOW = *1|2|3|4|5|6|VAR ; Part of the picture that is measured.
IRIS WINDOW IND = *OFF|ON ; Shows it as a frame.
IRIS LEVEL = R ; Brightness the automatic iris aims for.
IRIS APL RATIO = R ; Balance between peak and average.
IRIS VAR WIDTH = 20..479*240
IRIS VAR HEIGHT = 20..269*135
IRIS VAR H POS = -460..459*0
IRIS VAR V POS = -250..249*0
IRIS SPEED = R
CLIP HIGH LIGHT = *OFF|ON ; Reacts less to very bright areas.
@18/19 - 193 GENLOCK :: Locks the picture to a reference signal.
GENLOCK = OFF|*ON
GL HD H PHASE = R ; Horizontal phase of the HD output.
GL SD H PHASE = R ; Horizontal phase of the SD output. Hidden in 1080/23.98P.
REFERENCE = ?INTERNAL, GENLOCK or SDI IN
@19/20 - 193 ND COMP :: Corrects colour differences between the ND filters.
ND OFFSET ADJUST = *OFF|ON
CLEAR ND OFFSET = ! ; Deletes the corrections.
@20/21 - 194 AUTO SHADING :: Automatic black shading.
AUTO BLK SHADING = !
RESET BLK SHD = ! ; Deletes the correction.
TEST OUT SELECT = *VBS|Y|R|G|B|LCD ; Signal on the TEST OUT connector.
MASTER GAIN(TMP) = -6dB|-3dB|*0dB|3dB|6dB|9dB|12dB|18dB|24dB|30dB|36dB|42dB ; Temporary gain.
@21/22 - 194 APR :: Automatic pixel noise reduction: hides white specks.
APR = !
APR(SLS) = ! ; For the slow shutter. Takes about 30 minutes. Hidden in 720/59.9P with SCAN MODE 23.9P.
APR PRESET = ! ; Deletes what APR and the automatic black balance added.
@22/23 - 195 NETWORK 1 :: Wired network. NETWORK SETUP opens the page where you set the values.
NETWORK SETUP = ! ; Opens the NETWORK SETTING page.
DHCP = ?enabled or not
IP ADDRESS = ?address
SUBNET MASK = ?mask
DEF.GATEWAY = ?address
LINK SPEED = ?speed
DUPLEX = ?mode
DNS1 = ?address
UPnP = ?enabled or not
@22S/23S - 195 NETWORK SETTING :: Opened with NETWORK SETUP on the NETWORK 1 page. The manual does not draw this page.
DHCP = ENABLE|*DISABLE ; ENABLE asks the network for an address. The addresses below can then not be set.
IP ADDRESS = ?192.168.1.10
SUBNET MASK = ?255.255.255.0
DEF.GATEWAY = ?0.0.0.0
LINK SPEED = *AUTO|10Mbps|100Mbps
DUPLEX = *AUTO|FULL|HALF
DNS1 = ?0.0.0.0
DNS2 = ?0.0.0.0
UPnP = *DISABLE|ENABL
@23/24 - 196 NETWORK 2 :: Network reset and hardware address.
NET CFG RESET = ! ; Puts all network settings back to the factory values.
MAC = ?hardware address
@24/25 - 196 WPS :: Connects to a wireless access point with one push or a PIN.
Wi-Fi = *DSABL|ENABL
~
WPS MODE = *ONE PUSH|PIN CODE
{WPS MODE=PIN CODE}PIN = ! ; UPDATE shows a new PIN code. The manual prints UPDATE here.
~
WPS START = !
WPS STATUS = ?----- ; SCANNING while it looks for an access point, then OK or NG.
@25/26 - 197 Wi-Fi :: Status of the wireless LAN. Needs the optional CBK-WA01 adapter.
Wi-Fi SETUP = ! ; Opens the Wi-Fi SETTING page.
Wi-Fi STATUS = ?[-----] ; Signal strength, or CONNECT while it connects.
WIRELESS MODE = ?802.11b
SSID = ?(unknown)
NETWORK TYPE = ?INFRA
CH = ?1
AUTH = ?OPEN
ENCRYPTION = ?DISABLE
@25S/26S - 197 Wi-Fi SETTING :: Opened with Wi-Fi SETUP on the Wi-Fi page.
SCAN NETWORKS = ! ; Looks for networks. This can take minutes.
SSID = ? ; Network name, up to 32 characters.
NETWORK TYPE = INFRA|*ADHOC ; Access point, or directly to a computer.
CH = 1..11*1 ; Only in ad hoc mode.
AUTH = *OPEN|SHARED|WPA|WPA2
ENCRYPTION = *DISABLE|WEP|TKIP|AES
{ENCRYPTION=WEP}WEP KEY INDEX = *1|2|3|4
{ENCRYPTION=WEP|TKIP|AES}INPUT SELECT = *ASCII5|ASCII13|HEX10|HEX26 ; For WEP. With TKIP or AES the choices are ASCII8-63 and HEX64.
{ENCRYPTION=WEP|TKIP|AES}KEY = ? ; Network key.
@27/28 - 198 UP CONVERTER :: How an SD input is converted to HD.
UP CON PROCESS = FIELD|*ADPT ; Works from fields, or mixes frames and fields as needed.
UC DETAIL LEVEL = R ; Sharpness of edges.
UC CRISPENING = -8..7*0! ; The manual marks no factory value.
UC DETAIL LIMIT = R
UC LV DEPEND LVL = -8..7*0! ; The manual marks no factory value.
UC DTL FREQUENCY = 3.2M|4.5M|*5.0M|4.0M ; Centre frequency of the edges that are sharpened.
UC DTL H/V RATIO = -3..4*0! ; The manual marks no factory value.
@28/- - 198 SHUTTER SELECT :: PDW-F800 only. Shutter in seconds or in degrees.
SHUTTER SELECT = *SECOND|DEGREE
{SHUTTER SELECT=DEGREE}ADD = ! ; Stores an angle from 4.5 up to 360.0 degrees in an empty number.
{SHUTTER SELECT=DEGREE}DEL = ! ; Empties a number.
{SHUTTER SELECT=DEGREE}1 = ?angle ; Factory values: 216.0, 180.0, 90.0, 45.0, 22.5 and 11.2 in 59.94i and 29.97P. 180.0, 150.0, 90.0, 45.0, 22.5 and 11.2 in 50i and 25P. 180.0, 172.8, 144.0, 45.0, 22.5 and 11.2 in 23.98P.
{SHUTTER SELECT=DEGREE}2 = ?angle
{SHUTTER SELECT=DEGREE}3 = ?angle
{SHUTTER SELECT=DEGREE}4 = ?angle
{SHUTTER SELECT=DEGREE}5 = ?angle
{SHUTTER SELECT=DEGREE}6 = ?angle`,
FILE:`
@01/01 U 199 USER FILE :: Saves and loads the settings of the USER menu.
USER FILE LOAD = ! ; Loads from a Memory Stick.
USER FILE SAVE = ! ; Saves to a Memory Stick.
F.ID = ? ; Name of the file, up to 16 characters.
~
USER PRESET = ! ; Puts the USER menu back to its standard settings. The camcorder first asks PRESET OK?
@02/02 - 199 USER FILE 2 :: What counts as standard for the USER menu, and what a file may change.
STORE USR PRESET = ! ; Makes the current USER menu settings the standard.
CLEAR USR PRESET = ! ; Forgets that standard.
CUSTOMIZE RESET = ! ; Puts the factory pages back in the USER menu.
LOAD CUSTOM DATA = *OFF|ON ; Also loads which pages and items the USER menu has.
LOAD OUT OF USER = *OFF|ON ; Also loads items that are not in your USER menu now.
BEFORE FILE PAGE = *OFF|ON ; Also loads the pages that come after USER FILE in the USER menu.
USER LOAD WHITE = *OFF|ON ; Also loads the white balance.
@03/03 - 200 ALL FILE :: Saves and loads all settings.
ALL FILE LOAD = !
ALL FILE SAVE = !
F.ID = ? ; Name of the file, up to 16 characters.
ALL PRESET = ! ; Puts everything back to the preset values.
STORE ALL PRESET = ! ; Makes the current settings the preset values.
CLEAR ALL PRESET = ! ; Forgets those preset values.
3SEC CLR PRESET = *OFF|ON ; Lets you forget the preset of one item by holding the CANCEL/PRST side for three seconds.
NETWORK DATA = *OFF|ON ; Also loads the network settings.
@04/04 - 200 SCENE FILE :: The same as SCENE FILE in the PAINT menu.
1 = ?STANDARD
2 = ?STANDARD
3 = ?STANDARD
4 = ?STANDARD
5 = ?STANDARD
STANDARD = ! ; Goes back to the settings of the reference file.
SCENE RECALL = !
SCENE STORE = !
F.ID = ?STANDARD
@05/05 - 200 REFERENCE :: The reference file: your own standard for the paint settings.
REFERENCE STORE = ! ; Stores the reference in the camcorder.
REFERENCE CLEAR = !
REFERENCE SAVE = ! ; Saves it to a Memory Stick.
F.ID = ? ; Name of the file, up to 16 characters.
SCENE WHITE DATA = *OFF|ON ; Also loads the white balance with a scene file or STANDARD.
@06/- - 201 USER GAMMA :: PDW-F800 only. Loads your own gamma curves.
GAMMA LOAD = ! ; Loads the curves from a Memory Stick.
GAMMA RESET = ! ; Deletes them from the camcorder.
F.ID  = ?file in the camcorder
F.ID = ?file on the Memory Stick
DATE = ?date of that file
@07/06 - 201 LENS FILE 1 :: Stores corrections for each lens.
LENS FILE RECALL = !
LENS FILE STORE = !
F.ID = ?No Offset ; Name of the lens file, up to 16 characters.
SOURCE = ?MEMORY1 ; Number of the lens file loaded last.
LENS NO OFFSET = ! ; Works without corrections.
LENS AUTO RECALL = *OFF|ON|S.No ; Loads the file that belongs to the lens: by its name, or with S.No by its serial number. Needs a lens with serial communication.
L.ID = ?lens name
L.MF = ?lens maker
@08/07 - 202 LENS FILE 2 :: The corrections in a lens file. The page shows EX while the lens extender is on and 08 while the shrinker is on.
LENS M VMOD = R ; Shading from top to bottom.
LENS CENTER H = -480..479*0 ; Place of the centre mark.
LENS CENTER V = -270..269*0
TEST OUT SELECT = *VBS|Y|R|G|B|LCD ; Signal on the TEST OUT connector.
LENS R FLARE = R
LENS G FLARE = R
LENS B FLARE = R
LENS W-R OFST = R ; Red offset of the white balance.
LENS W-B OFST = R ; Blue offset of the white balance.
@09/08 - 202 LENS FILE 3 :: White shading in a lens file.
SHADING CH SEL = *R|G|B|TEST ; Colour you adjust. TEST follows TEST OUT SELECT.
TEST OUT SELECT = *VBS|Y|R|G|B|LCD ; Signal on the TEST OUT connector.
LENS R/G/B H SAW = R
LENS R/G/B H PARA = R
LENS R/G/B V SAW = R
LENS R/G/B V PARA = R
@10/09 - 202 MEMORY STICK :: Formats the Memory Stick, and opens a file page when you insert one.
M.S. FORMAT = ! ; Deletes everything on the Memory Stick.
M.S. IN > JUMP TO = *OFF|USER|ALL|SCENE|LENS|REFER|USER1 ; Page that opens when you insert a Memory Stick.`,
DIAGNOSIS:`
@01/01 - 203 HOURS METER :: How long the camcorder has worked. The items with (rst) can be put back to zero.
OPERATION = ?hours ; Hours switched on.
LASER = ?hours ; Total output of the optical heads.
OPERATION (rst) = ?hours
SPINDLE (rst) = ?hours ; Hours the disc has turned.
LOADING (rst) = ?times ; Number of discs loaded.
SEEK (rst) = ?hours ; Hours the optical heads have searched.
@02/02 - 203 TIME/DATE :: Sets the internal clock.
ADJUST = ! ; Sets the clock with the values below.
HOUR = ?
MIN = ?
SEC = ?
YEAR = ?
MONTH = ?
DAY = ?
@03/03 - 203 ROM VERSION 1 :: Software versions.
PACKAGE: = ?X.XX
SY1: = ?X.XX
SY2K: = ?X.XX
SY2U: = ?X.XX
DRV: = ?X.XX
AT: = ?X.XX
FP: = ?X.XX
@04/04 - 203 ROM VERSION 2 :: Software versions.
LVIS: = ?X.XX
TSYS: = ?X.XX
TMBP: = ?X.XX
FAM: = ?X.XX
LABY: = ?X.XX
BRDG: = ?X.XX
PIER: = ?X.XX
CAVA: = ?X.XX
@05/05 - 203 ROM VERSION 3 :: Software versions.
DSP0: = ?X.XX
DSP2: = ?X.XX
PRXA: = ?X.XX
@06/06 - 204 DEV STATUS :: Status of the devices inside the camcorder. For service.
I/O = ?MS, FP, CN, DCP, VF
D/A = ?DCP1, DCP2, DCP3
EEPROM = ?CN, DCP, DR
FRAM = ?AT
FAN = ?MB
LSI = ?DCP1, DCP2, DCP3, DCP4, TG
SCI = ?SY, RM
@07/07 - 204 OPTION :: Which options are fitted. Each line has a mark while that option is there.
HD/SD-SDI INPUT = ?mark ; CBK-HD01 board.
COMPOSITE INPUT = ?mark ; CBK-SC02 board.
[700]SD REC & PB = ?mark ; CBKZ-MD01 software.
[700]24P REC & PB = ?mark ; CBKZ-FC02 software.`,
};
const PRE={OPERATION:'0',PAINT:'P',MAINTENANCE:'M',FILE:'F',DIAGNOSIS:'D'},MODELS=['F800','700'],MENU={};
{const mo=s=>{const m=s.match(/^\[(F800|700)\]/);return m?[m[1],s.slice(m[0].length)]:['',s]};
const one=s=>{s=s.trim();if(s=='!')return{k:'run'};if(s=='R')return{k:'num',a:-99,b:99,u:'',s:1,d:0,dp:0};let nf=0;if(s.startsWith('?~')){s=s.slice(2);nf=1}
 if(s[0]=='?')return{k:'show',v:s.slice(1)};
 const q=s.match(/^(-?[\d.]+)\.\.(-?[\d.]+)([^*\/!]*)(?:\/([\d.]+))?(?:\*(-?[\d.]+))?(!?)$/);
 if(q)return{k:'num',a:+q[1],b:+q[2],u:q[3],s:+(q[4]||1),d:q[5]==null?null:+q[5],nf:!!q[6],dp:Math.max(...[q[1],q[4]||''].map(x=>(x.split('.')[1]||'').length))};
 const o=s.split('|'),d=o.findIndex(x=>x[0]=='*'),z=o.findIndex(x=>x[0]=='~');return{k:'opt',o:o.map(x=>x.replace(/^[*~](?=.)/,'')),d:d<0?(z<0?(nf?0:-1):z):d,nf:d<0}};
for(const [m,src] of Object.entries(MENU_SRC)){MENU[m]=[];for(const l of src.trim().split('\n')){
 if(l[0]=='@'){const [,a,b,u,p,t,w]=l.match(/^@([^\s\/]+)\/(\S+) (\S+) (\d+) (.*?) :: (.*)$/),tt=t.match(/^\[700\](.*)\[F800\](.*)$/),no={F800:a,700:b},id=m[0]+':'+(tt?tt[2]:t);
  MENU[m].push({menu:m,id,no,u:u=='U',p:+p,t:{F800:tt?tt[2]:t,700:tt?tt[1]:t},what:w,m:a=='-'?'700':b=='-'?'F800':'',sub:/S$/.test(a),items:[]});continue}
 let [im,r]=mo(l);if(r=='~'){MENU[m].at(-1).items.push({sp:1,m:im,n:''});continue}
 let c='';const cm=r.match(/^\{(.*?)\}/);if(cm){c=cm[1];r=r.slice(cm[0].length)}
 const [,n,x]=r.match(/^(.*?) = (.*)$/),i=x.indexOf(' ; ');
 MENU[m].at(-1).items.push({n,m:im,c,f:one(i<0?x:x.slice(0,i)),note:i<0?'':x.slice(i+3)})}}}
const pageNo=(p,m)=>{const q=p.no[m]=='-'?p.no[m=='700'?'F800':'700']:p.no[m];return PRE[p.menu]+(p.sub?q.slice(0,-1):q)};
const numText=(f,v)=>v==null?'---':v.toFixed(f.dp)+f.u;
const optText=x=>{const f=x.f;return f.k=='run'?'push to run':f.k=='show'?'display only, or you enter it':f.k=='num'?`${f.a.toFixed(f.dp)} to ${f.b.toFixed(f.dp)}${f.u}`+(f.nf||f.d==null?'':` (factory ${numText(f,f.d)})`):(f.o.length>30?f.o.slice(0,4).join(', ')+' … '+f.o.at(-1):f.o.join(', '))+(f.nf||f.d<0?'':` (factory ${f.o[f.d]})`)};

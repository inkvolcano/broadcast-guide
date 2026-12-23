/* Settings of the OCP-300 touch screen, from the tables in the operation manual (1st edition, July 2014). Page numbers are PDF pages.
   Each group: id, n, p, scr = pictured screens [id, name], items [name, where, what it does, options, page, pictured screen]. */
window.OCP_MANUAL='https://www.ikegami.com/dl/_en/4be2983bcdbc986c2b7bf6773f4709bf';
window.OCP_MENU=(()=>{
const sw={FL:'Flare OFF, Matrix OFF, Black Gamma, Black STR/PRS',WM:'W.Clip OFF, Matrix OFF, Knee OFF',KN:'W.Clip OFF, Matrix OFF, Knee OFF, Auto Knee',BS:'Matrix OFF, B.Shade OFF, W.Shade OFF',WS:'W.Clip OFF, Matrix OFF, Knee OFF, W.Shade OFF',RGB:'Red, Green, Blue',RGBM:'Red, Green, Blue, Master',RGBT:'Red, Green, Blue, Total',SH:'H Saw, H para, V Saw, V para'};
/* table rows: selection | sub selection | knobs | switches | what | page */
const rows=(t,s)=>t.trim().split('\n').map(l=>{const [a,b,k,w,what,p,scr]=l.split('|').map(x=>x.trim()),K=sw[k]||k,W=sw[w]||w;return [b||a,b?a:'',what+(K?' Knobs: '+K+'.':'')+(W?' Switches on the screen: '+W+'.':''),'',+p,scr||'']});
const G=[
{id:'ope',n:'Operation (OPE)',p:53,scr:[['ope1','Page 1/3'],['ope2','Page 2/3'],['ope3','Page 3/3']],what:'The screen for daily use. These are the three pages as they are set at the start. You can change them and make up to five pages.',items:[
['C.Temp 5600K','Pages 1 and 2','Turns the electronic 5600 K color temperature filter on or off.','',54,'ope1'],['Soft DTL','Page 1','Turns soft detail on or off.','',54,'ope1'],['VAR.','Page 1','Switches between preset and variable shutter.','',54,'ope1'],['Auto Knee','Page 1','Turns automatic knee correction on or off.','',54,'ope1'],['Color SAT.','Page 1, knob 1','Turns the color saturation control on or off. When it is on, knob 1 sets the level.','',54,'ope1'],['Skin DTL','Page 1, knob 2','Turns skin detail on or off. When it is on, knob 2 sets the level.','',54,'ope1'],['Shutter','Page 1, knob 3','Turns the electronic shutter on or off. When it is on, knob 3 sets the speed.','',54,'ope1'],['Black STR/PRS','Page 1, knob 4','Turns black stretch or press on or off. When it is on, knob 4 chooses the setting.','',54,'ope1'],
['Gain Red','Page 2, knob 1','Sets the red gain.','',55,'ope2'],['VAR C.Temp','Page 2, knob 2','Turns the variable color temperature on or off. When it is on, knob 2 sets it.','',55,'ope2'],['Gain Blue','Page 2, knob 3','Sets the blue gain. The picture in the manual shows it above knob 3, the text says knob 4.','',55,'ope2'],['Gain Master','Page 2, knob 4','Sets the master gain. The picture in the manual shows it above knob 4, the text says knob 3.','',55,'ope2'],
['Zoom Remote','Page 3, knob 1','Turns remote zoom on or off, for a lens with a serial connection. When it is on, knob 1 zooms.','',56,'ope3'],['ATW','Page 3','Turns automatic tracking of the color temperature on or off.','',56,'ope3'],['Digital Ext','Page 3, knob 2','Turns the digital extender on or off. Knob 2 changes the magnification.','',56,'ope3'],['Filter Hold','Page 3','Blocks filter changes while it is on.','',56,'ope3'],['AVC','Page 3','Turns automatic control of the picture level on or off.','',56,'ope3'],['Night Mode','Page 3, knob 3','While AVC is on, chooses how AVC works in the dark.','1, 2, 3, 4 (page 244)',56,'ope3'],['Focus Remote','Page 3, knob 4','Turns remote focus on or off, for a lens with a serial connection. When it is on, knob 4 focuses.','',56,'ope3']]},
{id:'video1',n:'Video 1',p:58,scr:[['video1','Gamma']],what:'Opened with Video on the Setup screen. Values run from -100 to +100, except for some items.',items:rows(`
Ped||RGBM||Pedestal, the black level.|59
Black Set||RGB|Gain Wobble|Black set adjustment.|59
Flare||RGBM|FL|Flare correction.|59
Gamma|Gamma|RGBM|FL|Gamma adjustment.|59|video1
Gamma|Black Gamma|RGBM|FL|Black gamma adjustment.|59
Gamma|Step Gamma|Gamma Step, Gamma Mode|FL|Chooses the gamma step and the gamma mode.|59
Gain|Gain|RGBM|W.Clip OFF, Matrix OFF, Knee OFF, DTL OFF|Gain adjustment.|60
Gain|AWB ch|AWB ch|W.Clip OFF, Matrix OFF, Knee OFF, HEAD|Chooses the automatic white balance channel.|60
CSTM Gamma||Width, Point, Level, Gamma Mode|Zebra IND, Default Clear, Gamma OFF|Shape of the custom gamma. Default Clear sets it back. The table in the manual calls this Flexible Mode.|60
Shutter||||The button is on the screen. The manual gives no table for it.|58`)},
{id:'video2',n:'Video 2',p:61,items:rows(`
Black Shade|Red|SH|BS|Black shading in red.|61
Black Shade|Green|SH|BS|Black shading in green.|61
Black Shade|Blue|SH|BS|Black shading in blue.|61
White Shade|Red|SH|WS|White shading in red.|61
White Shade|Green|SH|WS|White shading in green.|61
White Shade|Blue|SH|WS|White shading in blue.|61
WHT Clip||RGB|KN|White clip adjustment.|62
Knee|Point|RGBT|KN|Knee point.|62
Knee|Slope|RGBT|KN|Knee slope.|62
Knee|Others|Smooth Knee, Super Knee|KN|Chooses smooth knee and super knee.|62`)},
{id:'detail',n:'Detail',p:63,what:'The D/C Detail screen has the same items for the down-converted picture, except Hi-Light. It works only with a camera and base station that have a down converter.',items:rows(`
DTL|DTL 1|Gain, FREQ., B/W, Balance|Diagonal DTL, DTL OFF, Slim DTL|Detail gain, boost frequency, black and white balance, and balance.|63
DTL|DTL 2|Thresh, Fine, Noise SUP., Z.Track Gain|Z.Track DTL, DTL OFF|Detail threshold, fine detail, noise suppression and zoom tracking.|63
Soft||White SUP., Black SUP.|DTL OFF, Soft DTL|Soft detail, with white and black suppression.|63
Skin|Gain|Gain, R Hue, B Hue, Z.Track Gain|Zebra IND., Z.Track Skin, DTL OFF, Skin DTL|Skin detail gain and the hue it works on.|64
Skin|Skin Hue||Hue Marker, AHD Start, DTL OFF, Skin DTL|Finds the skin hue automatically.|64
Color|Level|Gain|DTL OFF, Color DTL|Color detail gain.|64
Color|Object Clip|Size, H POS., V POS.|Hue Marker, AHD Start, DTL OFF, Color DTL|Size and position of the hue marker.|64
Color|Clip ADJ.|Phase, Fine, Width1, Width2|Key INV., Zebra IND., DTL OFF, Color DTL|Tunes the hue and its range.|64
Hi-Light||Gain, Limit|DTL OFF, Hi-Light DTL|Detail in the highlights.|64`)},
{id:'color',n:'Color',p:65,what:'The D/C Color screen has Matrix and Color SAT. for the down-converted picture. It works only with a camera and base station that have a down converter.',items:rows(`
Matrix|Red|R-G, R-B, Matrix Select|Matrix OFF|Matrix for red.|65
Matrix|Green|G-R, G-B, Matrix Select|Matrix OFF|Matrix for green.|65
Matrix|Blue|B-R, B-G, Matrix Select|Matrix OFF|Matrix for blue.|65
Color SAT.||Color SAT.|Chroma OFF, Color SAT.|Color saturation.|65
Custom Color 1|Object Clip|Size, H POS., V POS.|Hue Marker, AHD Start, CSTM Color 1|Size and position of the hue marker.|66
Custom Color 1|Clip ADJ.|Phase, Fine, Width1, Width2|Key INV., Zebra IND., CSTM Color 1|Tunes the hue and its range.|66
Custom Color 1|Color|Hue, SAT., Value, DTL|DTL OFF, CSTM Color 1|Changes hue, saturation, lightness and detail of the chosen color.|66
Custom Color 2|Object Clip|Size, H POS., V POS.|Hue Marker, AHD Start, CSTM Color 2|Size and position of the hue marker.|66
Custom Color 2|Clip ADJ.|Phase, Fine, Width1, Width2|Key INV., Zebra IND., CSTM Color 2|Tunes the hue and its range.|66
Custom Color 2|Color|Hue, SAT., Value, DTL|DTL OFF, CSTM Color 2|Changes hue, saturation, lightness and detail of the chosen color.|67
Color CORR.|R / Yl|R Hue, R SAT., Yl Hue, Yl SAT.|Color CORR.|Color corrector for red and yellow.|68
Color CORR.|G / Cy|G Hue, G SAT., Cy Hue, Cy SAT.|Color CORR.|Color corrector for green and cyan.|68
Color CORR.|B / Mg|B Hue, B SAT., Mg Hue, Mg SAT.|Color CORR.|Color corrector for blue and magenta.|68
Color Temp.||Red, Blue, Master, VAR C.Temp|ATW, Matrix OFF, C.Temp 5600K, VAR C.Temp|Gain and variable color temperature.|68
Color Hue||Color Hue|Color Hue|Color hue.|68`)},
{id:'system',n:'System, Lens, Triax, Others',p:69,scr:[['system','System'],['lens','Lens'],['triax','Triax'],['others','Others']],items:rows(`
GL. Phase|System|SC Coarse, SC Fine, D/C H Phase, H Phase||Subcarrier and horizontal phase.|69|system
Enc|System|Gain, Chroma||Encoder gain and chroma.|69
Aspect Ratio|System|Mode Select||Chooses the picture shape of the SD output.|69
Auto Iris|Lens|Peak Ratio, Level|Iris Set Mode|Peak ratio and level of the automatic iris.|70|lens
Zoom Focus|Lens|Zoom, Focus|Zoom Remote, Focus Remote|Zoom and focus of the lens.|70
SD Triax, TA Level|Triax|Y, Cb, Cr|Head Bars|TA level in SD.|71|triax
SD Triax, BS Level|Triax|RGB|Head Bars|BS level in SD.|71
SD Triax, BS BLK Set|Triax|RGB|Head Bars|BS black set in SD.|71
HD Triax, TA Level|Triax|Y, Pb, Pr|Head Bars|TA level in HD.|71
HD Triax, TA Black|Triax|Y, Pb, Pr|Head Bars|TA black in HD.|71
DGTL EXT.|Others|MAG|Digital Ext|Magnification of the digital extender.|72|others
AVC|Others|Night Mode|AVC, Filter Hold|Automatic picture level and its night mode.|72
MIC Gain|Others|MIC1 Fine, MIC1 Step, MIC2 Fine, MIC2 Step||Output of the two microphones, fine and in steps.|72`).map(([n,at,...r])=>[at,n,...r])},
{id:'onoff',n:'ON/OFF CTRL',p:74,scr:[['onoff','Page 1/6']],what:'Six pages of on and off switches for functions of the camera and the base station.',items:rows(`
Page 1/6||Gamma Mode, Gamma Step, Smooth Knee, Super Knee|Flare OFF, Gamma OFF, Black Gamma, B.Shade OFF, W.Shade OFF, W.Clip OFF, Knee OFF, Auto Knee|Black level, gamma, shading and knee.|75|onoff
Page 2/6|||DTL OFF, Soft DTL, Skin DTL, Slim DTL, Diagonal DTL, Z.Track DTL, Z.Track Skin, Color DTL, Hi-Light DTL|Detail.|75
Page 3/6||Matrix Select|Color SAT., Chroma OFF, Color CORR., C.Temp 5600K, CSTM Color 1, CSTM Color 2, Matrix OFF, ATW, VAR C.Temp|Color.|76
Page 4/6||Lens File No., Super V, Shutter, Black STR/PRS|Diascope, Test Pulse, Super V, Shutter, VAR., Black STR/PRS, Color HUE|Shutter, tests and lens file.|76
Page 5/6||ND Filter, CC Filter, EFF Filter, Night Mode|Head, Filter Hold, AVC|Filters.|77
Page 6/6||MAG, AWB ch, Gain|Zoom Remote, Focus Remote, Digital EXT., Head|Zoom, focus, extender, white balance channel and step gain.|77`)},
{id:'auto',n:'Auto Setup and REF. Setup',p:78,scr:[['auto','Auto Setup'],['ref','REF. Setup']],items:[
['Full','Auto Setup','Runs every automatic setup and starts the camera settings fresh. Mainly for maintenance.','',78,'auto'],['Level','Auto Setup','Sets the picture level. For the daily setup.','',78,'auto'],['Full Quick','Auto Setup','Needs no chart, because it uses a built-in signal. Adjusts more than Quick, so it takes longer.','',78,'auto'],['Quick','Auto Setup','Needs no chart, because it uses a built-in signal.','',78,'auto'],['Black Shade','Auto Setup','Adjusts black shading automatically.','',78,'auto'],['Skin Hue','Auto Setup','Finds the hue that skin detail works on.','',78,'auto'],['Diascope and Test Pulse','Auto Setup','Switch the diascope and the test pulse on or off when a setup needs them.','',78,'auto'],['Start','Auto Setup','Starts the chosen setup. Press it again to stop. It blinks when the setup failed (NG); press it to clear that.','',79,'auto'],
['Level REF.','REF. Setup','Makes the reference data for the automatic setup.','',80,'ref'],['ABB REF.','REF. Setup','Makes the reference data of the black level for automatic black balance.','',80,'ref'],['AWB REF.','REF. Setup','Makes the reference data of the gain for automatic white balance.','',80,'ref'],['Start','REF. Setup','Hold it to start.','',80,'ref']]},
{id:'format',n:'Format, WFM/PM, Menu',p:81,scr:[['format','System Format'],['wfm','WFM/PM'],['menu','Menu']],items:[
['Video format','System Format','From left to right, the five buttons set the base frequency, image size, field frequency, sub sampling and sampling bits. Each opens a window with the choices of the connected equipment.','',82,'format'],['Execute','System Format','Restarts the camera and the base station in the new format.','',82,'format'],
['R, G, B, Y, ENC, -G','WFM/PM','Chooses the signal on the waveform monitor and picture monitor outputs. Not all equipment supports -G.','',83,'wfm'],['SEQ','WFM/PM','Sends R, G and B to the waveform monitor as three waves. The monitor needs a WFM remote cable to the base station.','',83,'wfm'],['Super/Mix','WFM/PM','On: the chosen signals go out together. Off: only the last one you pressed.','',83,'wfm'],
['Menu','Menu','Hold Menu on the Setup screen to open the menu of the base station or camera on the picture monitor. Turn Select or Next to move, press Enter to confirm.','',[84,175],'menu'],['Quit','Menu','Closes that menu.','',175,'menu'],['BARS TITLE','Menu of the base station','Shows a title on the color bars, and lets you edit and place it. The screens appear on the picture monitor.','',[176,177,178]]]},
{id:'card',n:'Memory card and names',p:85,scr:[['setup2','Setup page 2/2'],['card','MEM.Card Save/Load'],['sf','SceneFile Name'],['cam','Camera ID']],items:[
['File type','MEM.Card Save/Load','Chooses what to save or load: all files, lens file, snapshot file, scene file or reference file.','All Files, Lens File, Snapshot File, Scene File, REF File',[121,124],'card'],['RDF File','MEM.Card Save/Load','For updating the firmware of the connected equipment.','',124,'card'],['SAVE, LOAD, File Clear','MEM.Card Save/Load','Chooses what Execute does. A deleted file cannot be restored.','',[122,124,127],'card'],['File name','MEM.Card Save/Load','Up to 8 characters, and 3 for the extension. Without a name the panel makes one, starting with NONAME01.','',120,'card'],['File Search','MEM.Card Save/Load, knob 3','Looks through the files on the card. If you typed the first letters, it shows only files that start with them.','',124,'card'],['Message','MEM.Card Save/Load','WARNING asks before a file is overwritten or a different kind of file is loaded. ERROR says why it did not work.','',[129,130,131,132]],
['Scene file name','SceneFile Name','Gives each scene file a name of up to 31 characters. Store saves it in the camera.','',[179,180],'sf'],['Camera ID','Camera ID','Name of the camera, up to 48 characters. It can be shown on the picture monitor.','',[181,183],'cam'],['Character keys','Both name screens','INS inserts a character, DEL deletes one, CLR deletes all. Knob 2 chooses the kind of character: abc, ABC, 012 or #%&.','',[180,183],'sf']]},
{id:'std',n:'Standard Set (STD)',p:166,scr:[['std','Standard Set']],what:'Puts the camera and the base station back to standard settings.',items:[
['Clear to Standard: Basic','','Puts the picture settings back to standard.','',[166,170],'std'],['Clear to Standard: Complete','','The same, and also system settings such as phase and SD picture shape.','',[166,169],'std'],['Preset File Load: Head, BS/CCU','','Loads a preset file of the camera or the base station. Then choose Engineer or Factory. Only for equipment that supports it.','Engineer, Factory',[169,172],'std'],['All MAN. Set/Clr','','Set remembers every current value as the reference. Clear goes back to the remembered values.','',116,'std']]},
{id:'info',n:'Information (INFO)',p:133,scr:[['info','Information'],['stat','Camera Status 1/3'],['diag','Diagnostic 1/2'],['opt','Optical Level'],['fw','Firmware 1/2'],['fpga','FPGA 2/2'],['set','OCP Setting 1/10'],['oth','Others 1/3']],items:[
['Camera Status','Page 1/3','Shows which functions are on. White: the standard setting. Red on white: different from the standard. Press the left or right half to jump to the matching ON/OFF CTRL page.','',[133,134,141],'stat'],['Camera Status','Page 2/3','Color saturation, chroma, color corrector, color temperature, custom colors, matrix, ATW, color hue, Super V, shutter, diascope, test pulse, black stretch and lens file.','',134],['Camera Status','Page 3/3','Filters, AVC, filter hold, night mode, step gain, digital extender, zoom and focus remote, and white balance memory.','',135],
['Diagnostic','Page 1/2','Condition of the camera and the base station: power, battery, memory, fan, temperature, optical level, cable and sync.','',136,'diag'],['Optical Level','Diagnostic 2/2','Light level in the fiber cable. Green is OK, yellow is attention, red is a warning or NG.','',[136,137],'opt'],['Firmware','','Firmware numbers of the panel and the connected equipment.','',138,'fw'],['OCP Setting','10 pages','Lists the settings of the panel: Setting on pages 1 to 3, Customize on 4 to 6, Control Depth on 7 and 8, STD Function on 9 and 10.','',[139,140],'set'],['Others','3 pages','Clock, clock battery, connection and firmware, then the network assignment, then the options that are enabled.','',[140,141],'oth']]},
{id:'ocpset',n:'OCP Setup (OCP SET)',p:87,scr:[['ocp','OCP Setup'],['depth','Control Depth'],['pass','Change Password'],['assign','Assign'],['user','User Preset'],['opep','OPE Preset'],['data','Memory Card'],['init','Initial Setup'],['preset','Preset File']],items:[
['Control Depth','','Limits what can be used, protected by a password of 4 digits. Blocked functions show a padlock. The factory password is 0000.','Basic: no LCD operation. Standard: like an OCP-790. Extended: like an OCP and an MCP. Complete: no limits (factory setting)',[158,159],'depth'],['Change Password','Control Depth','Type the old password, then the new one twice.','',161,'pass'],
['Assign: OCP-300','','Network address of this panel.','ARC ID 01h to FFh; IP address, subnet mask and default gateway 0 to 255 for each number',[144,147],'assign'],['Assign: BS/CCU','','Address of the base station this panel controls.','ARC ID 01h to FFh; IP address',[145,148],'assign'],['Assign: Program No','','Camera number, shown on the panel and on the camera. OFF hides it.','',149,'assign'],
['User Preset','','Puts buttons of your choice on the USER screen: 5 pages with up to 8 buttons.','Buttons from Video1, Video2, Detail1, D/C Detail, Color, D/C Color, Lens, Others and Auto Setup',[185,186,187,188],'user'],['OPE Preset','','Changes the Operation screen: 5 pages with 8 switches and 4 knobs.','',[190,191,192,193],'opep'],
['Memory Card','','Saves the settings of the panel to a memory card or loads them.','All Data, Panel Menu, Custom Data, User Data, Logo Data, Depth Data, Standard Data, RAM Data, Key Data',[195,196],'data'],['Initial Setup','','Teaches the panel where the iris knob is fully open and fully closed.','',[200,201,202],'init'],['Preset File','','Saves or loads the panel settings in the panel itself. RAM Clear puts everything back to the initial settings.','User File, Factory File, RAM Clear, Logo Data Clear',[197,198,199],'preset']]},
{id:'cfg',n:'Panel Config',p:215,scr:[['cfgtop','TOP 1/2'],['cfgtop2','TOP 2/2'],['cfgset','SETTING 1/4'],['cfgset4','SETTING 4/4'],['cfgcon','CONTROL 1/2'],['cfgcus','CUSTOMIZE 1/2'],['cfgud','UP/DOWN SEL'],['cfgsw','SW'],['cfgvr','VR'],['cfgdep','CONTROL DEPTH 1/7'],['cfgstd','STD FUNCTION 1/7']],what:'Settings that change how the panel itself works. Open it with OCP SET, Panel Config.',items:`
ICCP|IRIS CONTROL|How the iris is controlled over the serial command.|ABS (initial), REL|219
Network|IRIS CONTROL|How the iris is controlled over the network.|REL (initial), ABS|219
Add Data DISP|IRIS CONTROL|RELATIVE blinks when the panel and the lens differ.|BLINK (initial), OFF|219
RANGE/SENSE|IRIS CONTROL|Enables the RANGE and SENS knobs.|ENA (initial), DIS|219
IRIS SW|IRIS CONTROL|GUARD means you must hold the iris switches.|STD (initial), GUARD|219
Para OFF CLR|IRIS CONTROL|Clears the iris data when a parallel connection ends. Only with ABS.|ON (initial), OFF|219
Tally Guard|CONTROL|Blocks switches while the camera is on air.|OFF (initial), LIMIT, ALL|220|cfgcon
AWB/ABB SW|CONTROL|What a short and a long press of AWB and ABB do. GUARD: hold to run. NOTAT: no quick setup on a long press.|STD (initial), GUARD, NOTAT|220|cfgcon
CAL200% SW|CONTROL|GUARD: hold CAL to get the 200% signal.|STD (initial), GUARD|220|cfgcon
SF Name Entry|CONTROL|Opens the name screen when you store a scene file.|OFF (initial), ON|220|cfgcon
OCP Mode|CONTROL|3D camera control or camera selection. These need a paid key file.|NOR (initial), 3D, SEL|220|cfgcon
Lens File|CONTROL|Number of lens files.|STD (initial), OPT|220
Hi Gain Send|CONTROL|Allows step gain of 60 dB or more.|DIS (initial), ENA|220
Black Knob|PAINT KNOB|What the R/G/B PED/FLARE knobs do. SEL lets the switch on the panel choose.|SEL (initial), PED, FLARE|221
Center Flare|PAINT KNOB|What the middle flare knob does.|AUTO (initial), G CH, M CH|221
G Gain|PAINT KNOB|What the middle gain knob does: green gain or master gain.|G CH (initial), M CH|221
BUZZER|SETTING|This item is on the menu picture. The manual gives no table for it.||216
Gain VR|RANGE|Range of the gain knobs.|6dB (initial), 3dB, 1.5dB|221
Black VR|RANGE|Range of the PED/FLARE knobs.|STD, 1/2, 1/4, 1/8, 1/16|221
FUNC VR|RANGE|Range of F.VR1 and F.VR2.|STD, 1/2, 1/4, 1/8, 1/16|221
M.PED VR|RANGE|Range of the MASTER PED knob.|STD, 1/2, 1/4, 1/8, 1/16|221
RE|RANGE|How fast the four knobs under the screen change a value.|STD, 1/2, 1/4, 1/8, 1/16|222
DATE/TIME|SETTING|Sets the clock.|Year, Month, Date, Hour, Minute|223
M PED Value|DISPLAY|What the MASTER PED display shows: video level or control data.|%data (initial), CONTL|223
W.Clip Value|DISPLAY|What the white clip value shows.|CONTL (initial), %dat|223
Call Latch|DISPLAY|Keeps blinking for 20 seconds after a call from the camera.|ON (initial), OFF|223
Program No.|DISPLAY|Whose camera number is shown. The table marks FIX as initial, but page 156 calls CAM the standard setting.|FIX, CAM, SELF|223
DISP LIMIT|DISPLAY|Limits the shown values to 100 up or down.|ON (initial), OFF|223
C.Temp|DISPLAY|Display of C.Temp 5600K.|OFF (initial), ON|223
Connect WARN|DISPLAY|Warns when another panel is connected to the same equipment.|OFF (initial), ON|223
DISP OFF Time|DISPLAY|Time until the screen turns off.|OFF to 10S in steps of 1 second. Initial: 5S|223
LCD|BRIGHT|Brightness of the screen.|1 (darkest) to 15. Initial: 9|224
Program No.|BRIGHT|Brightness, 1 is darkest.|1 to 3. Initial: 3|224
Parameter|BRIGHT|Brightness, 1 is darkest.|1 to 3. Initial: 3|224
LED|BRIGHT|Brightness, 1 is darkest.|1 to 3. Initial: 3|224
None SEL Mode|CAMERA SELECT|Shown only with the camera selection key.|STD (initial), GUARD|224
PAU|SYSTEM|For use with a panel assignment unit.|OFF (initial), ON|225
ENG File CCU|SYSTEM|Which engineer file the base station loads.|ENG1 (initial), ENG2, ENG3|225
PV CMD Send|SYSTEM|Sends a command when you press PREVIEW.|ON (initial), OFF|225
P.Enable SW|SYSTEM|GUARD: ENABLE works only after assignment, with a panel assignment unit.|STD (initial), GUARD|225
IRIS/MPED ENA|SYSTEM|State of IRIS/M.PED ENABLE at the start.|OFF (initial), ON, MEM|225
EXT2 5pin SEL|EXTERNAL I/O|Output on pin 5 of EXT-2.|G TLY (initial), EXT, ALARM|225
EXT2 6pin SEL|EXTERNAL I/O|Output on pin 6 of EXT-2.|Y TLY (initial), EXT, ALARM|225
UP/DOWN SEL|CUSTOMIZE|What the six up and down switches do, on 5 pages.|EMPTY, ND, CC, EFF, GAIN, GAMMA, G MOD, B.STR, AWBCH, SHUT, SPEED, VCT, D.EXT, AVC, ATW, S.KNEE, MTRX, KNEE, FLARE, DTL, W.CLP|231|cfgud
FUNC SW1 to SW4|CUSTOMIZE, SW|What F1 to F4 do.|EMPTY, SHUTT, VCT, AVC, ATW, KNEE, FLARE, DTL, W.CLP, MTRX, ENG.F, STD, DJMP1 to DJMP4, WM/PM, FLT.D, SEL, VR.PG|234|cfgsw
FUNC VR1 and VR2|CUSTOMIZE, VR|What F.VR1 and F.VR2 do, on 2 pages.|EMPTY, VCT, MGAIN, SKIN, C.SAT., POINT, SLOPE, DTL, M.GAM, HiDTL|237|cfgvr
CONTROL DEPTH|TOP|From which control depth each function may be used.|BASIC, STD, EXTD, CMP|240|cfgdep
STD FUNCTION|TOP|The standard setting of each function, used by Camera Status and Clear to Standard.||243|cfgstd
DEFAULT RESET|TOP 2/2|Puts all of Panel Config back to the initial settings.||246|cfgtop2`.trim().split('\n').map(l=>{const [n,at,w,o,p,s]=l.split('|');return [n,at,w,o,+p,s||'']})},
{id:'vr',n:'VR Data and manual set',p:91,scr:[['vr','VR Data'],['range','VR Range'],['man','MAN.SET/CLR']],what:'VR Data appears when none of the screen buttons is chosen. It shows what F1 to F4 do and the values of the knobs.',items:[
['VR Clear','VR Data','Hold it to clear the values of all control knobs.','',[91,114],'vr'],['F.VR Page','VR Data','Switches F.VR1 and F.VR2 between their two sets of functions.','',[91,238],'vr'],['Black VR','VR Range','Range of the PED/FLARE knobs.','STD, 1/2, 1/4, 1/8, 1/16',92,'range'],['M.PED VR','VR Range','Range of the MASTER PED knob.','STD, 1/2, 1/4, 1/8, 1/16',92,'range'],['Gain VR','VR Range','Range of the gain knobs.','1.5dB, 3dB, 6dB',92,'range'],['FUNC VR','VR Range','Range of F.VR1 and F.VR2.','STD, 1/2, 1/4, 1/8, 1/16',92,'range'],
['Manual Set','MAN.SET/CLR','Press a value at the bottom of a screen to choose it. Hold Manual Set to remember it.','',111,'man'],['Manual Clear','MAN.SET/CLR','Goes back to the remembered value.','',111,'man'],['Offset','MAN.SET/CLR','Shows how far a value is from the remembered one. The numbers turn blue.','',[112,113],'man'],['RE RNG STD','MAN.SET/CLR','This button is in the picture. The manual does not explain it.','',110,'man']]}
];
return G})();
window.OCP_TABS=()=>OCP_MENU.map((g,i)=>({n:g.n,p:[].concat(g.p),what:g.what||'',items:g.items.map(([n,at,what,opts,p,s],j)=>({n,at,what:what+(s?'':' The manual does not picture this screen.'),opts,p:[].concat(p),go:`${s||'list'}@${i}.${j}`}))}));

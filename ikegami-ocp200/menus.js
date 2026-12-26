/* Settings of the OCP-200 touch screen, from the tables in the operation manual (temporary version for V07, 2007). Page numbers count the pages of the manual from its cover, as on EasyManua.
   Each group: id, n, p, scr = pictured screens [id, name], items [name, where, what it does, options, page, pictured screen]. */
window.OCP_MANUAL='https://www.easymanua.ls/ikegami/ocp-200/manual';
window.OCP_PAGE=n=>OCP_MANUAL+'?p='+n;
window.OCP_MENU=(()=>{
const sw={FM:'Flare OFF, Matrix OFF, BLK Gamma, BLK STR/PRS',BS:'Matrix OFF, B.Shade OFF, W.Shade OFF',WK:'W.Clip OFF, Matrix OFF, Knee OFF',WA:'W.Clip OFF, Matrix OFF, Knee OFF, Auto Knee',WS:'W.Clip OFF, Matrix OFF, Knee OFF, W.Shade OFF',CD:'DTL OFF, Color DTL',CC:'Color CORR.',K1:'Zebra IND., CSTM Color 1',K2:'Zebra IND., CSTM Color 2',HB:'Head Bars',RGB:'Red, Green, Blue',RGBM:'Red, Green, Blue, Master',RGBT:'Red, Green, Blue, Total',SH:'H Saw, H para, V Saw, V para'};
/* table rows: selection | sub selection | knobs | switches | what | page | pictured screen */
const rows=t=>t.trim().split('\n').map(l=>{const [a,b,k,w,what,p,scr]=l.split('|').map(x=>x.trim()),K=sw[k]||k,W=sw[w]||w;return [b?a+': '+b:a,'',what+(K?' Knobs: '+K+'.':'')+(W?' Switches on the screen: '+W+'.':''),'',+p,scr||'']});
const cc=(n,p)=>`Custom Color ${n}|Color|Hue, SAT., Value, DTL|DTL OFF, CSTM Color ${n}|Color that is changed: hue, saturation, value and detail.|${p}
Custom Color ${n}|Object|Clip Size, H POS., V POS.|Hue Marker, AHD Start, CSTM Color ${n}|Size and place of the hue marker. AHD Start finds the hue.|${p}
Custom Color ${n}|Clip ADJ.|Phase, Fine, Width1, Width2|Key INV., K${n}|Phase and width of the chosen color.|${p}`.replace(`K${n}|Phase and`,`Zebra IND., CSTM Color ${n}|Phase and`);
return [
{id:'ope',n:'Operation (OPE)',p:31,scr:[['ope','OPERATION']],what:'The screen for daily use, opened with the OPE switch.',items:[
['C.Temp 5600K','','Turns the electronic 5600 K color filter on or off.','',31,'ope'],['Color SAT.','Knob 1','Turns the color saturation control on or off. When it is on, knob 1 sets the level.','',31,'ope'],['Soft DTL','','Turns soft detail on or off.','',31,'ope'],['Skin DTL','Knob 2','Turns skin detail on or off. When it is on, knob 2 sets the level.','',31,'ope'],['VAR','','Changes between preset shutter and variable shutter.','',31,'ope'],['Shutter','Knob 3','Turns the electronic shutter on or off. When it is on, knob 3 sets the speed.','',31,'ope'],['Auto Knee','','Turns automatic knee correction on or off.','',31,'ope'],['Black STR/PRS','Knob 4','Turns black stretch or press on or off. When it is on, knob 4 chooses the mode.','',31,'ope']]},
{id:'gray',n:'Gray Scale',p:[32,33,34],scr:[['gray','GRAY SCALE, Knee'],['man','MAN. SET / CLR']],what:'Press SETUP, then GRAY SCALE. Values run from -100% to +100%. The manual pictures the Knee page only.',items:rows(`
BLK Shade|Red|SH|BS|Black shading in red.|33
BLK Shade|Green|SH|BS|Black shading in green.|33
BLK Shade|Blue|SH|BS|Black shading in blue.|33
PED BLK Set|PED|RGBM|FM|Pedestal, the black level.|33
PED BLK Set|BLK Set|RGB|Gain Wobble|Black set adjustment.|33
Flare||RGBM|FM|Flare adjustment.|33
Gamma|Gamma|RGBM|FM|Gamma adjustment.|33
Gamma|BLK Gamma|RGBM|FM|Black gamma adjustment.|33
Gamma|Step|Gamma Step||Chooses the gamma step.|33
Gain||RGB|WA|Gain adjustment.|34
WHT Shade|Red|SH|WS|White shading in red.|34
WHT Shade|Green|SH|WS|White shading in green.|34
WHT Shade|Blue|SH|WS|White shading in blue.|34
WHT Clip||RGB|WA|White clip adjustment.|34
Knee|Point|RGBT|WA|Knee point.|34|gray
Knee|Slope|RGBT|WA|Knee slope.|34|gray
Knee|Others|Smooth Knee, Super Knee||Chooses smooth knee and super knee. The picture on page 32 names this button Super.|34|gray`)},
{id:'detail',n:'Detail',p:[35,36],what:'Press SETUP, then DETAIL. DOWN CONV. DETAIL has the same items for the down-converted picture. It works only when the camera or the BS/CCU has a down converter.',items:rows(`
DTL 1||Gain, FREQ., B/W, Balance|DTL OFF|Detail gain, boost frequency, black and white balance, and detail balance.|35
DTL 2||Thresh, Fine, Noise SUP., Z.TrackGain|DTL OFF, Zoom Track|Detail threshold, fine detail, noise suppression and zoom tracking gain.|35
Soft||WHT SUP., BLK SUP.|DTL OFF, Soft DTL|White and black suppression of soft detail.|35
Skin||Gain, R Hue, B Hue, Z. Track Gain|Zebra IND., DTL OFF, Skin DTL, Z.Track Skin|Skin detail gain, its red and blue hue, and zoom tracking gain.|35
Color|Level|Gain|CD|Gain of color detail.|36
Color|Object|Clip Size, H POS., V POS.|Hue Marker, AHD Start, DTL OFF, Color DTL|Size and place of the hue marker. AHD Start finds the hue.|36
Color|Clip ADJ.|Phase, Fine, Width1, Width2|Key INV., Zebra IND., DTL OFF, Color DTL|Phase and width of the chosen color.|36
Hi-Light||Gain, Limit|DTL OFF, Hi-Light DTL|Gain and limit of highlight detail.|36`)},
{id:'color',n:'Color',p:[37,38],what:'Press SETUP, then COLOR. DOWN CONV. COLOR works only when the camera or the BS/CCU has a down converter. Custom Color 1 and 2 and Color CORR. are in COLOR only.',items:rows(`
Matrix|Red|R-G, R-B, Matrix Select|Matrix OFF|Matrix for red.|37
Matrix|Green|G-R, G-B, Matrix Select|Matrix OFF|Matrix for green.|37
Matrix|Blue|B-R, B-G, Matrix Select|Matrix OFF|Matrix for blue.|37
Color SAT.||Color SAT.|Chroma OFF, Color SAT. ON/OFF|Color saturation.|37
${cc(1,37)}
${cc(2,38)}
Color CORR.|R / Yl|R Hue, R SAT., Yl Hue, Yl SAT.|CC|Hue and saturation of red and yellow.|38
Color CORR.|G / Cy|G Hue, G SAT., Cy Hue, Cy SAT.|CC|Hue and saturation of green and cyan.|38
Color CORR.|B / Mg|B Hue, B SAT., Mg Hue, Mg SAT.|CC|Hue and saturation of blue and magenta.|38`)},
{id:'auto',n:'Auto Setup',p:39,scr:[['auto','AUTO SETUP']],what:'Press SETUP, then AUTO SETUP. Choose an item and press Start. Start blinks when it could not finish. Press Start again to clear that, or during the setup to stop it.',items:[...['Full','Level','Quick','Black Shade','Skin Hue','Color'].map(n=>[n,'','Runs this automatic setup of the camera.','',39,'auto']),['Test Pulse','','Turns the test pulse on or off when the setup needs it.','',39,'auto'],['Diascope','','Turns the diascope on or off when the setup needs it.','',39,'auto'],['Start','','Starts the chosen setup.','',39,'auto']]},
{id:'mode',n:'Mode Switch',p:[39,40],scr:[['mode','MODE SWITCH 1/4']],what:'Press SETUP, then MODE SWITCH. On and off switches of the camera and the BS/CCU, on four pages. The manual pictures page 1 only.',items:[
...[['Flare OFF','Flare correction'],['Gamma OFF','Gamma'],['BLK Gamma','Black gamma'],['W.Clip OFF','White clip'],['Matrix OFF','Matrix'],['C.Temp 5600K','Electronic 5600 K color temperature correction'],['Knee OFF','Knee'],['Auto Knee','Automatic knee']].map(([n,w])=>[n,'Page 1',w+' on or off.','',40,'mode']),
...['Gamma','Matrix','Smooth Knee','Super Knee'].map((n,i)=>[n,'Page 1, knob '+(i+1),'Chooses the setting.'+(i==1?' The picture on page 39 writes Gamma above this knob, the table on page 40 says Matrix.':''),'',[39,40],'mode']),
...['DTL OFF','Soft DTL','Skin DTL','Slim DTL','Diagonal DTL','Z.Track DTL','Z.Track Skin','Color DTL','Hi-Light DTL'].map(n=>[n,'Page 2','Turns this detail function on or off.','',40,'']),
...['Color SAT.','Chroma OFF','Color CORR.','C.Temp 5600K','CSTM Color 1','CSTM Color 2','Matrix OFF'].map(n=>[n,'Page 3','Turns this color function on or off.','',40,'']),['Matrix','Page 3, knob','Chooses the matrix.','',40,''],
['Super V','Page 4','Turns Super V on or off. A knob chooses its setting.','',40,''],['Shutter','Page 4','Turns the electronic shutter on or off. A knob chooses the speed.','',40,''],['VAR.','Page 4','Turns the variable shutter on or off.','',40,''],['Black STR/PRS','Page 4','Turns black stretch or press on or off. A knob chooses its setting.','',40,'']]},
{id:'char',n:'Character',p:[41,85],scr:[['char','CHARACTER'],['cmenu','Menu'],['cam','Camera ID'],['sf','Scene File Name']],what:'Press SETUP, then CHARACTER. Texts that the camera or the BS/CCU shows on the picture monitor.',items:[
['Menu','CHARACTER','Hold it a couple of seconds to open the menu of the camera or the BS/CCU on the picture monitor. Knobs 1 and 4 move the blinking cursor, Enter confirms.','',86,'cmenu'],['Quit','Menu','Closes that menu.','',86,'cmenu'],['BARS TITLE','Menu of the camera','Title in the color bars: DISPLAY turns it on or off, TITLE EDIT changes the text, POSITION moves it.','',[87,88,89],'cmenu'],['Camera ID','CHARACTER','A name for the camera, up to 48 characters. Press Store to save it. PM IND/PAGE shows it on the picture monitor.','',[90,91],'cam'],['Scene File Name','CHARACTER','A name for each scene file, up to 31 characters. Press Store to save it.','',[92,93],'sf']]},
{id:'depth',n:'Control Depth',p:[73,75],scr:[['depth','CONTROL DEPTH'],['chpw','CHANGE PASSWORD']],what:'Press MAINTE, then CONTROL DEPTH. Limits what can be used on the panel. A password of four digits protects it; 0000 is set at the factory. Blocked buttons show a padlock.',items:[
['Basic','CONTROL DEPTH','The menus on the touch screen are blocked, except CONTROL DEPTH and the alarm.','',[73,75],'depth'],['Standard','CONTROL DEPTH','Also allows OPE, AUTO SETUP, ASSIGN, WFM/PM, STANDARD SET User, Manual Clear and saving scene files.','',[73,75],'depth'],['Extended','CONTROL DEPTH','Everything except CHARACTER, OTHERS, PANEL CONFIG., REF. SET and the full STANDARD SET. Factory and User of STANDARD SET do work.','',[73,75],'depth'],['Complete','CONTROL DEPTH','No restriction. This is the setting from the factory.','',[73,75],'depth'],['Change PASSWORD','CONTROL DEPTH','Enter the old password, then the new one twice.','',74,'chpw']]},
{id:'assign',n:'Assign',p:42,scr:[['assign','ASSIGN']],what:'Press MAINTE, then ASSIGN. Chooses which BS/CCU this panel controls and the number of the camera. With the Ikegami command connection (ICCP) only the camera number can be set.',items:[
['Assign to CCU No.','Knob 2','Number of the BS/CCU for this panel.','',42,'assign'],['Set CAM PGM No.','Knob 4','Program number of the camera.','',42,'assign'],['Enter','','Hold it 2 seconds to save.','',42,'assign'],['Clear','','Hold it 2 seconds to cancel the setting.','',42,'assign']]},
{id:'file',n:'Memory card and manual files',p:[55,59],scr:[['file','FILE OPERATION'],['card','MEM. CARD SAVE / LOAD'],['allman','ALL MAN. SET / CLR']],what:'Press MAINTE, then FILE OPERATION.',items:[
...[['All Files','all data files','ALL'],['Lens File','the lens file','LNS'],['Snapshot File','the snapshot file','SNP'],['Scene File','the scene files','SCN'],['Menu File','the menu file',''],['REF. File','the reference level file','REF']].map(([n,w,x])=>[n,'MEM.CARD SAVE/LOAD','Chooses '+w+'.'+(x?' Without your own extension, the file gets '+x+'.':''),'',62,'card']),
['INS, DEL','MEM.CARD SAVE/LOAD','Insert or delete a character of the file name. A file name has 8 characters plus 3 for the extension, a card name 11.','',61,'card'],['Save','MEM.CARD SAVE/LOAD','Saves to the card when you press Execute.','',62,'card'],['Load','MEM.CARD SAVE/LOAD','Loads from the card when you press Execute.','',[64,65],'card'],['File Clear','MEM.CARD SAVE/LOAD','Deletes the file when you press Execute. A deleted file cannot be brought back.','',[67,68],'card'],['M.Card Format','MEM.CARD SAVE/LOAD','Hold it a couple of seconds to format the card and give it a name.','',[59,60],'card'],['Directory Search','MEM.CARD SAVE/LOAD, knob 3','Looks through the files on the card. Page 64 calls it File Search.','',64,'card'],
['All MAN. Set','ALL MAN. SET/CLR','Hold it until the buzzer sounds. Registers all changed values.','',56,'allman'],['All MAN. Clear','ALL MAN. SET/CLR','Hold it until the buzzer sounds. Puts all values back to the registered ones.','',56,'allman']]},
{id:'others',n:'Others',p:43,what:'Press MAINTE, then OTHERS.',items:rows(`
Lens|Auto Iris|Peak Ratio, Level|Iris SetMode|Peak ratio and level of the automatic iris.|43
Lens|Zoom Focus|Zoom, Focus|Zoom Remote, Focus Remote|Remote zoom and focus.|43
System|GL Phase|SC Coarse, SC Fine, D.CONV. H Phase, H Phase||Subcarrier phase and horizontal phase, also of the down converter.|43
System|ENC|Gain, Chroma||Encoder gain and chroma.|43
System|Aspect Ratio|Mode Select||Picture shape of the SD output.|43
Triax|TA Level|Y, Cb, Cr|HB|TA level.|43
Triax|BS Level|RGB|HB|BS level.|43
Triax|BS BLK Set|RGB|HB|Black set of the BS.|43`)},
{id:'ref',n:'Reference Set',p:44,scr:[['ref','REF. SET']],what:'Press MAINTE, then REF. SET. Saves the target values that the automatic setup works towards. Choose an item and hold Start.',items:[...['ABB REF.','AWB REF.','Level REF.'].map(n=>[n,'','Saves this reference.','',44,'ref']),['Color REF.','','Named in the text, not on the pictured screen.','',44,''],['Diascope','','Turns the diascope on or off when it is needed.','',44,'ref'],['Start','','Hold it to start. It blinks when it could not finish. Press it to clear that.','',44,'ref']]},
{id:'cfg',n:'Panel Config.',p:[95,99],scr:[['cfg','MENU 1/2'],['cfgi','IRIS CONTROL'],['cfg2','MENU 2/2']],what:'Press MAINTE, then PANEL CONFIG. Settings of the panel itself. Nothing is saved until you press Set all. Only the clock is saved at once with Edit. The first option is the one from the factory.',items:[
...[['ICCP','IRIS CONTROL','Iris control when the panel uses the Ikegami command connection.','ABS (absolute), REL (relative)',99,'cfgi'],['Network','IRIS CONTROL','Iris control when the panel uses the network.','REL, ABS',99,'cfgi'],['RANGE/SENSE','IRIS CONTROL','Allows or blocks the RANGE and SENS knobs. Not on the picture of this page.','ENABLE, DISABLE',99],
['Tally Guard','CONTROL','Blocks switches while the camera is on air. LIMITED blocks CAM PWR, VF PWR, PANEL ENABLE, CAP, BARS, CAL, AWB, ABB and STANDARD. ALL also blocks the SELECT switches, scene files, FULL, RELATIVE and most screens.','OFF, LIMITED, ALL',[99,102]],['AWB/ABB Start','CONTROL','GUARD asks you to press AWB or ABB a while.','STD, GUARD',99],['SF Name Entry','CONTROL','Opens the name page when you save a scene file.','ON, OFF',99],['WFM REM','CONTROL','Remote control of the waveform monitor.','STD, PRT4 (4 presets), PRT6 (6 presets)',99],
['Gain Range','PAINT KNOB','Range of the GAIN knobs.','3dB, 6dB',99],['Ped Range','PAINT KNOB','Range of the pedestal knobs.','STD, FINE',99],['Black Knob','PAINT KNOB','What the PED/FLARE knobs do.','SELECT (choose on the panel), PED, FLARE',99],['Center Flare','PAINT KNOB','What the green flare knob does.','AUTO (follows the camera), G CH, MASTER',99],
['Click Volume','BUZZER','Sound of the buttons.','STD, ATT (softer), OFF',100],['Call Volume','BUZZER','Sound of a call.','STD, ATT, OFF',100],['Error Volume','BUZZER','Sound of an error.','STD, ATT, OFF',100],
['Year, Month, Date, Hour, Minute','DATE/TIME','Clock of the panel.','',100],
['Control data','DISPLAY','How control values are shown.','ABS, OFFSET',100],['M PED Value','DISPLAY','What the MASTER PED display shows.','% data (video level), CONTROL (control data)',100],['Call Latch','DISPLAY','Keeps the call light blinking 20 seconds after a call.','ON, OFF',100],['Program No.','DISPLAY','Shows the camera number.','ON, T-OFF (off during tally), OFF',100],
['PAU','SYSTEM','PAU control.','OFF, ON',101],['EXTERNAL-2','SYSTEM','What the EXT-2 connector carries.','TALLY (in and out), WFM (output)',101],['DEFAULT RESET','MENU 2/2','Puts the settings of this menu back, except the clock and SYSTEM, and restarts the panel. The screen spells it DEFALUT RESET.','',[98,99],'cfg2']].map(x=>[...x,'',''].slice(0,6))]},
{id:'std',n:'Standard Set',p:[79,80],scr:[['std','STANDARD SET']],what:'Opened with the STANDARD switch.',items:[['Basic','Clear to Standard','Puts the settings for video and color levels back to standard.','',79,'std'],['Complete','Clear to Standard','Also puts back the phase and other system settings.','',79,'std'],['User','Recall Preset File','Loads the user data that is stored in the camera or the BS/CCU.','',[79,81],'std'],['Factory','Recall Preset File','Loads the factory data.','',[79,81],'std'],['HEAD, BS/CCU','Recall Preset File','Chooses the camera or the BS/CCU. Gray when it has no preset file.','',81,'std']]},
{id:'wfm',n:'WFM/PM',p:45,scr:[['wfm','WFM/PM']],what:'Opened with the WFM/PM switch while OPE or SETUP is on. It lies over the open screen and needs a BS/CCU.',items:[['R, G, B, Y, ENC','','Chooses the signal for the waveform and picture monitor outputs.','',45,'wfm'],['SEQ','','Sends R, G and B to the waveform monitor as three waves. This needs the WFM REMOTE cable. The picture monitor output does not change.','',45,'wfm'],['Super/Mix','','On: the chosen signals go out together. Off: only the last one.','',45,'wfm']]}
]})();
window.OCP_TABS=()=>OCP_MENU.map((g,i)=>({n:g.n,p:[].concat(g.p),what:g.what||'',items:g.items.map(([n,at,what,opts,p,s],j)=>({n,at,what:what+(s?'':' The manual does not picture this screen.'),opts,p:[].concat(p),go:`${s||'list'}@${i}.${j}`}))}));

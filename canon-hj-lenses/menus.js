/* Settings of the lens display in our own words. p: PDF pages of the lens manual BT1-B037-A, 100 + page of the "Information display" manual BT1-D021, 300 + page of the ManualsLib copy of the display manual of the HJ40e. */
{const d=(...a)=>a.map(n=>n+100),FA='VTR, RET, Fr1P, Fr1F, Fr2P, Fr2F, Sped, Shtl';
const JOB=' VTR and RET do what their names say. Fr1P and Fr2P go to framing preset 1 or 2 at the preset speed, Fr1F and Fr2F at the highest speed. Sped is the speed preset, Shtl the shuttle shot.',F0='Only in Full mode. ';
window.HJ_MENUS=(is,comp)=>{const FN=FA+(is?', IS (stabilizer on and off)':''),FO=FN+', NON (nothing)',sw=[46];
return [
{n:'Top screen',p:d(12,13,22,70),what:'DISPLAY switches the screen on at the Top screen. Move with the arrows, press the key in to change an item, choose with left and right, and press in again to confirm. Basic mode has the items that are used most, Full mode has all of them.',items:[
 {n:'MENU',p:d(22,70),what:'Opens the settings screens, starting with User. Left and right go to the next screen as long as the cursor is on the title. Up from the title leads back to the Top screen.',go:'top|menu',k:'settings'},
 {n:'IG: Auto iris gain',p:d(23,151),what:'How strongly the automatic iris reacts. The trimmer on the front of the drive unit does the same, and the last change counts. The value holds for all users.',opts:'01 (least) to 99 (most)',def:'50 in the pictures. The real start value is set in the factory.',go:'basic/top|ig',k:'gain auto iris hunting',warn:'Too much gain can make the iris ring hunt. Watch the ring while you set it. A reset does not bring the factory value back, so write it down first.'},
 {n:'[person] User',p:d(72),what:F0+'Chooses whose settings are in use. Changes made as user 0 are lost when you change user or switch the lens off. Users 1 to 9 keep theirs.',opts:'0 to 9',def:'1',go:'full/top|user',k:'profile operator preset',warn:'Shows Lock when the settings are locked.'},
 {n:'[Basic]',p:d(73,152),what:'Goes back to Basic mode. This item is there in Full and Analog mode.',go:'full/top|basic',k:'mode'},
 {n:'[Trk] Zoom tracking',p:d(25,74),what:'Switches the zoom track on or off. It keeps the zoom between two ends that you store.',opts:'ON, OFF',def:'OFF',go:'top|trk',k:'limit zoom range',warn:'In Basic mode it goes back to OFF when the lens is switched off.'},
 ...(is?[{n:'IS, horizontal arrow',p:[19,32,352],what:'The stabilizer in the horizontal direction. STD lets you pan well, HIGH corrects slow as well as fast shaking, OFF does nothing in this direction.',opts:'STD, HIGH, OFF',def:'STD',go:'top|ish',k:'image stabilizer pan shake',warn:'If you pan a lot, switch this direction off: a pan can be taken for shaking.'},{n:'IS, vertical arrow',p:[19,32,353],what:'The same for the vertical direction.',opts:'STD, HIGH, OFF',def:'STD',go:'top|isv',k:'image stabilizer tilt shake'}]:[]),
 {n:'(A) AUX switch',p:[...sw,...d(75)],what:'Gives the AUX switch on the drive unit its job.'+JOB,opts:FO,def:'Fr1P',go:'top|aux',k:'assign button'},
 {n:'[I-Gain] Iris gain',p:d(76,77),what:F0+'Opens the screen with the automatic and the remote iris gain.',go:'full/top|gain',k:'gain'},
 {n:'(A1) AUX1 switch',p:[...sw,...d(78)],what:'Gives switch AUX1 on a connected zoom demand its job.',opts:FO,def:'Shtl',go:'top|aux1',k:'assign zoom demand'},
 {n:'(V) VTR switch',p:[...sw,...d(79)],what:F0+'Gives the VTR switch on the drive unit its job.',opts:FN,def:'VTR',go:'full/top|vtr',k:'assign button record'},
 {n:'(A2) AUX2 switch',p:[...sw,...d(80)],what:'Gives switch AUX2 on a connected zoom demand its job.',opts:FO,def:'Fr1P',go:'top|aux2',k:'assign zoom demand'},
 {n:'(R) RET switch',p:[...sw,...d(81)],what:F0+'Gives the RET switch on the drive unit its job.',opts:FN,def:'RET',go:'full/top|ret',k:'assign button return video'},
 {n:'[I-Tq] Iris torque',p:d(82),what:'How heavy the iris ring feels when you turn it by hand.',opts:'H (heavy), L (light)',def:'H',go:'top|tq',k:'iris ring stiff'},
 {n:'[Z.M.] Zoom curve',p:d(83,84),what:'Opens the CurveMode screen of the zoom settings.',go:'top|zm',k:'zoom response'},
 {n:'(AM) Iris A/M switch',p:d(85),what:F0+'Decides what the A and M positions of the iris switch do.',opts:'Norm (A auto, M by hand), Reve (the other way round), Auto (always auto), Manu (always by hand)',def:'Norm',go:'full/top|am',k:'iris manual auto'},
 {n:'Seesaw switch',p:d(86),what:F0+'Lets the rocker work the zoom or the iris. With Iris, T opens the iris and W closes it, and the zoom speed settings hold for the iris.',opts:'Zoom, Iris',def:'Zoom',go:'full/top|saw',k:'rocker assign iris',warn:'With Iris the rocker no longer zooms, and the iris must be set to manual.'}]},
{n:'User',p:d(89,103),what:'Choose the mode, and store, name, copy, reset or lock the settings.',items:[
 {n:'Mode',p:d(69,90),what:'Basic has the main settings. Full has all settings and ten users. Analog is for work with analog control only: AUX and MEMO do nothing, and there is no shuttle shot, framing preset, speed preset or zoom track. The mode stays after switching off.',opts:'Basic, Analog, Full',def:'Basic',go:'user|Mode:',k:'full mode analog'},
 {n:'No.',p:d(91),what:F0+'Chooses whose settings are in use, as on the Top screen.',opts:'0 to 9',def:'1',go:'full/user|No. :',k:'user profile operator'},
 {n:'Name',p:d(92),what:F0+'Gives the user a name of up to 8 characters. Press in, choose characters with up and down, move with left and right, and press in when it is ready.',opts:'letters, figures, hyphen, space',def:'--------',go:'full/user|Name:',k:'label'},
 {n:'ResetAll: User',p:d(93),what:'Puts the settings of the user in use back to the start values.',opts:'y, n',def:'n',go:'reset|User:',k:'factory default reset',warn:'The iris gain, the encoder output and the camera follow voltage are not reset.'},
 {n:'ResetAll: AllUser',p:d(94),what:F0+'Puts the settings of all users back to the start values.',opts:'y, n',def:'n',go:'full/reset|AllUser:',k:'factory default reset'},
 {n:'Copy: To No.',p:d(95,96),what:F0+'Copies the settings of the user in use to another user. Choose the number, go down to Copy, choose y and press in.',opts:'1 to 9',def:'1',go:'full/copy|To No. :',k:'copy user'},
 {n:'ToOtherLens: UserCopy',p:d(97,98),what:F0+'Copies the settings of one user to another lens of the same kind, through a special cable.',opts:'y, n, then user 1 to 9',go:'full/toother2|UserCopy:',k:'copy lens',warn:'Copying starts at once and cannot be undone. Do not touch the controls while it copies.'},
 {n:'ToOtherLens: AllCopy',p:d(99,101),what:F0+'Copies the settings of all users to another lens. If it fails, the display shows “Lens Connect Error!!” or “Copy Error!!”: check the cable and that both lenses are on.',opts:'y, n',go:'full/toother2|AllCopy:',k:'copy lens error'},
 {n:'Access',p:d(36,37,102,105),what:'Locks the settings with a password of up to 8 characters. It may also be empty. The stored presets and the auto iris gain can still be changed, in Full mode also the zoom tracking, the encoder output and the camera follow voltage.',opts:'Unlock, Lock',def:'Unlock',go:'user|Access:',k:'lock password protect',warn:'There is no master password. If you lose yours, only Canon or your dealer can help.'}]},
{n:'Switch',p:d(39,106),what:'The jobs of the switches. All of them are on the Top screen too. Basic mode shows the first three.',items:[
 {n:'AUX',p:d(107),what:'Job of the AUX switch on the drive unit.',opts:FO,def:'Fr1P',go:'switch|AUX:'},
 {n:'AUX1',p:d(108),what:'Job of switch AUX1 on a zoom demand.',opts:FO,def:'Shtl',go:'switch|AUX1:'},
 {n:'AUX2',p:d(109),what:'Job of switch AUX2 on a zoom demand.',opts:FO,def:'Fr1P',go:'switch|AUX2:'},
 {n:'VTR',p:d(110),what:F0+'Job of the VTR switch.',opts:FN,def:'VTR',go:'full/switch|VTR:'},
 {n:'RET',p:d(111),what:F0+'Job of the RET switch.',opts:FN,def:'RET',go:'full/switch|RET:'},
 {n:'A/M',p:d(112),what:F0+'What the iris A/M switch does.',opts:'Norm, Reve, Auto, Manu',def:'Norm',go:'full/switch|A/M:'},
 {n:'SSaw',p:d(113),what:F0+'What the rocker does.',opts:'Zoom, Iris',def:'Zoom',go:'full/switch|SSaw:'}]},
...(is?[{n:'IS (stabilizer)',p:[29,32,351],what:'The settings of the stabilizer. They come from the display manual of the HJ40e. We could read its text but not its pictures, so the look of these screens follows the other ones and is not checked.',items:[
 {n:'Mode, horizontal',p:[32,352],what:'The same as IS with the horizontal arrow on the Top screen.',opts:'STD, HIGH, OFF',def:'STD',go:'ismode|lr',k:'stabilizer pan'},
 {n:'Mode, vertical',p:[32,353],what:'The same as IS with the vertical arrow on the Top screen.',opts:'STD, HIGH, OFF',def:'STD',go:'ismode|ud',k:'stabilizer tilt'},
 {n:'OffState',p:[354],what:'What the stabilizer does while it is switched off with the IS switch.',opts:'OFF (nothing), STD (corrects in the way that pans well)',def:'OFF',go:'is|OffState:',k:'stabilizer standby'},
 {n:'SwSetting: M/A',p:[31,355],what:'How the IS switch works. Alt: each press switches on or off. Mom: only on while you hold it.',opts:'Alt, Mom',def:'Alt',go:'issw|M/A:',k:'stabilizer momentary hold toggle'},
 {n:'SwSetting: N/R',p:[356],what:'For Mom only. Normal: on while you hold the switch. Reverse: off while you hold it.',opts:'Normal, Reverse',def:'Normal',go:'issw|N/R:',k:'stabilizer polarity'}]}]:[]),
{n:'Preset',p:d(43,114),what:'What the framing presets bring back, and how the zoom moves then.',items:[
 {n:'Frame1',p:[42,...d(115)],what:'What framing preset 1 brings back.',opts:'Zoom, Focus, Z+F (both)',def:'Zoom',go:'preset|Frame1:',k:'framing preset recall'},
 {n:'Frame2',p:[42,...d(116)],what:'What framing preset 2 brings back.',opts:'Zoom, Focus, Z+F (both)',def:'Zoom',go:'preset|Frame2:',k:'framing preset recall'},
 {n:'ZSpeed',p:[42,...d(117)],what:'The zoom speed towards a framing preset. It holds for Fr1P and Fr2P. The MEMO button can store it too, and the last change counts.',opts:'1 (slowest) to 800 (fastest)',def:'800',go:'preset|ZSpeed:',k:'preset speed'},
 {n:'ZMovement: Start',p:d(118),what:F0+'How the zoom sets off towards a preset.',opts:'00 (gently) to 99 (at once)',def:'99',go:'full/zmove|Start:',k:'soft start ramp ease'},
 {n:'ZMovement: Stop',p:d(119),what:F0+'How the zoom comes to a stop at a preset.',opts:'00 (gently) to 99 (at once)',def:'91',go:'full/zmove|Stop:',k:'soft stop ramp ease'}]},
{n:'Iris',p:d(48,120),what:'Gain and feel of the iris, and what it does with the 2x extender.',items:[
 {n:'[I-Gain]: Auto',p:d(121),what:'The auto iris gain, for all users.',opts:'01 to 99',def:'50 in the pictures. The real start value is set in the factory.',go:'igain|Auto:',k:'gain hunting'},
 {n:'[I-Gain]: Remote',p:d(122),what:'The gain while the iris is controlled from a distance, for all users.',opts:'01 to 99',def:'90',go:'igain|Remote:',k:'gain ccu rcp shading'},
 {n:'Torque',p:d(123),what:'How heavy the iris ring turns by hand.',opts:'High, Low',def:'High',go:'iris|Torque:',k:'stiff'},
 {n:'Comp',p:is?[...d(124),379]:d(124),what:'The 2x extender costs light. With ON the lens opens the iris to make up for it.',opts:'ON, OFF',def:is?'OFF in the display manual of the HJ40e':'ON',go:'iris|Comp:',k:'extender compensation',warn:'With the 2x extender in, the iris may not close completely. Close can solve that.'},
 {n:'Close',p:d(125),what:'Closes the iris completely in that case. The line is only there while Comp is ON.',opts:'ON, OFF',def:'OFF',go:'iris|Close:',k:'iris close detection',warn:'With some cameras it gets in the way of the iris control. Then leave it OFF.'}]},
{n:'Zoom',p:d(53,126),what:'How the zoom motor reacts. Basic mode has CurveMode and VR-Dem only.',items:[
 {n:'Tracking',p:d(127),what:F0+'The zoom track, as Trk on the Top screen.',opts:'ON, OFF',def:'OFF',go:'full/zoom|Tracking:',k:'limit zoom range'},
 {n:'Movement: Start',p:d(128),what:F0+'How the zoom sets off when you press the rocker.',opts:'00 (gently) to 99 (at once)',def:'99',go:'full/move|Start:',k:'soft start ramp ease'},
 {n:'Movement: Stop',p:d(129),what:F0+'How the zoom stops when you let go.',opts:'00 (gently) to 99 (at once)',def:'91',go:'full/move|Stop:',k:'soft stop ramp ease'},
 {n:'Movement: End',p:d(130),what:F0+'How the zoom stops at the end of its range.',opts:'00 (gently) to 99 (at once)',def:'99',go:'full/move|End:',k:'soft stop end'},
 {n:'CurveMode: Seesaw',p:d(131),what:'How the zoom speed grows as you press the rocker further. Both numbers reach the same highest speed.',opts:'1 to 9',def:'5',go:'curve|Seesaw:',k:'zoom response rocker'},
 {n:'CurveMode: Demand',p:d(132),what:'The same for the thumb ring of an analog zoom demand.',opts:'1 to 9',def:'5',go:'curve|Demand:',k:'zoom response demand'},
 {n:'SpeedAdj: Max',p:d(133),what:F0+'The highest speed that the zoom speed dial can give.',opts:'from the value of Min to 99',def:'99',go:'full/sadj|Max:',k:'zoom speed limit'},
 {n:'SpeedAdj: Min',p:d(134),what:F0+'The lowest speed that the zoom speed dial can give.',opts:'01 to the value of Max',def:'01',go:'full/sadj|Min:',k:'slow zoom'},
 {n:'Control',p:d(135),what:F0+'Whether a zoom demand controls the speed or the position of the zoom.',opts:'Sped, Posi',def:'Sped',go:'full/zoom|Control:',k:'position servo demand',warn:'With Posi the rocker does nothing and only one demand can be connected. Normally choose Sped.'},
 {n:'VR-Dem',p:d(136),what:'Whether the highest zoom speed can be set on the zoom demand.',opts:'ON, OFF',def:'ON',go:'zoom|VR-Dem:',k:'demand speed knob'}]},
{n:'Focus and Info',p:d(137,139),what:'The focus demand and the connection with the camera.',items:[
 {n:'Focus, CurveMode: ADemand',p:d(138),what:'How the focus follows the knob of an analog focus demand. It works when the curve switch on the demand is towards FAR.',opts:'1 (much curve) to 9 (little curve)',def:'5',go:'fcurve|ADemand:',k:'focus demand response'},
 {n:'Info: 3D',p:d(139),what:'For 3D work with two lenses. The explanation is in the manual of the 3D cable BC-100.',opts:'ON, OFF',def:'OFF',go:'info|3D:',k:'stereo'},
 {n:'Info: Encoder',p:d(140),what:'Switches on the position output on the virtual connector.',opts:'ON, OFF',def:'OFF',go:'info|Encoder:',k:'virtual studio output'},
 {n:'Info: CamSeri',p:d(141),what:'With ON the lens finds out by itself if the camera uses digital (serial) or analog control. OFF keeps it at analog control.',opts:'ON, OFF',def:'ON',go:'info|CamSeri:',k:'camera connection serial'}]},
{n:'Fol. (positions)',p:d(142,143),what:'Shows where the iris, zoom and focus rings stand, as numbers from 0000 to 1000. Nothing can be set. While it is shown, the display does not switch off by itself.',items:[
 {n:'Iris, Zoom, Focus',p:d(143),what:'The three positions. The practice screen shows the figures of the picture in the manual.',opts:'0000 to 1000',go:'fol|',k:'follow position'}]}]}}

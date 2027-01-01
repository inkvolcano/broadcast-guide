/* Settings of the HJ15ex8.5B KRSE-V S display in our own words. p: PDF pages of the lens manual (E page + 34); 200 + page of the "Information display" manual BT1-D021 of the newer lenses with the same drive unit. */
{const FA='VTR, RET, Fr1P, Fr1F, Fr2P, Fr2F, Sped, Shtl, PAN',FO=FA+', NON (nothing)';
window.HJ15_MENUS=()=>[
{n:'Top screen',p:[42,50,60],what:'DISPLAY switches the screen on at the Top screen. Move with the arrows, press the key in to change an item, choose with left and right, and press in again to confirm.',items:[
 {n:'MENU',p:[49],what:'Opens the settings screens. The lens manual shows one of them, Zoom.',go:'top|menu',k:'settings'},
 {n:'IG: Auto iris gain',p:[46,223],what:'How strongly the automatic iris reacts, the same as the trimmer on the nose of the drive unit.',opts:'01 (least) to 99 (most), from the display manual of the newer lenses',def:'50 in the pictures. The trimmer is set to the middle in the factory.',go:'top|ig',k:'gain auto iris hunting',warn:'Too much gain can make the iris ring hunt.'},
 {n:'(A) AUX button',p:[60],what:'Gives the AUX button on the drive unit its job.',opts:FO,def:'Fr1P',go:'top|aux',k:'assign button pan stabilizer'},
 {n:'[Trk] Zoom track',p:[50],what:'Switches the zoom track on or off. It keeps the motor zoom between two ends that you store.',opts:'ON, OFF',def:'OFF in the picture',go:'top|trk',k:'limit zoom range'},
 {n:'(A1) AUX1 switch',p:[60],what:'Gives switch AUX1 on a connected zoom demand its job.',opts:FO,def:'Shtl',go:'top|aux1',k:'assign zoom demand'},
 {n:'(A2) AUX2 switch',p:[60],what:'Gives switch AUX2 on a connected zoom demand its job.',opts:FO,def:'Fr1P',go:'top|aux2',k:'assign zoom demand'},
 {n:'[I-Tq] Iris torque',p:[60,282],what:'How heavy the iris ring feels when you turn it by hand. The lens manual only shows the item; the explanation is from the display manual of the newer lenses.',opts:'H (heavy), L (light)',def:'H in the picture',go:'top|tq',k:'iris ring stiff'},
 {n:'[Z.M.]',p:[60,283],what:'On the newer lenses with this drive unit it opens the zoom curve. The manual of the HJ15 shows the item but not the screen behind it.',go:'top|zm',k:'zoom response curve'},
 {n:'VTR and RET buttons (V, R)',p:[60],what:'The VTR and RET buttons can get another job too. The Top screen in this manual does not show these two items, so they are not on the practice display.',opts:FA,def:'VTR and RET',k:'assign button record return'}]},
{n:'Zoom',p:[49],what:'The settings screen that the lens manual shows.',items:[
 {n:'Tracking',p:[49,50],what:'The zoom track, the same as [Trk] on the Top screen.',opts:'ON, OFF',def:'OFF in the picture',go:'zoom|Tracking:',k:'limit zoom range'},
 {n:'F-Hold',p:[49],what:'Keeps the zoom out of the range where the picture gets darker. Past about 68 mm the largest aperture falls, down to f/4.7 at 128 mm.',opts:'ON, OFF',def:'OFF',go:'zoom|F-Hold:',k:'dark tele ramping f drop constant aperture',warn:'It cannot be ON with automatic iris. It goes OFF when the lens is switched off, and it affects the shuttle shot.'},
 {n:'Movement',p:[49],what:'The manual shows the name, not the settings behind it.',go:'zoom|Movement',k:'soft start stop'}]},
{n:'Stabilizer',p:[57,58],what:'The lens manual describes these settings but does not show their screens.',items:[
 {n:'IS mode',p:[57],what:'Works together with the IS MODE switch on the lens. STD keeps the picture calmer at the end of a pan, HIGH stabilizes more.',opts:'STD, HIGH',k:'image stabilizer pan shake'},
 {n:'PAN button',p:[58],what:'What the PAN button on the lens does.',opts:'stabilizer off while you hold it, or on and off with each press',k:'image stabilizer momentary alternate'}]},
{n:'Jobs of the buttons',p:[60],what:'What the short names mean.',items:[
 {n:'VTR, RET',p:[60],what:'VTR starts and stops the recorder. RET shows the main programme picture in the viewfinder while you hold it.'},
 {n:'Fr1P, Fr2P',p:[54,55,60],what:'Go to framing preset 1 or 2 at the preset speed.',k:'frame preset'},
 {n:'Fr1F, Fr2F',p:[54,55,60],what:'Go to framing preset 1 or 2 at the highest speed.',k:'frame preset fast'},
 {n:'Sped',p:[53,60],what:'The speed preset: zooms at the stored speed in the stored direction.',k:'speed preset'},
 {n:'Shtl',p:[52,60],what:'The shuttle shot: jumps to the stored zoom position while you hold the button, and back when you let go.',k:'shuttle shot'},
 {n:'PAN',p:[60],what:'Switches the stabilizer off and on, like the PAN button on the lens.',k:'stabilizer'},
 {n:'NON',p:[60],what:'The button does nothing. Not possible for VTR and RET.'}]}]}

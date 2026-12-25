/* AK-HRP1000: the parts and jobs of the AK-HRP1010 (../panasonic-hrp1010/controls.js) with what this panel does differently.
   Both manuals were compared page by page. Pages 13 to 52 have the same number in both; the pages of the menus are set here (VQT5M21A). */
(()=>{const C=HRP1010_CONTROLS,T=HRP1010_TASKS,by=i=>C.find(c=>c.id==i),up=(i,o)=>{const c=by(i);for(const k in o)o[k]===null?delete c[k]:c[k]=o[k]},t=(n,o)=>{const x=T.find(q=>q.n==n);if(!x)throw n;Object.assign(x,o)};
up('bars',{use:'The type of bars is set with BARS HD and BARS SD in SYSTEM CCU. From TEST, a press takes you back to the camera picture.',p:[19,106],go:'SYSTEM CCU|1|1|0'});
up('ref',{use:'REF. RECALL in SYSTEM CAM decides which file the button calls up.',p:[19,104],go:'SYSTEM CAM|2|1|1'});
up('head',{warn:'When the camera has its own DC supply, the button is green and the camera cannot be switched from here.'});
up('skin',{use:'SKIN DTL SW in ROP SETTING chooses whether the button works on UHD, HD or SD.',p:[20,112]});up('drs',{p:[20,67]});
up('bgam',{use:'B.GAMMA SW in ROP SETTING chooses whether the button works on HDR or SDR.',p:[20,111]});
up('assign',{use:by('assign').use.replace('ROP VOL/BUTTON','ROP SETTING'),p:[21,111],go:'ROP SETTING|1|1|0'});
up('n15',{p:[22,110,111],go:'ROP SETTING|0|0|0'});
up('lcd',{n:'Display',what:'Colour display. It shows the status screen, or the menu after you press MENU.',use:'On the status screen, the right MENU dial goes to the optical level, the camera, the scene and the assign information. The bottom line shows the iris as a scale. It is not a touch screen: you work it with the dials below.',k:'display lcd status menu screen'});
up('dials',{what:'Four dials. The first three each work the setting above them: turn to change, press to confirm. The right one moves the cursor and opens a menu when you press it.',use:'With the menu closed, the right dial changes the information on the status screen.',p:[23,49,54,55]});
up('exit',{what:'Goes back one level in the menu.',use:null,p:[23,55]});up('menu',{what:'Opens and closes the menu on the display.',go:'menu'});
up('spage',{what:'Changes the five buttons beside it between scene files 1 to 5 and 6 to 8, EXT1 and EXT2.',pos:[['On','Scene files 6 to 8, EXT1 and EXT2'],['Off','Scene files 1 to 5']]});
up('scene',{label:'1/6, 2/7, 3/8, 4/EXT1, 5/EXT2',use:'Press the lit button again to leave the scene. The settings from before you opened it then come back. EXT1 and EXT2 hold a scene file that you loaded from a memory card with PUT FILE.',p:[24,37,122]});
up('ndi',{use:'Set the standard position with STD POSITION ND.',p:[25,112],go:'ROP SETTING|3|1|0'});up('cci',{use:'Set the standard position with STD POSITION CC.',p:[25,112],go:'ROP SETTING|3|1|1'});up('mgi',{use:'Set the standard value with STD POSITION M.GAIN.',p:[26,112],go:'ROP SETTING|3|0|0'});
up('ccb',{use:'ECC BTN CTRL decides whether they then change the value (VAR) or call up the stored values A to E (MEM). They work while the HEAD button below is off.'});
up('ecc',{p:[25,41]});
up('gain',{use:'Read the values under GAIN on the status screen. PAINT VOL CO makes the dials work finer. PAINT LOCK blocks them.',p:[28,38,113]});
up('blk',{use:by('blk').use.replace(' PAINT LOCK blocks it.',' PAINT VOL CO makes the dials work finer. PAINT LOCK blocks them.'),p:[28,38,113]});
up('dtl',{p:[29,112]});up('sel',{use:'Hold it for about 1 second, turn to the lamp you want, and press. The dial then sets that function. The value shows at the lower right of the status screen.'});up('user',{p:[29,47,112],go:'ROP SETTING|1|1|1'});
up('sense',{use:'Right widens the range, left narrows it. With IRIS LEV MODE on ABS the range goes from about half a stop to 2 stops up or down.'});
up('coarse',{use:'Right is towards open, left towards closed. It works with IRIS LEV MODE on ABS.'});
up('ilock',{pos:[['Red','Locked'],['Flashing red','The lever does not stand where the iris is, for instance after you changed camera'],['Off','You can work the iris']]});
up('mlock',{pos:[['Red','Locked'],['Flashing','The dial does not stand where the camera is'],['Off','You can work the pedestal']]});
up('pact',{use:'When locked, the display and the ND, CC, M.GAIN and SHUTTER up and down buttons go dark.'});
up('prev',{p:[34,139]});up('iris',{p:[30,45,46,34]});
up('slot',{label:'SD, SDHC',spec:[['Cards','SD 8 MB to 2 GB, SDHC 4 to 32 GB']],warn:'SDXC cards do not work.',use:'Format the card in the panel first, with SD CARD FORMAT in ROP SETTING.',p:[34,10,113],go:'ROP SETTING|3|2|2'});
up('ccu',{spec:[['Connector','10-pin round, male (Hirose HR10A-10R-10P)'],['Longest cable','50 m to a CCU, 20 m to a camera'],['Power','12 V DC (10 to 16 V), 0.51 A'],['Pins 1, 2','Data from the camera, + and −'],['Pins 3, 4','Data to the camera, + and −'],['Pins 5 to 8','Camera number, A to D'],['Pin 9','12 V'],['Pin 10','Ground']],p:[35,17,139,141]});
up('lan',{spec:[['Connector','RJ-45, 100BASE-TX'],['PoE','IEEE 802.3af, 42 to 57 V, 0.15 A']],p:[35,18,139,141]});
up('preview',{what:'Gives a contact closure while you press the iris lever or PREVIEW, and takes two tally contacts.',spec:[['Connector','4-pin round (Hirose HR10A-7R-4P)'],['Pins 1, 2','Preview contact, output'],['Pins 3, 4','Tally, input (EXTRA1 and EXTRA2)']],p:[35,34,139],k:'4 pin gpi contact tally hirose'});
up('bracket',{p:[15,140]});
t('Give the iris lever a finer range',{go:'ROP SETTING|1|1|2'});
t('Run the automatic set-up',{steps:T.find(q=>q.n=='Run the automatic set-up').steps.map(s=>s.replace('SYSTEM CAM INFO','SYSTEM CAM')),go:'SYSTEM CAM|2|0|1'});
t('Save the look as a scene file',{});t('Go back to the reference settings',{steps:['Choose the file under REF. RECALL in SYSTEM CAM.','Hold REF. RECALL until the lamp lights.','The lamp goes out when the camera is back.'],p:[19,104],go:'SYSTEM CAM|2|1|1'});
t('Set the shutter speed',{});t('See or change what buttons 1 to 5 do',{steps:['Press ASSIGN STATUS to see the present functions.','To change them, press MENU, turn the right MENU dial to 34 ROP SETTING and press it.','Choose the functions for CONTROL(MENU) 1 to 5 and MODE(ON/OFF) 1 to 5 on pages 1 and 2.'],p:[52,110,111],go:'ROP SETTING|0|0|0'});
t('Show colour bars',{go:'SYSTEM CCU|1|1|0'});
t('Connect the panel to a CCU with the ROP cable',{steps:['Run the ROP cable from CCU on the panel to ROP on the CCU.','Switch the CCU on.','CAM1 under 35 CONNECT SETTING must be Serial. That is how the panel comes from the factory.'],p:[16,17,115]});
t('Connect the panel to CCUs over the network',{steps:['Connect the panel and the CCUs to a network switch. With a PoE switch the panel needs no other power.','Give the panel its address under 36 ROP IP SETTING and press the dial at UPLOAD. Restart the panel.','Enter the address of the CCU under 37 CAMERA IP SETTING and press the dial at UPLOAD.','Set that camera number to LAN under 35 CONNECT SETTING.','Or do all this on a computer with the two programs that came with the panel.'],p:[16,18,116,118],go:'ROP IP SETTING|0|0|0'});
T.splice(T.findIndex(q=>q.n=='Save the settings to a memory card'),3,
 {n:'Save picture files to a memory card',say:'backup scene files user files lens files sd card',steps:['Put the card in the slot.','Open 38 SD CARD STORE and leave MODE on STORE.','Choose what to save with FILE SELECT, and the number with FILE NUMBER.','Set EXECUTE to YES?. Leave the power and the card alone until it is ready.'],c:['slot','menu','dials'],p:120,go:'SD CARD STORE|0|0|0'},
 {n:'Load picture files from a memory card',say:'restore scene file user file lens file sd card ext1',steps:['Open 39 SD CARD LOAD and choose the kind of file with FILE SELECT.','Press the dial at GET FILE, choose the file and press again.','Choose where it goes with PUT FILE. EXT1 and EXT2 keep a scene in the panel until you press that button.','Set EXECUTE to YES?.'],c:['slot','menu','dials','scene'],p:[121,122],go:'SD CARD LOAD|0|0|0'},
 {n:'Back up the settings of the panel',say:'save load rop settings connection network sd card backup copy',steps:['Put the card in the slot.','Open 34 ROP SETTING, page 4.','Use ROP DATA SAVE to save the panel, connection and address settings, or ROP DATA LOAD to bring them back.'],c:['slot','menu','dials'],p:113,go:'ROP SETTING|3|2|0'},
 {n:'Put the panel back to its first settings',say:'factory reset, initialise',steps:['Open 34 ROP SETTING, page 5.','Choose INITIAL for the panel settings only, or INITIAL with NW for the connection and network settings too.','Choose YES?.'],c:['menu','dials'],p:113,go:'ROP SETTING|4|0|0'});
window.HRP1000_CONTROLS=C;window.HRP1000_TASKS=T})();

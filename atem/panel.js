/* ATEM hardware control panels. Pages refer to the August 2026 manual; PDF page = printed page. */
{
const MAN={name:'ATEM Control Panels manual (PDF)',date:'August 2026',size:'1,309 pages in 13 languages',url:'https://documents.blackmagicdesign.com/UserManuals/ATEM_Control_Panels_Manual.pdf',offset:0};
const SRC=[{n:'Maker\'s technical specifications: size, photos and connection drawings (used for the shape only)',url:'https://www.blackmagicdesign.com/products/atemconstellation/techspecs'}];
const G=[
 {id:'mix',n:'Program, preview and source rows',zoom:9},{id:'trans',n:'Transitions',zoom:8},{id:'keys',n:'Keyers and fade to black',zoom:8},{id:'hd',n:'HyperDeck transport',zoom:7},
 {id:'cam',n:'Camera and scene files',zoom:6},{id:'set',n:'Camera settings',zoom:6},{id:'col',n:'Color balance',zoom:6},{id:'iris',n:'Iris and black level',zoom:7},{id:'lock',n:'Call and lock',zoom:6},
 {id:'sys',n:'System control and LCD',zoom:8},{id:'rear',n:'Rear connections and power',zoom:6}];
const no=o=>Object.fromEntries(Object.entries(o).filter(([,v])=>v));

/* ================= texts: Advanced Panels ================= */
const adv=(g,me)=>no({
 pgm:{n:'Program row',g:'mix',what:'Puts a source on air the moment you press it.',pos:[['Red','This source is on air'],['Blinking red','A shifted source is on air']],use:'For a planned change, pick the source on the preview row first, then use CUT, AUTO or the fader bar.',warn:'Double-press does nothing here, because it would show the wrong source on air for a moment.',p:[26,35]},
 pvw:{n:'Preview row',g:'mix',what:'Lines up the source that goes to air with the next transition.',pos:[['Green','This source is next'],['Blinking green','A shifted source is next'],['Double-press','Picks the shifted source']],p:[26,36]},
 src:{n:'Source select row',g:'mix',what:'Assigns sources to keyers and auxiliary outputs. With MACRO on, the same buttons load and run macros.',pos:[['Lit','The source now selected'],['Blinking','A shifted source'],['Green','A protected source: program, preview, clean feed 1 or 2'],['Blue','Macro mode']],p:[27]},
 names:{n:'Source name displays',g:'mix',what:`Show the name of the source for each button. Press SHIFT and they show a second set, so you can reach up to ${g*20} sources.`.replace(/up to (40|60) sources/,'twice as many sources'),use:'You edit the names of external inputs in the settings of ATEM Software Control. Names of internal sources are fixed.',p:[26]},
 shift:{n:'Shift buttons',label:'SHIFT',g:'mix',what:'Give the program, preview and source rows a second set of sources.',pos:[['Hold one','Shows the shifted sources'],['Press both together','Shows the protected sources: program, preview, clean feed 1 and 2']],use:'With MACRO on, SHIFT shows the next set of macros.',p:[26,29]},
 me:{n:'M/E buttons',label:'M/E 1 to M/E 4',g:'mix',what:me>1?'Choose which mix effects row of the switcher this section controls. The LCD then shows the settings for that M/E.':'Choose which mix effects row of a larger switcher this panel controls, up to four. The LCD then shows the settings for that M/E.',p:[22,29]},
 cut:{n:'Cut',label:'CUT',g:'trans',what:'Swaps program and preview at once, whichever transition type is selected.',use:'Keys selected for the next transition, and tied downstream keys, change with it.',p:[27,36]},
 auto:{n:'Auto',label:'AUTO',g:'trans',what:'Runs the selected transition at its set rate. The button is red while the transition runs.',use:'Each transition type remembers its own rate.',p:[27,37]},
 fader:{n:'Fader bar (T-bar)',g:'trans',what:'Runs the transition by hand, at your own speed. The lights beside it show the progress.',use:'Move it all the way from one end to the other. The next move starts a new transition.',p:[27,45]},
 ttype:{n:'Transition type buttons',label:'DIP, DVE, STING, MIX, WIPE',g:'trans',what:'Choose how AUTO and the fader bar change the picture. The button lights up and the LCD opens the settings for that type.',pos:[['MIX','Gradual dissolve from one source to the other'],['DIP','Dissolve through a third source, such as white or a logo'],['WIPE','One picture replaces the other along a shape'],['DVE','Squeezes or moves the picture off the screen'],['STING','Plays a clip from the media player and changes the picture behind it']],p:[28,37,38,39,41,42]},
 arm:{n:'Arm',label:'ARM',g:'trans',what:'Does nothing yet. The manual says it will be enabled in a future update.',p:[28]},
 prev:{n:'Preview transition',label:'PREV TRANS',g:'trans',what:'Lets you rehearse a transition. It then runs on the preview output only, while program stays unchanged.',use:'Press it, move the fader bar as often as you like, then press it again to switch rehearsal off.',p:[28]},
 next:{n:'Next transition buttons',label:'BKGD, KEY 1 to KEY 4',g:'keys',what:'Choose what the next transition changes: the background, one or more upstream keys, or both.',pos:[['Press one','Selects it and clears the others'],['Press several together','Selects them all'],['Double-press BKGD','Selects all upstream keys that are on air now']],use:'Look at the preview output: it shows what program will look like afterwards.',p:[28]},
 keyon:{n:'Key on air buttons',label:'ON',g:'keys',what:'Show which upstream keys are on air. Press one to cut that key on or off straight away.',p:[28]},
 macro:{n:'Macro',label:'MACRO',g:'keys',what:'Turns the source select row into macro buttons, lit blue. A macro repeats a recorded series of switcher actions.',use:'Hold SHIFT for the next set, or both SHIFT buttons for the third set. The button flashes green while a macro runs.',p:[29,50]},
 dtie:{n:'Downstream key tie',label:me>1||g>1?'DSK 1 TIE to DSK 4 TIE':'DSK 1 TIE, DSK 2 TIE',g:'keys',what:'Links a downstream key to the main transition, so it goes on or off air together with it. The key also appears on preview.',p:[29]},
 dcut:{n:'Downstream key cut',label:'DSK CUT',g:'keys',what:'Puts the downstream key on or off air at once. It is lit while the key is on air.',p:[29]},
 dauto:{n:'Downstream key auto',label:'DSK AUTO',g:'keys',what:'Fades the downstream key on or off air at the DSK rate from the LCD menu.',p:[29]},
 ftb:{n:'Fade to black',label:'FTB',g:'keys',what:'Fades the whole program output to black. The button then flashes red until you press it again to fade back up.',use:'Set AFV to on in the FTB menu if the sound must fade out too.',warn:'You cannot preview a fade to black.',p:[29,30]},
 deck:me>1&&{n:'HyperDeck transport buttons',label:'⏮ ● ■ ⏭ ◀◀ ▶ CUE ▶▶',g:'hd',what:`Operate a HyperDeck recorder from the panel, including play, skip and cue. This panel has ${me==4?'three sets':'one set'}.`,use:'Choose the HyperDeck for each set: press SETTINGS, press the panel soft button, then go to page 4, transport controls.',p:[54]},
 lcd:{n:g>1?'LCD screens':'LCD screen',g:'sys',what:'Shows the menu for the system control button you last pressed. Small dots mean the menu has more pages.',use:'Change values with the four buttons above and the four knobs below. Move between pages with the arrows.',p:[30]},
 soft:{n:'Soft buttons above the LCD',g:'sys',what:'Choose the option that the LCD shows directly below each button.',p:[30]},
 sknob:{n:'Knobs below the LCD',g:'sys',what:'Change the value that the LCD shows directly above each knob, such as a rate, a source or a level.',p:[30]},
 home:{n:'Home',label:'HOME',g:'sys',what:'Returns to the first screen, with the transition rates, network settings and saved profiles.',p:[25,30,46]},
 settings:{n:'Settings',label:'SETTINGS',g:'sys',what:'Opens four groups of settings: switcher, panel, HyperDecks and button mapping.',p:[34,50]},
 keyers:{n:'Keyers',label:'KEYERS',g:'sys',what:'Opens the settings of the keys, such as key type, fill and key source.',p:[30,44]},
 arrows:{n:'Left and right arrows',label:'◁ ▷',g:'sys',what:'Go to the previous or next page of the current menu.',p:[30]},
 stype:{n:'Transition menu buttons',label:'MIX, WIPE, DVE, STINGER, DIP',g:'sys',what:'Open the settings for each transition type on the LCD, such as rate, pattern and source.',p:[30,38,39]},
 sftb:{n:'Fade to black menu',label:'FTB',g:'sys',what:'Opens the settings for fade to black: the rate, and AFV to fade the sound with the picture.',p:[29,30]},
 mp:{n:'Media players',label:'MEDIA PLAYERS',g:'sys',what:'Chooses the still or clip that each media player shows, and plays clips. HyperDeck control is in the same menu.',use:'Pick a player with a soft button and a clip with the knob. Press the right arrow twice for play, loop and step.',p:[48,52]},
 border:{n:'Border',label:'BORDER',g:'sys',what:'One of the system control buttons. This manual shows it, but does not explain it.',p:[30]},
 color:{n:'Color',label:'COLOR',g:'sys',what:'Sets the hue, saturation and luminance of the two color generators.',use:'The deepest colors are at 50% luminance.',p:[47,48]},
 smacro:{n:'Macro menu',label:'MACRO',g:'sys',what:'Records and runs macros on the LCD, without a computer.',use:'While you record, a red border appears around the LCD.',p:[49,50]},
 ss:{n:'SuperSource',label:'SUPER SOURCE',g:'sys',what:'One of the system control buttons. This manual shows it, but does not explain its settings.',p:[30]},
 scam:{n:'Camera control',label:'CAMERA CONTROL',g:'sys',what:'Opens the settings for cameras: iris, focus, gain, zoom, shutter, black level and color.',use:'Turn the camera knob to choose a camera.',p:[31,32,33,34]},
 saudio:{n:'Audio menu',label:'AUDIO',g:'sys',what:'One of the system control buttons. This manual shows it, but does not explain its settings.',p:[30]},
 saux:{n:'Aux menu',label:'AUX',g:'sys',what:'Works with the auxiliary outputs. Sources for them come from the source select row.',p:[27,30]},
 blank:{n:'Button without a label',g:'sys',what:'A system control button with no name. The manual does not explain it.',p:[30]},
 pad:{n:'Number keys',label:'0 to 9, ENTER, RESET',g:'sys',what:'Type a value, such as a transition time. In the HyperDeck settings, 1 to 4 also open the pages.',p:[31,51]},
 joy:{n:'Joystick',g:'sys',what:'Sizes and positions keys, DVEs and other elements, or moves a remote camera head (VISCA).',pos:[['Push','Moves left, right, up and down; on a camera, pan and tilt'],['Twist','On a camera, zoom in and out']],use:'You can reverse the tilt direction in the panel settings.',p:[31,33,40]},
 iec:{n:g>1?'Two mains inputs':'Mains power',g:'rear',what:'Take a standard IEC power cable.'.replace('Take',g>1?'Take':'Takes'),use:g>1?'The second input is a backup, so the panel keeps running if one supply fails.':undefined,p:[8,9]},
 dc:g<2&&{n:'DC power input',label:'12-30V 3A',g:'rear',what:'A second power input for a backup supply or an external 12 V battery.',spec:[['Connector','4 pin XLR']],p:[8,9]},
 eth:{n:'Ethernet ports',g:'rear',what:'Connect the panel to the switcher, directly or through a network. Use a spare port to pass the connection on to a computer or a camera control panel.',use:'The panel comes with the fixed address 192.168.10.60. Set the address of the switcher in the network menu.',p:[9,10,24,25]},
 usb:{n:'USB-C port',label:'USB-C',g:'rear',what:'Appears in the drawing of the rear panel. This manual does not explain it for the Advanced Panels.',p:[8,9]}
});
const advMenu=(g,me)=>({title:'LCD menus',intro:'What the system control buttons open on the LCD.',tabs:[
 {n:'Home and network',p:[24,25],items:[
  {n:'Network: DHCP',what:'On: the panel gets its own address from the network. Off: you type a fixed address with the knobs or number keys.',opts:'On, off',warn:'If you connect the panel directly to a switcher, choose off.',p:25},
  {n:'Network: switcher IP address',what:'Tells the panel where to find the switcher. It does not change the address of the switcher itself.',use:'Press save changes to confirm.',p:24},
  {n:'Subnet mask and gateway',what:'Follow on the next pages. Press undo to cancel your changes.',p:25},
  {n:'Auto rate and DSK rate',what:'The time that AUTO and the DSK AUTO buttons take.',p:[27,29]},
  {n:'Profiles',what:'Save up to ten sets of panel settings and macros, so each operator can load their own.',opts:'Save, restore, clear',p:46}]},
 {n:'Settings',p:[34,50],items:[
  {n:'Button mapping',what:'Decides which source sits on which button, and the color of the button and its label.',use:'The mapping of a hardware panel does not change the software panel.',p:34},
  {n:'Panel: brightness',what:'Sets the brightness of the buttons, labels and LCD.',p:34},
  {n:'Panel: camera control tilt',what:'Sets the tilt direction of the joystick.',opts:'Normal, inverted',p:31},
  ...(me>1?[{n:'Panel: transport controls',at:'page 4',what:`Chooses the HyperDeck for ${me==4?'each of the three sets':'the set'} of transport buttons.`,p:54}]:[]),
  {n:'Serial port',what:'Sets what the remote port of the switcher is used for. Press detect to find connected VISCA cameras.',opts:'VISCA and others',p:32},
  {n:'HyperDecks',at:me>1?'four pages':'three pages',what:'Links up to ten HyperDeck recorders: input, IP address, auto roll and frame offset.',p:[50,51,52]}]},
 {n:'Transitions',p:[37,38],items:[
  {n:'Mix',what:'Rate only: how long the dissolve takes.',p:38},
  {n:'Dip',what:'Rate, and the source it dips through.',p:[38,39]},
  {n:'Wipe',what:'Pattern, rate, symmetry, position, direction, flip flop, and the border with its width and softness.',use:'Press a source select button to choose the border source.',p:[39,40]},
  {n:'Stinger',what:'Media player to use, clip duration, trigger, mix rate and pre-roll.',warn:'The trigger plus the mix rate cannot be longer than the duration.',p:[41,42]},
  {n:'DVE',what:'Pattern, movement, direction and rate. It can also move a graphic over a wipe.',warn:'Not available while an upstream key uses the DVE.',p:[42,43]},
  {n:'Graphic wipe',what:'Uses a still picture as the moving border of a horizontal wipe.',p:[44,45]},
  {n:'Fade to black',what:'Rate, and AFV to fade the sound together with the picture.',p:[29,30]}]},
 {n:'Media and macros',p:[48,49],items:[
  {n:'Media players',what:'Choose a still or clip for each player.',opts:'Play, stop, loop, step back, frame',p:48},
  {n:'HyperDeck control',what:'Choose a HyperDeck and a clip, then play, stop, loop, jog, shuttle or record.',use:'Hold SHIFT and press play to play all clips.',p:[52,53]},
  {n:'Color',what:'Hue, saturation and luminance for color 1 and color 2.',p:[47,48]},
  {n:'Macro',what:'Pick a slot, press record and perform the actions. Add pause puts a wait between steps; loop repeats the macro.',p:[49,50]}]},
 {n:'Camera control',p:[33,34],items:[
  {n:'Camera',what:'Chooses the camera to adjust.',p:[31,32]},
  {n:'Iris and auto iris',what:'Opens or closes the iris, or lets the camera set it.',p:33},
  {n:'Black level',what:'Darkens or lifts the blacks (pedestal).',p:33},
  {n:'Focus and auto focus',what:'Focuses by hand or automatically.',p:33},
  {n:'Gain',what:'Adds gain for low light.',p:33},
  {n:'Zoom',what:'Zooms a compatible lens with electronic zoom.',p:33},
  {n:'Shutter',what:'Sets the shutter speed.',p:33},
  {n:'Master, red, green, blue',what:'Raise or lower each color channel. Master changes all three together.',p:34}]}
]});

/* ================= texts: camera control, for the Micro Camera Panel (a) and the Camera Control Panel (b) ================= */
const ccuText=b=>{const p=(x,y)=>b?y:x;return {
 scene:{n:'Scene file buttons',label:'1 to 5',g:'cam',what:'Store and recall up to five sets of camera settings, such as shutter, gain and white balance.',use:'Press STORE and then a number to save. Press a number to recall.',p:p([69],[88])},
 store:{n:'Store',label:'STORE',g:'cam',what:'Prepares the panel to save a scene file. It lights red until you press a number.',p:p([69],[88])},
 num:{n:'Camera number',label:'CAMERA',g:'cam',what:'Shows which camera you control.',pos:b?[['Green','The camera is not on air'],['Red','The camera is on air'],['Flashing','You are holding CALL']]:[['Flashing','You are holding CALL']],p:p([68,75],[87,91,94])},
 nd:{n:'ND filter',label:'ND ▲ ▼',g:'set',what:'Steps through the ND filters of a camera with built-in electronic filters. They reduce the light that reaches the sensor.',use:b?undefined:'A dot appears to the right of the number when no ND filter is available.',p:p([69],[89])},
 cc:{n:'CC filter',label:'CC ▲ ▼',g:'set',what:b?'Does nothing yet. The manual says this setting will be enabled in a future update.':'This manual shows these buttons, but does not explain them for this panel.',p:p([69],[89])},
 gain:{n:'Master gain',label:'MASTER GAIN ▲ ▼',g:'set',what:'Raises or lowers the gain of the camera.',pos:[['▲','More gain'],['▼','Less gain'],['▲ lit','Positive gain'],['▼ lit','Negative gain']],warn:'High gain adds noise to the picture.',p:p([70],[89])},
 on:{n:'Relative or absolute control',label:'ON, with REL and ABS lights',g:'set',what:'Switches between two ways to keep the controls and the camera in step.',pos:[['REL','After a change from elsewhere, the control returns to its setting gradually'],['ABS','The setting always follows the position of the control']],warn:'In ABS, a setting can jump when you touch a control that was changed elsewhere. Choose the mode before you go on air.',p:p([70],[89,90])},
 wb:{n:'White balance',label:'W/B',g:'set',what:'Hold it and press the shutter arrows to make the picture warmer or cooler. The shutter display then shows degrees Kelvin.',use:'Keep holding it to let the camera set the white balance itself.',p:p([71],[90])},
 bars:{n:'Color bars',label:'BARS',g:'set',what:'Hold it for three seconds to make the camera show color bars.',p:p([71],[90])},
 shut:{n:'Shutter speed',label:'SHUTTER ▲ ▼',g:'set',what:'Sets the shutter speed of the camera. 50 is usual; a faster shutter gives sharper movement, for example in sport.',use:'Hold an arrow to change the value faster.',pos:[['▲','Faster shutter'],['▼','Slower shutter']],p:p([71],[90,91])},
 white:{n:'White balance knobs',label:'WHITE: red, green, blue',g:'col',what:'Change the red, green and blue in the highlights (gain).',use:'Watch a scope, such as a waveform or parade, while you turn them.',p:p([72],[85,91])},
 black:{n:'Black balance knobs',label:'BLACK: red, green, blue',g:'col',what:'Change the red, green and blue in the shadows (lift).',p:p([72],[85,91])},
 flare:{n:'Black/flare button',label:'BLACK/FLARE',g:'col',what:'Hold it and turn the black knobs to change the mid tones (gamma).',p:p([72],[85,91])},
 ygain:{n:b?'Y gain knob':'Side knob',g:'col',what:b?'Raises or lowers the overall brightness of the picture.':'A knob beside the white balance knobs. This manual shows it, but explains it only for the Camera Control Panel: there it sets Y gain, the overall brightness.',p:[85]},
 ext:{n:'D EXT and EXT lights',label:'D EXT, EXT',g:'set',what:b?'Do nothing yet. The manual says the feature will be enabled in a future update.':'The manual shows these lights, but does not explain them.',p:p([72],[91])},
 iris:{n:'Iris joystick',g:'iris',what:'Lean it forwards or backwards to open or close the iris of the camera. The strip beside it shows the exposure.',use:'Press it down to see this camera on the preview output.',p:p([72,73],[86,91,92])},
 mb:{n:'Master black ring',g:'iris',what:'Turn the ring under the knob to raise or lower the black level (pedestal).',pos:[['Clockwise','Lighter blacks'],['Counter-clockwise','Darker blacks']],p:p([72,73],[86,91])},
 idisp:{n:'Iris and master black displays',label:'IRIS, MASTER BLACK',g:'iris',what:'Show the f-stop of the lens and the level of master black.',p:p([73],[92])},
 sens:{n:'Sensitivity',label:'SENS',g:'iris',what:'Sets how much of the iris range the joystick covers. A higher setting gives finer control over a smaller range.',p:p([73],[92])},
 coarse:{n:'Coarse',label:'COARSE, CLOSE to OPEN',g:'iris',what:'Sets the highest iris level the joystick can reach.',use:'Lean the joystick fully up, then turn this knob back until the iris is at the limit you want. Use SENS for the lower limit.',p:p([74],[93])},
 imb:{n:'Iris and master black lock',label:'IRIS/MB ACTIVE',g:'iris',what:'Locks the iris and black level, so a bump of the joystick changes nothing. The button is red while the lock is on.',p:p([74,75],[93])},
 airis:{n:'Auto iris',label:'AUTO IRIS',g:'iris',what:'Makes the camera set an average exposure once. It needs a lens with electronic iris.',p:p([75],[94])},
 cprev:{n:'Preview',label:'PREVIEW',g:'iris',what:'Shows this camera on the output for camera control, so you can check it before it goes on air. Pressing the joystick does the same.',p:p([73],[92])},
 call:{n:'Call',label:'CALL',g:'lock',what:'Hold it to flash the tally light of this camera and draw the operator\'s attention.',p:p([75],[94])},
 pact:{n:'Panel lock',label:'PANEL ACTIVE',g:'lock',what:'Locks all controls of this camera section. Press it again to unlock.',p:p([75],[94])},
 stat:{n:'Status lights',label:'NETWORK, ALARM, CABLE',g:'lock',what:'Three lights that appear in the manual\'s drawings. The manual does not explain them.',p:p([72],[86])}}};

/* ================= shared drawing ================= */
const F4=(s,h,n=600)=>`${n} ${h*s}px "Barlow Semi Condensed",Arial`;
const soft=(g,w,h)=>{g.fillStyle='#191b1c';g.fillRect(0,0,w,h);g.fillStyle='#e9eceb';g.fillRect(w*.3,h*.38,w*.4,h*.24)};
const page=(tabs,on,mid,low)=>(g,w,h)=>{g.fillStyle='#131c33';g.fillRect(0,0,w,h);g.fillStyle='#1b2949';g.fillRect(0,h*.7,w,h*.3);g.textAlign='center';
 tabs.forEach((t,i)=>{if(!t)return;g.fillStyle=i==on?'#ff8a1e':'#e6eaf2';g.fillRect(i*w/4+4,0,w/4-8,h*.02);g.font=F4(.06,h);t.split('\n').forEach((l,j)=>g.fillText(l,(i+.5)*w/4,h*(.12+j*.07)))});
 mid.forEach(([a,b,c,x])=>{g.fillStyle='#8f9bb5';g.font=F4(.05,h);g.fillText(a,w*x,h*.38);g.fillStyle=c;g.font=F4(.125,h);g.fillText(b,w*x,h*.53)});
 low.forEach((r,i)=>{if(!r)return;g.fillStyle='#fff';g.font=F4(.085,h);g.fillText(r[0],(i+.5)*w/4,h*.86);g.fillStyle='#8f9bb5';g.font=F4(.045,h);g.fillText(r[1],(i+.5)*w/4,h*.94)})};
const rates=[['1.20','AUTO RATE'],['1.10','DSK 1 RATE'],['2.15','DSK 2 RATE'],['0.12','FTB RATE']];
const pages=[page(['HOME','NETWORK','ABOUT'],0,[['M/E 1 PREVIEW','Replay 2','#fff',.27],['M/E 1 PROGRAM','Camera 1','#f0262c',.73]],rates),
 page(['SWITCHER','PANEL','HYPERDECKS','BUTTON\nMAPPING'],1,[['PANEL SETTINGS','Brightness','#fff',.5]],[['100%','BUTTONS'],['100%','LABELS'],['100%','SCREEN'],['100%','KEYPAD']]),
 page(['PATTERN','EFFECT','REVERSE\nDIRECTION','FLIP FLOP'],0,[['TRANSITIONS','DVE','#fff',.5]],[['Push','PATTERN'],['◀','MOVEMENT'],['▪','DIRECTION'],['1:05','RATE']]),
 page(['RECORD','','LOOP'],0,[['MACRO','6 - Empty','#fff',.5]],[['6','MACRO']])];
/* names above and below the buses; t: ten names, col: colour of each */
const NM=[...Array(8)].map((_,i)=>['Camera\n'+(i+1),'#e6eaf2']);
const nameSet=(gr,n)=>gr<n-1?[...Array(10)].map((_,i)=>['Camera\n'+(gr*10+i+1),'#e6eaf2']):[...(n>1?[1,2].map(i=>['Camera\n'+(gr*10+i),'#e6eaf2']):[1,2,3,4,5].map(i=>['Camera\n'+i,'#e6eaf2'])),...(n>1?[1,2,3].map(i=>['Replay\n'+i,'#19b5a5']):[]),...(n>1?[1,2,3].map(i=>['Graphics\n'+i,'#ff9a2e']):[1,2].map(i=>['Media\nPlayer '+i,'#e6eaf2'])),...(n>1?[1,2].map(i=>['Media\nPlayer '+i,'#a77bea']):[1,2].map(i=>['Replay\n'+i,'#e6eaf2']).concat([['Remote\n1','#3aa0f0']]))];
const strip=(t,rows,red,green)=>(g,w,h)=>{g.fillStyle='#131c33';g.fillRect(0,0,w,h);if(rows>1){g.fillStyle='#070a12';g.fillRect(0,h*.49,w,h*.02)}const u=h/rows;g.font=`600 ${u*.27}px "Barlow Semi Condensed",Arial`;g.textAlign='center';for(let r=0;r<rows;r++)t.forEach(([l,c],i)=>{const x=(i+.5)*w/10;g.fillStyle=(r==1||rows==1)&&i===(rows==1?green:red)?(rows==1?'#2fdc3a':'#f0262c'):c;l.split('\n').forEach((s,j)=>g.fillText(s,x,u*(r+.44+j*.28)));if(i){g.fillStyle='#47506a';g.fillRect(i*w/10-1,u*(r+.18),2,u*.62)}})};
const SYS=[['home:HOME','settings:SETTINGS','keyers:KEYERS','arrows:◁','arrows:▷'],['stype:MIX','stype:WIPE','stype:DVE','stype:STINGER','stype:DIP'],['sftb:FTB','mp:MEDIA\nPLAYERS','border:BORDER','color:COLOR','blank:'],['smacro:MACRO','ss:SUPER\nSOURCE','scam:CAMERA\nCONTROL','saudio:AUDIO','saux:AUX']];
const PAD=[['1','2','3'],['4','5','6'],['7','8','9'],['ENTER','0','RESET']];
/* move everything on a rear plate in front of it */
const lift=(k,R,U,z)=>{for(const fn of ['mm','lab','line'])((f)=>R[fn]=(...a)=>{const p=f(...a);if(p&&!p.userData.lift){p.userData.lift=1;p.position.z+=z*U;for(const q of k.parts[a[0]]||[])if(q.obj==p)q.z0=p.position.clone()}return p})(R[fn])};
/* the Ethernet symbol of the maker's rear drawings */
const net=(R,x,y,t='')=>R.lab(x,y,'<···>'+(t?' '+t:''),1.35);

/* ================= the wide Advanced Panels =================
   Positions of every button: the square-on drawing of the 2 M/E Advanced Panel 20 on manual page 36
   (1 drawing unit = .3828 mm: 1894 units for the maker's 28.54 in). The 30 and 40 add groups of ten
   with the same spacing; the row spacing of the 4 M/E was worked out from the maker's photo. Heights: the maker's side photos. */
const wide=(g,me,W,D)=>(k,A)=>{
 const P=A.pal,U=A.U,T=k.T,M=.3828,Z=d=>D/2-d,H=W/2,top=d=>41+.0345*d,dh=top(D-22)-51,ex=(g-2)*249,ox=972+ex;
 /* tray with its slanted front and rear corners, and the deck plate */
 const lp=(x1,x2,zr,zm,zf,y)=>A.sub([[x1,zr],[-x1,zr],[-x2,zm],[-x2,zf],[x2,zf],[x2,zm]].map(([x,z])=>[x,typeof y=='function'?y(D/2-z):y,z]),10,0);
 A.add(A.skin([lp(H-38,H-38,Z(D-36),Z(D-36.5),Z(54),2.6),lp(H-38,H-9,Z(D-37),Z(D-93),Z(13),d=>top(d)-5)],P.body,1));
 const dk=(i,h)=>A.loop(-H+i,H-i,Z(D-22)+i,D/2-i,15-Math.min(i,3),(x,z)=>top(D/2-z)+h);
 A.add(A.skin([dk(2,-5.4),dk(.3,-4.6),dk(0,-3.6),dk(.4,-1.6),dk(2,0)],P.lip));A.add(A.skin([dk(2.2,-1),dk(2.2,.06)],P.black));
 /* five slanted slots in each side */
 const sx=(y,d)=>H-38+29*(y-2.6)/(top(d)-7.6);
 for(const i of [-1,1])for(let n=0;n<5;n++){const a=D-144.6+n*12.6,q=[[a+9.4,31+dh],[a,31+dh],[a+21.6,14+dh],[a+29,14+dh]].map(([d,y])=>[i*(sx(y,d)+1.1),y,Z(d)]),b=new T.BufferGeometry;b.setAttribute('position',new T.Float32BufferAttribute(q.flat(),3));b.setIndex(i>0?[0,1,2,0,2,3]:[0,2,1,0,3,2]);b.computeVertexNormals();const m=k.mesh(b,P.pit);A.add(m)}
 A.feet([-1,...(g>2?[0]:[]),1].flatMap(i=>[[i*(H-112),Z(75),26,16],[i*(H-112),Z(D-60),26,10]]),2.6);
 /* console: black face, silver rim, black rear housing on a low foot */
 A.add(A.rb(W-60,39,6,3,P.black),0,top(D-74)-1,Z(D-74)).rotation.x=-Math.PI/2+.0345;
 const L=114.2,C=A.sheet([57.9+dh,Z(D-97.8)],[143+dh,Z(D-21.6)],{ox,oy:285,mm:M,my:L/210}),cn=new T.Group,sh=new T.Group;cn.scale.setScalar(U);C.g.add(cn);sh.rotation.x=Math.PI/2;cn.add(sh);
 const cl=(lo,hi,i,n,r=13)=>{const X=H-2-i;return A.loop(-X,X,-hi,-lo,r,0).map(([x,,z])=>[x*(1+.012*z/L),typeof n=='function'?n(-z):n,z])};
 const bk=v=>-38.7+10.7*(v-30)/85;
 sh.add(A.skin([cl(31,115.4,3,bk),cl(30,115.6,1,v=>bk(v)+2.5),cl(-.6,117,-.4,-7,14)],P.silver));
 sh.add(A.skin([cl(1.2,L-1,1.4,-7),cl(0,L,.6,-5.4),cl(0,L,.6,-1.3),cl(1.2,L-1.2,1.8,0)],P.black));
 sh.add(A.skin([cl(57,103.5,27,v=>-45+12*(v-57)/47,8),cl(38,106,17,v=>-37.4+6*(v-37)/69,10)],P.black));
 /* deck */
 const F=A.sheet([41,D/2],[top(D-22),Z(D-22)],{ox,oy:1297,mm:M}),q=44.35,ys=me==4?[820,380,31.5,-317]:me==2?[820,380]:[820],xs=[...Array(10)].map((_,i)=>139+i*q),R=2*249*(g-2);
 const cx=(x)=>x+R;const lit={src:'LLLLLLLLLL',pgm:'LLLLLLLLLL',pvw:'LLLLLLLLLL'},on=(i,c)=>'L'.repeat(i)+c;
 const sel=[[[g-1,7],[0,0],[1,3]],[[g-1,g>3?3:9],[g-1,6],[0,2]],[[g-1,1],[g-1,5],[1,1]],[[g-1,8],[0,2],[2,9]]];
 ys.forEach((y,m)=>{const [s,p,v]=sel[m];
  for(let j=0;j<g;j++){const X=xs.map(x=>x+498*j),c=X[0]+4.5*q,N=nameSet(j,g);
   A.caps(F,'src',X,y,j==s[0]?on(s[1],'Y'):'');A.caps(F,'pgm',X,y+183,j==p[0]?on(p[1],'R'):'');A.caps(F,'pvw',X,y+255,j==v[0]?on(v[1],'G'):'');
   F.lcd('names',c,y+91,443,96,900,strip(N,2,j==p[0]?p[1]:-1));if(m<2)F.lcd('names',c,y+321,443,43,900,strip(N,1,-1,j==v[0]?v[1]:-1));
   if(m==0||me<4){F.lab(X[0],y+214.5,'PROGRAM',1.9);F.lab(X[0],y+287,'PREVIEW',1.9)}}
  const cap=(id,x,dy,t,st)=>F.cap(id,cx(x),y+dy,q,q,t,st),row=(id,x,dy,ts,st='')=>ts.forEach((t,i)=>cap(id,x+i*44.4,dy,t,st[i]||'L'));
  cap('shift',1125,0,'SHIFT');cap('shift',1125,183,'SHIFT');cap('prev',1125,255,'PREV\nTRANS');
  cap('macro',1214,0,'MACRO');row('keyon',1258.4,0,['ON','ON','ON','ON'],['RLLL','RLLR','RLRL','RRLR'][m]);row('next',1214,43.6,['BKGD','KEY 1','KEY 2','KEY 3','KEY 4'],['YLLYL','LYLYL','YLLLL','YLYYL'][m]);
  row('ttype',1303,140,['DIP','DVE','STING'],['LLL','LLY','LYL','LLL'][m]);row('ttype',1303,183.6,['MIX','WIPE'],['YL','LL','LL','YL'][m]);cap('arm',1391.8,183.6,'ARM');cap('cut',1303,255,'CUT');cap('auto',1391.8,255,'AUTO');
  A.tbar(F,'fader',cx(1475),y+85,y+297,{pw:27.6,sx:5.4,gx:0,gw:42,len:60,ang:m%2?.72:.775});
  row('me',1581,0,['M/E 1','M/E 2','M/E 3','M/E 4'],['Y','LY','LLY','LLLY'][m]);
  if(m==0){row('dtie',1581,119,['DSK 1\nTIE','DSK 2\nTIE','DSK 3\nTIE','DSK 4\nTIE'],'YYLL');row('dcut',1581,211.4,['DSK 1\nCUT','DSK 2\nCUT','DSK 3\nCUT','DSK 4\nCUT'],'RLLL');row('dauto',1581,255,['DSK 1\nAUTO','DSK 2\nAUTO','DSK 3\nAUTO','DSK 4\nAUTO'])}
  else{const ic=(f,st)=>({icon:(g2,w,h)=>{g2.fillStyle=st=='Y'?'#ffc44d':'#c9cccb';g2.fillRect(0,0,w,h);g2.fillStyle=f=='rec'?'#d8141c':'#101314';const t=(x,s)=>{g2.beginPath();g2.moveTo(x-s*h*.17,h*.3);g2.lineTo(x+s*h*.17,h*.5);g2.lineTo(x-s*h*.17,h*.7);g2.fill()},b=x=>g2.fillRect(x-h*.04,h*.3,h*.08,h*.4),c=w/2;
     if(f=='rec'){g2.beginPath();g2.arc(c,h/2,h*.17,0,7);g2.fill()}if(f=='stop')g2.fillRect(c-h*.17,h*.33,h*.34,h*.34);if(f=='play')t(c,1);if(f=='prev'){b(c-h*.2);t(c+h*.04,-1)}if(f=='next'){t(c-h*.04,1);b(c+h*.2)}if(f=='rew'){t(c-h*.17,-1);t(c+h*.17,-1)}if(f=='ff'){t(c-h*.17,1);t(c+h*.17,1)}},iw:.62,ih:.62});
   [['prev','rec','stop','next'],['rew','play','','ff']].forEach((r,j)=>r.forEach((f,i)=>{const st=!j&&i==1?'Y':'L';F.cap('deck',cx(1581+i*44.4),y+211.4+j*43.6,q,q,f?'':'CUE',st,f?ic(f,st):{})}))}
  cap('ftb',1802,255,'FTB',m==2?'R':'L');F.fins(cx(1802),y+255,63,42,9)});
 /* console controls: one screen with its keys for every ten sources */
 const off=g>2?(g>3?-24:0):0,kx=52,ky=[139,166,193,220];
 for(let j=0;j<g;j++){const x=ox+off+(j-(g-1)/2)*620;
  SYS.forEach((r,i)=>r.forEach((t,n)=>{const [id,l]=t.split(':');C.key(id,x-413.5+n*kx,ky[i],40,19,l,(j==0&&id=='home')||(j==1&&id=='settings')||(j==2&&l=='DVE')||(j==3&&id=='smacro')?'W':'K')}));
  [-108,-36,36,108].forEach(d=>{C.key('soft',x+d,103,35,12,'','K',{icon:soft});C.knob('sknob',x+d,256,14.4,17)});
  C.lcd('lcd',x,178,291,113,1000,pages[j])}
 const x=ox+off+(g-1)/2*620;C.grid('key','pad',[x+205,x+257,x+309],ky,40,19,PAD);A.joy(C,'joy',x+(g>2?438:473),178);
 /* rear: the maker's connection drawing */
 const Q=[3,Z(D-36)],Q1=[top(D-36)-5,Z(D-36)],B=A.sheet(Q,Q1,{ox:0,oy:0,rear:1}),HB=top(D-36)-8,cy=-(HB*.58);
 B.mm(null,A.rb(179,33,1.2,2.5,P.black,.3),0,cy);lift(k,B,U,1.2);
 const S=179/328,X=v=>(v-662)*S,Y=v=>cy+(v-241)*S;
 B.iec('iec',X(533),Y(241),{w:31});B.iec('iec',X(613),Y(241),{w:31});[681,709.5,738,767].forEach(v=>{B.rj('eth',X(v),Y(243)).children[0].scale.multiplyScalar(.93);net(B,X(v),Y(222.5))});B.usbc('usb',X(809),Y(232));B.lab(X(809),Y(222.5),'USB-C',1.35);
 const Bk=(x,y)=>{const o=A.screw(2.6);o.rotation.x=-Math.PI/2;o.position.set(x,-34.6,-(y));o.rotation.x=Math.PI/2;return o};
 for(const s of g>2?[-H+68,-257*W/1110,0,257*W/1110,H-68]:[-229,0,229])sh.add(Bk(s,102));
 const jb=A.rb(47,50,14,8,P.black,3);jb.rotation.x=Math.PI/2+.28;jb.position.set((x+(g>2?438:473)-ox)*M,-35,-78);sh.add(jb);
};

/* ================= body of the 1 M/E Advanced Panel 10 and the Camera Control Panel =================
   Side outline: the maker's side photo (15.31 in deep, 5.57 in high). Seen from the rear the sides bulge at 60 mm. */
const desk=(k,A,joy)=>{const P=A.pal,Z=d=>194.5-d,T=k.T;
 const edge=d=>d<20?34:d<288?36+(d-20)*.0913:60,X=(d,h)=>{let x=207.5+Math.max(0,Math.min(d,288)-26)*.0286;if(d<26)x-=(26-d)*.55;const e=edge(d);return h<=e?x-(e-h)*.42:x-(h-e)*.075};
 A.solid([[0,8],[4,3],[26,3],[26,36.7],[23.5,36.2],[20.5,35],[17,32]],X,P.black,194.5);A.solid([[26,3],[309,3],[288,60.8],[279,59.8],[26,36.7]],X,P.black,194.5);
 A.solid([[288,60.8],[309,3],[352,3],[338,18],[338,113],[383,121],[386.8,124],[372,140.6],[367.5,141.2],[363,136],[297,69]],(d,h)=>X(d,h)-.4,P.black,194.5);
 const l0=[[5,2.4],[26,2.4],[26,27.8],[24,26]],l1=[[26,2.4],[300,2.4],[279,49],[274,52],[266,51.6],[36,31.6],[29,29.6],[26,27.8]],l2=[[293.5,55],[313,2.4],[359.5,2.4],[341,60],[303,72]].slice(0,4),l3=[[293.5,55],[341,60],[388.7,124],[374,140],[369,138],[303,70.5]];
 for(const i of [-1,1]){for(const [q,t] of [[l0,3],[l1,3],[l2,13],[l3,13]]){const o=q.map(p=>p);A.solid(o,(d,h)=>X(d,h)+1.2,P.silver,194.5,{side:i,t})}}
 A.feet([[-150,Z(40),40,24],[150,Z(40),40,24],[-150,Z(285),40,16],[150,Z(285),40,16]],3);
 /* the maker's logo place stays empty; rear plate */
 const B=A.sheet([0,Z(338)],[100,Z(338)],{ox:661,oy:459,mm:430/1322,rear:1});const s=430/1322;
 const o=[[80,120],[1240,120],[1255,300],[1130,408],[195,408],[67,300]].map(([x,y])=>[(x-661)*s,(459-y)*s]);const pl=A.pl(o.reverse(),2,P.black,.3);const gg=k.put(B.g,new T.Group,0,0,0);gg.scale.setScalar(A.U);k.put(gg,pl,0,0,0);
 lift(k,B,A.U,2.1);for(const [x,y] of [[151,130],[491,130],[831,130],[1171,130],[189,392],[1132,392]])B.mm(null,A.screw(2.6),x,y);
 if(joy){const h=[[-27,33],[22,33],[29,-19],[14,-36],[-18,-36],[-29,-20]],c=(175-661)*s,m=A.skin([h.map(([x,y])=>[x*.86,33,-y*.82]),h.map(([x,y])=>[x,0,-y])].reverse().map(l=>l.slice().reverse()),P.black,1);m.rotation.x=Math.PI/2;const G2=new T.Group;G2.scale.setScalar(A.U);G2.position.set(c*A.U,(459-255)*s*A.U,2*A.U);G2.add(m);B.g.add(G2)}
 B.iec('iec',524,353,{fuse:1,w:28}).children[0].scale.multiplyScalar(.94);B.xlr('dc',630,346,4,{male:1,round:1});B.mm(null,A.screw(2.4),599,316);B.mm(null,A.screw(2.4),660,377);B.lab(630,396,'12-30V ⎓ 3A',1.4);
 B.rj('eth',718,365);B.rj('eth',767,365);net(B,718,396,'PoE');net(B,767,396);B.usbc('usb',830,379);B.lab(830,396,'USB-C',1.4);
 return {D:A.sheet([36.6,Z(25)],[59.8,Z(279)],{ox:654.5,oy:1172,mm:.3367}),face:o=>A.sheet([60.8,Z(288)],[141.5,Z(368)],o)}};

const panel10=(k,A)=>{const {D:F,face}=desk(k,A,1),q=50.4,xs=[...Array(10)].map((_,i)=>102+i*q),cap=(id,x,y,t,st)=>F.cap(id,x,y,q,q,t,st),row=(id,x,y,ts,st='')=>ts.forEach((t,i)=>cap(id,x+i*50.5,y,t,st[i]||'L'));
 row('src',102,485,Array(10).fill(''),'LLLLLLRLLL'.replace('R','Y'));row('pgm',102,692,Array(10).fill(''),'LLLLLR');row('pvw',102,793,Array(10).fill(''),'LLLLG');
 const N=nameSet(0,1);F.lcd('names',328,590,500,110,1100,strip(N,2,5));F.lcd('names',328,868,500,50,1100,strip(N,1,-1,4));F.lab(100,731,'PROGRAM',2);F.lab(98,832,'PREVIEW',2);
 cap('shift',637.5,485,'SHIFT');cap('shift',637.5,692,'SHIFT');cap('prev',637.5,793,'PREV\nTRANS');
 cap('macro',719,485,'MACRO');row('keyon',769.7,485,['ON','ON','ON','ON'],'RLLL');row('next',719,535.5,['BKGD','KEY 1','KEY 2','KEY 3','KEY 4'],'LYLLL');
 row('ttype',719,692,['DIP','DVE','STING']);row('ttype',719,742.5,['MIX','WIPE'],'YL');cap('arm',820.5,742.5,'ARM');cap('cut',719,867.5,'CUT');cap('auto',820.5,867.5,'AUTO','R');
 A.tbar(F,'fader',905,677,883,{pw:27.6,sx:5.4,gx:2.7,gw:43,len:60,ang:.12});
 row('me',1056,485,['M/E 1','M/E 2','M/E 3','M/E 4'],'Y');row('dtie',1056,692,['DSK 1\nTIE','DSK 2\nTIE'],'Y');row('dcut',1056,817.5,['DSK 1\nCUT','DSK 2\nCUT'],'R');row('dauto',1056,867.5,['DSK 1\nAUTO','DSK 2\nAUTO']);cap('ftb',1207.5,867.5,'FTB');F.fins(1207.5,867.5,68,49,9);
 const C=face({ox:654.5,oy:401,mm:.328,my:.348}),ky=[157,200,242,284];
 SYS.forEach((r,i)=>r.forEach((t,n)=>{const [id,l]=t.split(':');C.key(id,172+n*60.6,ky[i],46.5,29.5,l,id=='home'?'W':'K')}));C.grid('key','pad',[893.5,954,1015],ky,46.5,29.5,PAD);
 [528.5,612.5,696.5,780.5].forEach(x=>{C.key('soft',x,101,41,18,'','K',{icon:soft});C.knob('sknob',x,343,14.4,17)});C.lcd('lcd',654.5,219,340,179,1000,pages[0]);A.joy(C,'joy',1149,218)};

/* ================= one camera control section (Micro Camera Panel and Camera Control Panel) =================
   Positions: the maker's square-on photo of the Micro Camera Panel, 1 drawing unit = .2805 mm */
const ccu=(k,A,F,dx,o)=>{const P=A.pal,T=k.T,sc=(id,x,y,w,h,t,c)=>F.lcd(id,x+dx,y,w,h,Math.round(w*5),A.seg(t,c),{bare:1}),lb=(x,y,t,h=1.15,al)=>F.lab(x+dx,y,t,h,al,'#d6dada'),led=(id,x,y,on)=>F.mm(id,A.rb(2.4,1,.35,.4,on?A.glow('#ffffff'):P.dark,.05),x+dx,y),key=(id,x,y,t,st)=>F.key(id,x+dx,y,34,20,t,st,{d:1.8,f:1.75});
 const ln=(x0,y0,x1,y1)=>F.line(x0+dx,y0,x1+dx,y1,.2);
 F.mm(null,A.rb(90.6,203,.3,3.4,o.inset,.1),603.5+dx,416);
 led('scene',476,68,1);lb(481,68,'SCENE FILE',1.15,'left');['1','2','3','4','5'].forEach((t,i)=>key('scene',476+i*51,92,t));key('store',731,92,'STORE');
 const ud=(id,x,a,b,c=0)=>{key(id,x,a,'△');key(id,x,b,'▽')};
 ud('nd',476,134,165);sc('nd',517,150,26,38,'0');lb(517,177,'ND');sc('cc',562,150,26,38,' ');lb(562,177,'CC');ud('cc',603,134,165);sc('gain',675,150,56,38,'00');lb(675,177,'MASTER GAIN');ud('gain',731,134,165);
 ['REL','ABS','BARS'].forEach((t,i)=>{led(i<2?'on':'bars',476+i*42,198,i==1);lb(476+i*42,207,t)});key('on',476,238,'ON');key('wb',518,238,'W/B');key('bars',560,238,'BARS');
 sc('shut',647,223,112,38,'0120');lb(647,250,'SHUTTER');ud('shut',731,207,238);
 for(const y of [273,471]){const b=A.cy(1,80,P.nickel,20);b.rotation.y=Math.PI/2;b.position.x=-40;const g=new T.Group;b.position.z=.6;g.add(b);F.mm(null,g,603.5+dx,y)}
 ['#e0312f','#1fa05c','#2c8fd0'].forEach((c,i)=>[['white',320],['black',396]].forEach(([id,y])=>{const x=[480,562,645][i];F.mm(id,A.rg(7,5.9,.35,A.glow(c)),x+dx,y);F.knob(id,x+dx,y,10.4,11,{mark:1})}));
 F.knob('ygain',727+dx,320,11,12);
 [['WHITE',355],['BLACK/FLARE',432]].forEach(([t,y],i)=>{ln(480,y-6,480,y);ln(645,y-6,645,y);if(i){ln(480,y,494,y);ln(630,y,645,y)}else{ln(480,y,538,y);ln(586,y,645,y)}lb(i?576:562,y,t)});F.key('flare',521+dx,432,36,22,'','K',{d:1.8});
 led('ext',727,386);lb(727,396,'D EXT');led('ext',727,405);lb(727,415,'EXT');
 const n=o.n,dots={1:['0110','0010','0010','0010','0010','0010','0111'],2:['0110','1001','0001','0010','0100','1000','1111'],3:['1110','0001','0001','0110','0001','0001','1110'],4:['1001','1001','1001','1111','0001','0001','0001']}[n],w=18,h=13;
 F.lcd('num',502+dx,521,92,66,460,(g,W,H)=>{g.fillStyle='#1f2022';g.fillRect(0,0,W,H);const u=H/17,x0=W/2-u*7,cl=o.red?'#ff1a1a':'#8dff1f';for(let j=0;j<13;j++)for(let i=0;i<18;i++){g.fillStyle='#2b2d2f';g.beginPath();g.arc(u*(3.2+i),u*(2.4+j),u*.3,0,7);g.fill()}g.fillStyle=cl;dots.forEach((r,j)=>[...r].forEach((c,i)=>{if(c=='1'){g.beginPath();g.arc(W/2+(i-1.5)*u*1.9,H/2+(j-3)*u*1.85,u*.75,0,7);g.fill()}}))},{bare:1});lb(502,561,'CAMERA');
 sc('idisp',502,594,84,34,'F'+o.f,'#f1f4f3');lb(502,618,'IRIS');sc('idisp',502,657,84,34,' '+o.b);lb(502,682,'MASTER BLACK');
 ['','2.0','2.8','4.0','5.6','8.0','11','16','CLS'].forEach((t,i)=>{const y=510+i*24.5;for(const e of i<8?[0,12.2]:[0])F.mm('iris',A.bx(e?3.4:4.6,.45,.12,i>2?A.glow('#f1f4f3'):P.dark),580+dx,y+e,{},.05);if(t)lb(561,y,t,1.1)});lb(568,720,'IRIS',1.1);
 /* joystick: base with a slot, neck, cone, black level ring and knob */
 const ho=o.low?6:15,base=[[-32,0],[32,0],[30,ho*.62],[25,ho*.92],[18,ho],[-20,ho],[-28,ho*.72]],jb=new T.Group;
 const bs=A.pl(base,o.low?26:24,P.key,1.2);bs.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)));const bg=new T.Group;bs.position.x=-(o.low?13:12);bg.add(bs);jb.add(bg);k.put(jb,A.rb(14,40,.4,4,P.pit,.05),0,0,ho+.05);F.mm(null,jb,648+dx,612);
 const jg=new T.Group,pv=new T.Group,z0=ho-3;jg.add(pv);pv.position.z=z0;
 k.put(pv,A.la([[6,0],[6,9],[8,10],[8.4,15],[15.6,25],[16.4,27],[0,27]],P.key,48),0,0,0);
 k.put(pv,A.la([[17.6,38],[17.9,39],[17.9,57],[17,58.4],[11,59.2],[0,59.2]],P.black,64),0,0,0);k.put(pv,A.rg(9.4,9.1,.1,P.dark),0,0,59.2);k.put(pv,A.cy(8.6,.12,P.key,48),0,0,59.2);
 for(let i=0;i<40;i++){const a=i/40*Math.PI*1.5-Math.PI*.25,b=A.bx(.25,1,.1,P.white);b.position.set(Math.cos(a)*11.6,Math.sin(a)*11.6,59.05);b.rotation.z=a-Math.PI/2;pv.add(b)}k.put(pv,A.bx(.5,3.6,.1,A.glow('#ffc24a')),0,5.4,59.4);
 const ring=new T.Group,rp=A.la([[16.6,27],[17.4,28],[17.4,37],[16.8,38],[0,38]],P.key,64);ring.add(rp);for(let i=0;i<72;i++){const a=i/72*Math.PI*2,b=A.bx(.5,.5,8,P.black);b.position.set(Math.cos(a)*17.45,Math.sin(a)*17.45,32.5);b.rotation.z=a;ring.add(b)}pv.add(ring);
 pv.rotation.x=o.lean||0;const hj=F.mm('iris',jg,648+dx,614,{zoom:7});hj.userData.lever=pv;k.part('mb',ring,{turn:1,zoom:6,...F.flat});
 F.knob('sens',734+dx,501,8,9);lb(734,520,'SENS');F.knob('coarse',734+dx,562,8,9);lb(717,584,'CLOSE',.95);lb(753,584,'OPEN',.95);lb(734,593,'COARSE');
 key('imb',731,643,'IRIS/MB\nACTIVE','R');key('airis',731,691,'AUTO\nIRIS');key('call',731,740,'CALL');key('cprev',578,740,'PREVIEW');key('pact',476,740,'PANEL\nACTIVE','W');
 ['NETWORK','ALARM','CABLE'].forEach((t,i)=>{led('stat',527,720+i*19,0);lb(527,729+i*19,t,1)})};

/* rear controls that both Micro panels share. x in the maker's rear drawing */
const micro=(k,A,B,y)=>{const P=A.pal,T=k.T;const q=new T.Group;q.add(A.rb(16.4,10.6,.8,3,P.key,.3));k.put(q,k.screen(5,7,80,(g,w,h)=>{g.fillStyle='#101112';g.fillRect(0,0,w,h);g.strokeStyle='#8f9596';g.lineWidth=w*.09;g.beginPath();const a=(x,y,m)=>g[m?'moveTo':'lineTo'](w*x,h*y);a(.18,.3,1);a(.8,.7);a(.5,.92);a(.5,.08);a(.8,.3);a(.18,.7);g.stroke()}),0,0,.9);B.mm('bt',q,582,y,{press:1});
 B.mm('btled',A.cy(.8,.3,A.glow('#3f8cff'),18),622,y);B.usbc('usb',662,y+5);B.lab(662,y+18,'USB',1.4);
 const s=new T.Group;s.add(A.rb(7.4,4.8,.4,.4,P.pit,.05));k.put(s,A.rb(3.2,3.6,1.6,.3,P.dark,.2),1.6,0,.1);B.mm('bat',s,731,y);B.lab(731,y-16,'BATTERY',1.4);B.lab(723,y+18,'OFF',1.4);B.lab(740,y+18,'ON',1.4)};
/* flat lid on a tapered body, as on both Micro panels */
const lid=(A,W,D,hf,hr,r,t,inX,f0,f1,r0,r1)=>{const P=A.pal,Z=d=>D/2-d,top=d=>hf+(hr-hf)*d/D,L=(i,h,rr)=>A.loop(-W/2+i,W/2-i,Z(D)+i,D/2-i,rr||Math.max(2,r-i),(x,z)=>top(D/2-z)+h);
 const b=(i,a,c,y)=>A.loop(-W/2+i,W/2-i,Z(D-c),Z(a),r*.7,typeof y=='function'?y:y);
 A.add(A.skin([b(inX,f1,r1,2.2),b(2.4,f0,r0,(x,z)=>top(D/2-z)-t+.4)],P.body));A.add(A.skin([L(2.2,-t),L(.4,-t+.7),L(0,-t+2),L(0,-2.4),L(.9,-1.1),L(2.6,0)],P.lip));A.add(A.skin([L(2.7,-1),L(2.7,.05)],P.black));return top};

const microPanel=(k,A)=>{const P=A.pal,T=k.T,W=410,D=135.9;lid(A,W,D,20,39.8,11.5,5,12.4,3,9.5,2.6,5);A.feet([-1,1].flatMap(i=>[[i*180.5,D/2-18,22,10],[i*180.5,-D/2+14,22,10]]),2.4);
 const F=A.sheet([20,D/2],[39.8,-D/2],{ox:662,oy:489,mm:.3097,my:137.4/441}),q=55,row=(id,x,y,ts,st='')=>ts.forEach((t,i)=>F.cap(id,x+i*55.1,y,q,q,t,st[i]||'L'));
 F.lab(147,104,'ATEM Micro Panel',4.4,null,'#e3e6e5');const n=['1','2','3','4','5','6','7','8','9','10'];
 row('macro',370,152,['MACRO']);row('keyon',425,152,['ON','ON','ON','ON'],'RRLR');row('next',370,207,['BKGD','KEY 1','KEY 2','KEY 3','KEY 4'],'LLYLY');n.forEach((t,i)=>{F.cap('pgm',95+i*55.1,296,q,q,t,i==3?'R':'L',{h:4});F.cap('pvw',95+i*55.1,387,q,q,t,i==2?'G':'L',{h:4})});
 row('shift',700.5,296,['SHIFT']);row('prev',700.5,387,['PREV\nTRANS']);row('me',752,152,['M/E 1','M/E 2','M/E 3','M/E 4'],'LY');row('ttype',807,241,['DIP','DVE','STING']);row('ttype',807,296,['MIX','WIPE']);row('arm',917.5,296,['ARM']);row('cut',807,387,['CUT']);row('auto',917.5,387,['AUTO'],'R');
 row('dtie',1173,241,['DSK 1\nTIE','DSK 2\nTIE'],'LY');row('dcut',1173,332,['DSK 1\nCUT','DSK 2\nCUT'],'R');row('dauto',1173,387,['DSK 1\nAUTO','DSK 2\nAUTO']);
 /* low-profile fader: slot, lights and a slider cap */
 const f=new T.Group;f.add(A.rb(29.6,82,.5,2.4,P.key,.1));k.put(f,A.rb(2.6,72,.2,1.2,P.pit,.05),5.4,0,.5);for(let i=0;i<14;i++)k.put(f,A.bx(6.2,.55,.12,i>5?A.glow('#f4f7f6'):P.dark),-7.8,33.4-i*5.17,.52);F.mm('fader',f,1045.5,279.5,{zoom:7});
 const s=new T.Group,nub=new T.Group;s.add(nub);k.put(nub,A.rb(9.8,17.6,5.5,1.6,P.key,1),0,0,1);k.put(nub,A.rb(8.6,5,2.4,.8,P.black,.5),0,5.6,5.4).rotation.x=-.18;k.put(nub,A.rb(8.6,5,2.4,.8,P.black,.5),0,-5.6,5.4).rotation.x=.18;k.put(nub,A.bx(8,.5,.1,P.dark),0,0,6.6);
 const h=F.mm('fader',s,1063,279,{zoom:7});h.userData.nub=nub;h.userData.h=26;
 const B=A.sheet([0,-D/2+4.6],[38,-D/2+1.8],{ox:662,oy:725,mm:.3097,rear:1});micro(k,A,B,681)};

const microCam=(k,A)=>{const P=A.pal,W=145.3,D=256.5,top=lid(A,W,D,21.7,56.7,11,7,10,7.5,14,5,12);A.feet([-1,1].flatMap(i=>[[i*46,D/2-32,20,10],[i*46,-D/2+28,20,10]]),2.4);
 const Z=d=>D/2-d,sx=(y,z)=>W/2-10+7.6*(y-2.2)/(top(D/2-z)-9);for(const i of [-1,1])A.grille([[Z(149),8],[Z(239.6),8],[Z(219.5),41],[Z(136),29.5]],sx,i,15,2.6,.5);
 const F=A.sheet([21.7,D/2],[56.7,-D/2],{ox:560,oy:925,mm:.2805,my:Math.hypot(D,35)/925});
 [257,318,379,440,537,598,659,720].forEach((y,i)=>F.cap('sel',390,y,60,60,String(i+1),i==0?'R':i==4?'G':'W',{h:3.6}));
 ccu(k,A,F,0,{inset:new k.T.MeshLambertMaterial({color:new k.T.Color('#141618').convertSRGBToLinear()}),n:1,red:1,f:'6.8',b:'00',lean:0});
 const B=A.sheet([0,-D/2+11.7],[54,-D/2+4],{ox:662,oy:0,mm:.2805,rear:1});B.g.children;const y=-(17.5/.2805);micro(k,A,B,y)};

const camPanel=(k,A)=>{const {D:F0,face}=desk(k,A,0),Z=d=>194.5-d,P=A.pal,T=k.T,F=A.sheet([36.6,Z(25)],[59.8,Z(279)],{ox:603.5,oy:889,mm:.2805});
 const inset=new T.MeshLambertMaterial({color:new T.Color('#0f1012').convertSRGBToLinear()});
 [[-1.5,'4.5','0.0'],[-.5,'3.2','0.0'],[.5,'3.8','0.0'],[1.5,'4.3','0.0']].forEach(([i,f,b],n)=>ccu(k,A,F,i*355,{inset,n:n+1,red:n==1,f,b,low:1}));
 const C=face({ox:0,oy:0,mm:1});for(let i=0;i<4;i++){const x=(i-1.5)*99.6;[-27,-9,9,27].forEach(d=>C.key('soft',x+d,-92.5,12.4,5.4,'','K',{icon:soft}));[-31.8,-10.6,10.6,31.8].forEach(d=>C.knob('sknob',x+d,-13,10.6,12));
  C.lcd('lcd',x,-56,75.9,50,900,(g,w,h)=>ATEMMENU.draw(g,w,h,{t:'page',tabs:null,soft:[i?null:{n:'PANEL\nSETTINGS'},{n:'CAMERA\nSETTINGS'},i?null:{n:'BANK A',on:1},i?null:{n:'RECALL ALL'}],sub:'CAMERA CONTROL',title:'Camera '+(i+1),n:1,kn:[{n:'CAMERA',v:'Camera '+(i+1)},{n:'CAMERA TYPE',v:'Generic'},null,null]}));
  if(i<3)C.mm(null,A.rb(2,60,1.4,.9,P.nickel,.6),x+49.8,-54)}};

/* ================= texts and models of the Micro panels and the Camera Control Panel ================= */
const microRear={bt:{n:'Bluetooth button',g:'rear',what:'Starts pairing with a Mac or Windows computer. Switch the battery on first.',use:'Then choose the panel in the Bluetooth settings of the computer.',p:[7,8]},btled:{n:'Bluetooth light',g:'rear',what:'Flashes blue when the panel is ready to pair.',p:[7]},usb:{n:'USB-C port',label:'USB',g:'rear',what:'Connects the panel to the computer that runs ATEM Software Control. It also charges the battery and gives access to ATEM Setup.',use:'The easiest way to start: one cable, no pairing.',p:[7]},bat:{n:'Battery switch',label:'BATTERY OFF, ON',g:'rear',what:'Turns on the built-in battery, so the panel works over Bluetooth without a cable.',p:[7,8]}};
const a=adv(1,1),pick=(...i)=>Object.fromEntries(i.map(x=>[x,{...a[x]}])),mp=pick('pgm','pvw','shift','me','cut','auto','fader','ttype','arm','prev','next','keyon','macro','dtie','dcut','dauto');
const up=(id,o)=>Object.assign(mp[id],o);
up('pgm',{what:'Puts a source on air the moment you press it. While you hold MACRO, these ten buttons run macros.',pos:[['Red','This source is on air'],['Blinking red','A shifted source is on air'],['Blue','Macro mode']],warn:'Double-press does nothing here, because it would show the wrong source on air for a moment.',p:[15,16]});
up('pvw',{p:[16]});up('shift',{n:'Shift button',what:'Gives the program and preview rows a second set of sources.',pos:[['Hold','Shows the shifted sources'],['With MACRO','Shows macros 11 to 20']],use:'A double-press on a preview button does the same.',p:[15,16]});
up('me',{what:'Choose which mix effects row of the switcher the panel controls. It works with ATEM switchers from 1 to 4 M/E.',p:[14]});up('cut',{use:undefined,p:[16]});up('auto',{what:'Runs the selected transition at the rate set in ATEM Software Control. The button is red while the transition runs.',use:undefined,p:[16]});
up('fader',{n:'Fader',what:'A low slider that runs the transition by hand, at your own speed. The lights beside it show the progress.',use:undefined,p:[14,17]});up('ttype',{what:'Choose how AUTO and the fader change the picture. The selected button lights up.',pos:undefined,use:'Set the details of each type in ATEM Software Control.',p:[16]});up('arm',{p:[16]});
up('prev',{what:'Lets you rehearse a mix, dip, wipe or DVE transition with the fader. It then runs on the preview output only.',use:undefined,p:[16]});up('next',{p:[15]});up('keyon',{p:[15]});
up('macro',{what:'Hold it to turn the program row into ten macro buttons, lit blue. Then press the macro you want.',pos:[['Green','A macro is running; press to stop it'],['Blinking yellow','The macro waits for you; press to continue']],use:'Hold SHIFT as well for macros 11 to 20.',p:[15,18,19]});up('dtie',{p:[17]});up('dcut',{p:[17]});up('dauto',{what:'Fades the downstream key on or off air at the rate set in ATEM Software Control.',p:[17]});
const setup=(cam)=>({title:'ATEM Setup',intro:'The panel has no screen. You change its settings on a computer with the ATEM Setup program, over USB.',tabs:[{n:'Control panel',p:cam?[76,77]:[20,21],items:[{n:'Switcher to control',what:'Choose your switcher model, so the list shows the right number of inputs.',p:cam?76:20},{n:'Button mapping',what:cam?'Choose the camera for each of the eight camera buttons. Press save to keep the changes.':'Choose the source for each button, also for the shifted set, and the button colors. Press save to keep the changes.',p:cam?77:[20,21]}]},
 {n:'Setup',p:cam?[77,78]:21,items:[{n:'Name',what:'Gives the panel a name, useful if you have more than one.',p:cam?77:21},{n:'Software version',what:'Shows the version in the panel.',p:cam?77:21},...(cam?[]:[{n:'Transition style',what:'Chooses how the two rows work.',opts:'Program/preview (default), A/B direct',p:21}]),{n:'Button brightness',what:'Dims or brightens the buttons'+(cam?', lights and displays':'')+'.',p:cam?78:21},...(cam?[{n:'Master black',what:'Disable it to lock the black level, while the iris still works.',opts:'Enabled, disabled',p:78}]:[{n:'Factory reset',what:'Returns the panel to its original settings, after you confirm.',p:21}])]}]});
const camMenu={title:'LCD menus',intro:'Each of the four camera sections has its own LCD. The panel settings are on the left one.',tabs:[
 {n:'Home',p:[81,87],items:[{n:'Camera',what:'Turn the knob to choose the camera for this section. The name is red while it is on air.',p:87},{n:'Bank',what:'Switches all four sections between two sets of cameras, A and B.',opts:'A, B; hold the button to turn banks off',p:[81,82]},{n:'Recall all',what:'When on, one scene file button recalls that scene file on all four sections.',warn:'It also changes the camera that is on air. Turn it off again before you go live.',p:[81,88]}]},
 {n:'Settings',p:[79,82],items:[{n:'DHCP',what:'On: the panel gets its address from the network. Off: type the address on the next pages.',p:79},{n:'Panel IP address, subnet mask, gateway',what:'The fixed network settings of the panel. Press save changes at the end.',p:79},{n:'Switcher IP address',what:'Tells the panel where to find the switcher.',p:[79,80]},{n:'Auxiliary select',what:'Chooses the auxiliary output that shows the camera when you press PREVIEW.',p:[82,92]},{n:'Master black',what:'Turn it off to lock the black level.',opts:'On, off',p:83},{n:'Brightness',what:'Sets the brightness of the buttons, lights and LCDs.',p:83}]},
 {n:'Camera settings',p:[83,84],items:[{n:'Auto focus and focus',what:'Focuses automatically or by hand on lenses with electronic focus.',warn:'Some lenses have a switch that must be on auto focus.',p:83},{n:'Zoom',what:'Zooms a compatible lens with electronic zoom.',p:83},{n:'Shutter',what:'Sets the shutter speed, like the buttons on the panel.',p:83},{n:'Detail',what:'Sharpens the picture in the camera.',p:83},{n:'Contrast',what:'Sets the distance between the darkest and lightest parts.',p:84},{n:'Pivot',what:'Moves the middle point of the contrast.',p:84},{n:'Hue',what:'Rotates all colors. The normal setting is 180 degrees.',p:84},{n:'Saturation',what:'Sets the amount of color.',p:84},{n:'Lum mix',what:'At 100, you can change the color balance without changing the brightness.',p:84},{n:'Tint',what:'Adds green or magenta.',p:84}]}]};
const cmText={sel:{n:'Camera buttons',label:'1 to 8',g:'cam',what:'Choose which camera you control.',pos:[['White','Selected'],['Red','On air'],['Green','On preview']],use:'Several buttons can be red at once, for example with a picture in picture. You can change the camera of each button in ATEM Setup.',p:[68]},...ccuText(0),...microRear};
const rest=adv(1,1),cpText={...ccuText(1),lcd:{n:'LCD screens',g:'sys',what:'One screen for each camera section. It shows the camera name, the camera number and the settings.',use:'The name is red while that camera is on air. Panel settings are on the left screen.',p:[80,81,87]},soft:{n:'Soft buttons above the LCD',g:'sys',what:'Choose the option that the LCD shows directly below each button, such as settings, bank or recall all.',p:[79,81,88]},sknob:{n:'Knobs below the LCD',g:'sys',what:'Change the value that the LCD shows directly above each knob. On the home screen, the left knob chooses the camera.',p:[79,83,87]},
 iec:rest.iec,dc:rest.dc,eth:{n:'Ethernet ports',g:'rear',what:'Connect the panel to the switcher, directly or through a network. The second port passes the connection on, for example to an ATEM Advanced Panel.',p:[9,10,79]},usb:{n:'USB-C port',label:'USB-C',g:'rear',what:'Appears in the drawing of the rear panel. This manual does not explain it for this panel.',p:[9]}};

const model=(id,title,intro,X,U,build,menus,views,gaps,o={})=>{X.groups=G;ATEM.texts[id]=X;ATEM.def(id,{family:id,U,title,intro,manual:MAN,sources:SRC,floor:0,center:[0,1,0],dist:22,views,menus,ids:Object.keys(X).filter(i=>i!='groups'),build,gaps,...o})};
const SHAPE='The manual gives no size. The shape and size come from the maker\'s photos and drawings of the top, side and rear. The underside is not shown there, so it is plain here.';
{const U=12/410;model('panel-micro','ATEM Micro Panel','Small panel with a slider fader, battery and Bluetooth, for ATEM Software Control.',{...mp,...microRear},U,microPanel,setup(0),{panel:{n:'Panel',az:0,el:66,d:18.5,t:[0,.8,0]},over:{n:'Whole unit',az:-26,el:36,d:20,t:[0,.6,0]},side:{n:'Side',az:90,el:3,d:15,t:[0,.6,0]},rear:{n:'Connections',az:180,el:10,d:19,t:[0,.6,-1.5]}},[SHAPE,'The manual does not explain the M/E buttons and the ON buttons in detail for this panel.'])}
{const U=9/256.5;model('panel-micro-camera','ATEM Micro Camera Panel','Controls the picture of up to eight Blackmagic cameras, one at a time, through ATEM Software Control.',cmText,U,microCam,setup(1),{panel:{n:'Panel',az:0,el:74,d:21.5,t:[0,1.2,.1]},over:{n:'Whole unit',az:-32,el:34,d:20,t:[0,1.2,0]},iris:{n:'Joystick',az:-25,el:40,d:10,t:[.4,1.6,1.8]},side:{n:'Side',az:90,el:3,d:18,t:[0,1.4,0]},rear:{n:'Connections',az:180,el:10,d:12,t:[0,1,-4]}},[SHAPE,'The manual does not explain the CC, D EXT, EXT, NETWORK, ALARM and CABLE items or the side knob for this panel.'])}
const dv={panel:{n:'Panel',az:0,el:62,d:23.5,t:[0,1.6,.1]},over:{n:'Whole unit',az:-28,el:30,d:26,t:[0,1.5,0]},lcd:{n:'LCD',az:0,el:44,d:11,t:[0,2.8,-4.2]},side:{n:'Side',az:90,el:2,d:25,t:[0,1.8,0]},rear:{n:'Connections',az:180,el:8,d:21,t:[0,1.7,-4]}};
model('panel-camera-control','ATEM Camera Control Panel','Four camera control units in one panel, to set exposure and color of Blackmagic cameras.',cpText,12/430,camPanel,camMenu,{...dv,iris:{n:'One camera section',az:-18,el:44,d:10,t:[-4,1.5,1]}},[SHAPE,'The manual does not explain the NETWORK, ALARM and CABLE lights or the USB-C port.']);
model('panel-10','ATEM 1 M/E Advanced Panel 10','Full control panel with 10 source buttons per row, name displays, LCD, joystick and T-bar.',adv(1,1),12/430,panel10,advMenu(1,1),dv,[SHAPE,'The manual does not explain BORDER, SUPER SOURCE, AUDIO, the button without a label or the USB-C port.']);
const V=(W,D,U)=>{const w=W*U,z=-D/2*U;return {panel:{n:'Panel',az:0,el:58,d:w*1.62+D*U*.15,t:[0,1,.1]},over:{n:'Whole unit',az:-26,el:32,d:w*1.7,t:[0,1,0]},lcd:{n:'LCD',az:0,el:42,d:w*.95,t:[0,1.7,z+1]},mix:{n:'Transitions',az:0,el:58,d:9.5,t:[w*.28,.8,D*U*.12]},side:{n:'Side',az:90,el:2,d:W*U/2+D*U*2.1,t:[0,1.1,0]},rear:{n:'Connections',az:180,el:8,d:w*1.25,t:[0,1,z]}}};
for(const [id,t,g,me,W,D,i] of [['panel-1me-20','ATEM 1 M/E Advanced Panel 20',2,1,721.4,317.5,'Wide panel with 20 source buttons per row and two LCD screens.'],['panel-1me-30','ATEM 1 M/E Advanced Panel 30',3,1,919.5,317.5,'Wide panel with 30 source buttons per row and three LCD screens.'],
 ['panel-2me-20','ATEM 2 M/E Advanced Panel 20',2,2,724.9,482.6,'Two mix effects sections, 20 source buttons per row and a set of HyperDeck buttons.'],['panel-2me-30','ATEM 2 M/E Advanced Panel 30',3,2,922,482.6,'Two mix effects sections, 30 source buttons per row and three LCD screens.'],['panel-2me-40','ATEM 2 M/E Advanced Panel 40',4,2,1110,482.6,'Two mix effects sections, 40 source buttons per row and four LCD screens.'],
 ['panel-4me-40','ATEM 4 M/E Advanced Panel 40',4,4,1110,754.9,'The largest ATEM panel: four mix effects sections, four T-bars and 40 source buttons per row.']]){const U=(g>3?14:g>2?13:12)/W;model(id,t,i,adv(g,me),U,wide(g,me,W,D),advMenu(g,me),V(W,D,U),[SHAPE,...(me==4?['The spacing of the four rows was worked out from the maker\'s photo, because there is no square-on drawing of this model.']:g>2||me==1?['The button spacing comes from the manual\'s drawing of the 2 M/E Advanced Panel 20, checked against photos of this model.']:[]),'The manual does not explain BORDER, SUPER SOURCE, AUDIO, the button without a label or the USB-C port.'])}
}

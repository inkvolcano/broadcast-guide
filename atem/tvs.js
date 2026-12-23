/* ATEM Television Studio HD8, HD8 ISO and 4K8. Pages refer to the June 2026 manual; PDF page = printed page. */
{
const MAN={name:'ATEM Television Studio manual (PDF)',date:'June 2026',size:'2,494 pages in 13 languages',url:'https://documents.blackmagicdesign.com/UserManuals/ATEM_Television_Studio_HD_Manual.pdf',offset:0};
const X={groups:[
 {id:'mix',n:'Program, preview and source rows',zoom:9},{id:'trans',n:'Transitions',zoom:8},{id:'keys',n:'Keyers and fade to black',zoom:8},
 {id:'sys',n:'System control and LCD',zoom:8},{id:'talk',n:'Talkback and call',zoom:7},{id:'audio',n:'Audio mixer',zoom:9},
 {id:'aux',n:'Aux selection',zoom:7},{id:'rec',n:'Stream and record',zoom:7},
 {id:'rv',n:'Rear: video',zoom:7},{id:'ra',n:'Rear: audio and talkback',zoom:7},{id:'rd',n:'Rear: power, data and sync',zoom:7}],
 pgm:{n:'Program row',g:'mix',what:'Puts a source on air the moment you press it. The lit red button is the source viewers see now.',pos:[['Red','This source is on air'],['Blinking red','A shifted source is on air']],use:'For a planned change, pick the source on the preview row first and then use CUT, AUTO or the fader bar.',warn:'There is no safety step here: a press on this row goes straight to air.',p:[12,25]},
 pvw:{n:'Preview row',g:'mix',what:'Lines up the source that goes to air with the next transition. It does not change the program output.',pos:[['Green','This source is next'],['Blinking green','A shifted source is next'],['Double-press','Picks the shifted source']],use:'After a transition the two rows swap: the old program source is now on preview.',p:[13,14,25]},
 src:{n:'Source select row',g:'mix',what:'Assigns sources to keyers and auxiliary outputs. With MACRO on, the same ten buttons run macros.',pos:[['Lit','The source now selected'],['Blinking','A shifted source'],['Green','A protected source: program, preview, clean feed 1 or 2'],['Blue','Macro mode: each button runs one macro slot']],p:[25,28]},
 names:{n:'Source name displays',g:'mix',what:'Show the name of the source above each button. Press SHIFT and the names change to the second set, so you can reach up to 20 sources.',use:'You edit the names of external inputs in the settings of ATEM Software Control. Names of internal sources are fixed.',p:[24]},
 shift:{n:'Shift buttons',label:'SHIFT',g:'mix',what:'Give the program, preview and source rows, their labels and the transition types a second set of functions.',pos:[['Hold one','Shows the shifted sources'],['Press both together','Shows the protected sources: program, preview, clean feed 1 and 2']],use:'A quick double-press on a preview, source select or transition type button does the same as SHIFT.',warn:'Double-press does not work on the program row, because the wrong source would briefly go on air.',p:[24,25]},
 prev:{n:'Preview transition',label:'PREV TRANS',g:'trans',what:'Lets you rehearse a transition. It then runs on the preview output only, while program stays unchanged.',use:'Press it, move the fader bar as often as you like, then press it again to switch rehearsal off.',warn:'A tied downstream key is ignored while this is on.',p:[27,114,129]},
 cut:{n:'Cut',label:'CUT',g:'trans',what:'Swaps program and preview at once, whichever transition type is selected.',use:'Keys that you selected for the next transition, and tied downstream keys, change with it.',p:[26,100]},
 auto:{n:'Auto',label:'AUTO',g:'trans',what:'Runs the selected transition at its set rate. The button is red while the transition runs, and the lights beside the fader show how far it is.',use:'Each transition type remembers its own rate.',p:[26,102]},
 fader:{n:'Fader bar (T-bar)',g:'trans',what:'Runs the transition by hand, at your own speed. The lights beside it show the progress.',use:'Move it all the way from one end to the other. The next move, in either direction, starts a new transition.',warn:'A stinger cannot be done with the fader bar; use AUTO.',p:[26,108,113]},
 ttype:{n:'Transition type buttons',label:'DIP, DVE, STING, MIX, WIPE',g:'trans',what:'Choose how AUTO and the fader bar change the picture. The button lights up and the LCD opens the settings for that type.',pos:[['MIX','Gradual dissolve from one source to the other'],['DIP','Dissolve through a third source, such as white or a sponsor logo'],['WIPE','One picture replaces the other along a shape'],['DVE','Pushes or squeezes the picture away'],['STING','Plays an animation from a media player over the change']],warn:'DVE is not available while an upstream key is using the DVE.',p:[27,104,105,106,108,109]},
 arm:{n:'Arm',label:'ARM',g:'trans',what:'Makes the HyperDeck that is on preview start playing when you press CUT or AUTO.',pos:[['Press','Only for the next transition'],['Double-press','Stays on; the button lights green']],warn:'Any pre-roll set for the HyperDeck is ignored while ARM is on.',p:[27]},
 next:{n:'Next transition buttons',label:'BKGD, KEY 1 to KEY 4',g:'keys',what:'Choose what the next transition changes: the background, one or more upstream keys, or both.',pos:[['Press one','Selects it and clears the others'],['Press several together','Selects them all'],['Double-press BKGD','Selects all upstream keys that are on air now']],use:'Look at the preview output: it shows what program will look like afterwards.',p:[27,127,128]},
 keyon:{n:'Key on air buttons',label:'ON',g:'keys',what:'Show which upstream keys are on air. Press one to cut that key on or off straight away.',p:[27,127]},
 macro:{n:'Macro',label:'MACRO',g:'keys',what:'Turns the source select row into ten macro buttons, lit blue. A macro repeats a recorded series of switcher actions.',use:'For slots above ten, change the macro group in the macro settings on the LCD. The button flashes green while a macro runs.',p:[28,158]},
 dtie:{n:'Downstream key tie',label:'DSK 1 TIE, DSK 2 TIE',g:'keys',what:'Links a downstream key to the main transition, so it goes on or off air together with the next one. The key also appears on preview.',warn:'You cannot preview the tied key with PREV TRANS.',p:[29,129]},
 dcut:{n:'Downstream key cut',label:'DSK 1 CUT, DSK 2 CUT',g:'keys',what:'Puts the downstream key on or off air at once. It is lit while the key is on air.',p:[29,129]},
 dauto:{n:'Downstream key auto',label:'DSK 1 AUTO, DSK 2 AUTO',g:'keys',what:'Fades the downstream key on or off air at the DSK rate from the LCD menu.',p:[29,129]},
 ftb:{n:'Fade to black',label:'FTB',g:'keys',what:'Fades the whole program output to black, with every layer on it. The button then flashes red until you press it again to fade back up.',use:'Set AFV to on in the FTB menu if the sound must fade out too.',warn:'You cannot preview a fade to black.',p:[29]},
 lcd:{n:'LCD screen',g:'sys',what:'Shows the menu for the button you last pressed. The dots under the menu name show how many pages it has.',use:'Change values with the four buttons above and the four knobs below. Move between pages with the arrows or the number keys.',p:[17]},
 soft:{n:'Soft buttons above the LCD',g:'sys',what:'Choose the option that the LCD shows directly below each button.',p:[17,18]},
 sknob:{n:'Knobs below the LCD',g:'sys',what:'Change the value that the LCD shows directly above each knob, such as a rate, a source or a level.',p:[17,18]},
 home:{n:'Home',label:'HOME',g:'sys',what:'Returns to the first screen, with the inputs, the transition rates, network settings, software version and saved profiles.',p:[19]},
 settings:{n:'Settings',label:'SETTINGS',g:'sys',what:'Opens the panel settings, HyperDeck setup and button mapping.',use:'The full list of pages is under Menus below.',p:[19,20]},
 keyers:{n:'Keyers',label:'KEYERS',g:'sys',what:'Opens the settings of the upstream keys. The right arrow continues to the downstream keys.',p:[117,118]},
 arrows:{n:'Left and right arrows',label:'◁ ▷',g:'sys',what:'Go to the previous or next page of the current menu.',p:[17,18]},
 stype:{n:'Transition menu buttons',label:'MIX, WIPE, DVE, STINGER, DIP',g:'sys',what:'Open the settings for each transition type on the LCD, such as rate, pattern and source.',p:[7,17]},
 sftb:{n:'Fade to black menu',label:'FTB',g:'sys',what:'Opens the settings for fade to black: the rate, and AFV to fade the sound with the picture.',p:[29]},
 mp:{n:'Media players',label:'MEDIA PLAYERS',g:'sys',what:'Chooses the still or clip that each media player shows, and plays clips. HyperDeck playback control is in the same menu.',use:'Pick a player with a soft button and a clip with the knob. Press the right arrow for the clip transport controls.',p:[99,165]},
 border:{n:'Border',label:'BORDER',g:'sys',what:'Opens the border settings, used for the edge around a DVE key such as a picture in picture.',p:[17,126]},
 color:{n:'Color',label:'COLOR',g:'sys',what:'Sets the hue, saturation and luminance of the two color generators.',use:'The deepest colors are at 50% luminance.',p:[98]},
 stalk:{n:'Talk menu',label:'TALK',g:'sys',what:'Opens the levels for the headset, control out and studio out.',use:'The headset has an extra sidetone and mic gain setting.',p:[22,23]},
 smacro:{n:'Macro menu',label:'MACRO',g:'sys',what:'Records, stops, loops and picks macros on the LCD, without a computer.',use:'While you record, a red border appears around the LCD.',p:[157,158]},
 ss:{n:'SuperSource',label:'SUPER SOURCE',g:'sys',what:'Opens the SuperSource settings, which place up to four sources over a background as one picture.',use:'Pick a preset layout on the second page and press apply preset, then adjust each box.',p:[63]},
 cam:{n:'Camera control',label:'CAMERA CONTROL',g:'sys',what:'Opens the settings for connected cameras. Turn the camera knob to choose a camera.',p:[33,148]},
 saudio:{n:'Audio menu',label:'AUDIO',g:'sys',what:'Opens the audio settings, including levels for the headset, control and studio outputs.',p:[22]},
 saux:{n:'Aux menu',label:'AUX',g:'sys',what:'Chooses the source for each auxiliary output, including ones without a dedicated button such as color bars and clean feeds.',p:[36]},
 pad:{n:'Number keys',label:'0 to 9, ENTER, RESET',g:'sys',what:'Jump to a menu page, or type a value such as a transition time.',use:'To type a value, press the knob of that setting first, type the number and press ENTER.',p:[17,18]},
 call:{n:'Call',label:'CALL',g:'talk',what:'Hold it to flash the tally light on every connected camera. It draws the operators\' attention, for example just before you go live.',p:[21]},
 pmix:{n:'Program mix',label:'PGM MIX',g:'talk',what:'Lets you listen to the program sound on the headset or the control room speakers.',use:'Switch on CANS or SPKR to choose where you hear it.',p:[21]},
 dim:{n:'Dim',label:'DIM',g:'talk',what:'Lowers the program sound for a moment without moving its level. Press again to return to the set level.',p:[22]},
 mute:{n:'Mute',label:'MUTE',g:'talk',what:'Silences the program mix you are listening to, without changing its level.',p:[22]},
 cans:{n:'Headset on',label:'CANS',g:'talk',what:'Turns on the sound in the headset on the 5 pin talkback connector.',p:[22]},
 spkr:{n:'Speakers on',label:'SPKR',g:'talk',what:'Turns on the control out connection at the back, for the speakers in the control room.',p:[22]},
 talk:{n:'Talk',label:'TALK',g:'talk',what:'Opens your headset microphone.',pos:[['Double-press','The microphone stays on until you double-press again']],p:[22]},
 studio:{n:'Studio',label:'STUDIO',g:'talk',what:'Sends sound to the studio out connection, for example a speaker for the presenter.',pos:[['Hold','You are heard while you hold it'],['Double-press','Stays on']],use:'Press TALK first.',p:[22]},
 adisp:{n:'Audio displays',g:'audio',what:'Show the name, level meter and settings of each channel. What they show follows the mode you choose with the buttons on the right.',p:[31]},
 aknob:{n:'Channel knobs',g:'audio',what:'Change the setting shown above them, one for each channel. In LEVEL mode, turn right to make that input louder.',p:[31]},
 aon:{n:'On button',g:'audio',what:'A soft button for the option on the display. In LEVEL mode it steps a channel through on, off and audio follows video.',pos:[['Red','In LEVEL or PAN mode: this input is on air']],p:[31]},
 solo:{n:'Solo',label:'SOLO',g:'audio',what:'Lets you listen to this channel alone. A headset icon appears on its display.',p:[32]},
 sel:{n:'Select',label:'SEL',g:'audio',what:'Selects the channel that EQ, gate and the other processors work on.',p:[32,33]},
 amode:{n:'Audio mode buttons',label:'LEVEL, PAN, EQ, EXP, COMP, LIM, GATE, CAM',g:'audio',what:'Choose what the ten channel knobs and displays control.',pos:[['LEVEL','Level of each channel; with ALT, the gain'],['PAN','Left and right position'],['EQ','Equalizer; press again for the high pass and low pass filters'],['EXP','Expander'],['COMP','Compressor'],['LIM','Limiter'],['GATE','Lowers or silences sound below a set level'],['CAM','Camera control; press again for the next of three pages']],p:[32,33]},
 mstr:{n:'Master',label:'MSTR',g:'audio',what:'Shows the levels of the outputs: master, headset, control and studio.',p:[34]},
 alt:{n:'Alt',label:'ALT',g:'audio',what:'Shows the second function of the current mode. In LEVEL mode that is the input gain.',p:[34]},
 bank:{n:'Bank buttons',label:'<BNK, BNK>',g:'audio',what:'Move the ten channel strips to the previous or next group of ten inputs.',p:[34]},
 auxsrc:{n:'Aux source buttons',label:'1 to 8, PGM, M/V PVW',g:'aux',what:'Send an input, program, multiview or preview to the selected auxiliary output.',pos:[['M/V PVW white','Multiview is selected'],['M/V PVW green','Preview is selected']],use:'The change on the output is a clean switch, so you can also cut between sources there.',p:[36]},
 auxsel:{n:'Aux output buttons',label:'AUX 1, AUX 2',g:'aux',what:'Choose which auxiliary output the buttons on the left control.',p:[16,36]},
 grab:{n:'Grab still',label:'GRAB STILL',g:'rec',what:'Captures the picture that is on air and adds it to the media pool, ready to load in a media player.',p:[37]},
 recb:{n:'Record',label:'REC',g:'rec',what:'Starts recording the program to a USB disk, or to internal storage if it is fitted.',warn:'With an interlaced video standard such as 1080i60 you can record or stream, not both.',p:[37]},
 sw:{n:'Switch disk',label:'SWITCH',g:'rec',what:'Changes the recording to the other USB disk when two are connected.',p:[37,75]},
 stop:{n:'Stop recording',label:'STOP',g:'rec',what:'Ends the recording.',p:[37]},
 onair:{n:'On air (streaming)',label:'ON AIR',g:'rec',what:'Starts the live stream. The switcher needs a network connection, and you choose the streaming service in ATEM Software Control first.',p:[37]},
 off:{n:'Stop streaming',label:'OFF',g:'rec',what:'Ends the live stream.',p:[37]},
 joy:{n:'Joystick',g:'sys',what:'Sizes and positions keys, DVEs and SuperSource boxes, or moves a remote camera head (VISCA).',pos:[['Push','Moves left, right, up and down; on a camera, pan and tilt'],['Twist','Changes the size; on a camera, zoom']],use:'You can reverse the tilt direction in the camera control page of the settings menu.',p:[63,148,149]},
 iec:{n:'Mains power',g:'rd',what:'Takes a standard IEC power cable. The displays and buttons light up as soon as it has power.',p:[9]},
 dc:{n:'DC power input',label:'12-30V 6A',g:'rd',what:'Runs the switcher from an external 12 V battery instead of the mains.',p:[9,11]},
 ref:{n:'Reference in and out',label:'REF IN, REF OUT',g:'rd',what:'Two BNC connectors that appear in the manual\'s drawings. This manual does not explain how to use them.',p:[10,11]},
 tc:{n:'Timecode in and out',label:'TIMECODE IN, TIMECODE OUT',g:'rd',what:'Two BNC connectors that appear in the manual\'s drawings. The manual describes the built-in timecode generator, but not these connectors.',p:[10,11,78]},
 madi:{n:'MADI in and out',label:'MADI IN, MADI OUT',g:'ra',what:'Carry many digital audio channels over one coaxial cable. The input adds 16 stereo channels to the audio mixer.',spec:[['Connector','BNC, 75 ohm cable, up to 100 m'],['Input','Channels 1 to 32, 24 bit, 48 kHz'],['Output','Sound of the SDI inputs, media players, program mix and more']],p:[11,83]},
 usb:{n:'USB-C ports',label:'USB A, USB B',g:'rd',what:'Connect disks for recording, a computer for webcam output and updates, or a phone for streaming over mobile data.',use:'Also works with a USB hub or MultiDock 10G for several disks.',warn:'Set to USB digital audio, the built-in audio mixer switches off when it detects sound coming back from a USB audio mixer.',p:[35,38,53,134]},
 remote:{n:'Remote (RS-422)',label:'REMOTE',g:'rd',what:'Controls remote camera heads with VISCA, or works with older GVG100 editing equipment.',spec:[['Connector','RJ12'],['Pins 1 to 6','TX+, TX-, GND, GND, RX-, RX+'],['Speed with VISCA','9600 or 38400 baud']],use:'Set the port in the serial port page of the settings menu first.',p:[20,58,148,179]},
 tbrj:{n:'Talkback (RJ45)',label:'TALKBACK',g:'ra',what:'Links the engineering and production talkback to another intercom system. It is not a network port.',spec:[['Pins 1 to 4','Eng TX+, Eng TX-, Prod TX+, Prod RX+'],['Pins 5 to 8','Prod RX-, Prod TX-, Eng RX+, Eng RX-']],p:[178]},
 eth:{n:'Ethernet ports',label:'ETHERNET',g:'rd',what:'Connect the switcher to a network for ATEM Software Control, control panels, HyperDecks, streaming and Blackmagic Cloud.',use:'The switcher gets its address automatically (DHCP). You can set a fixed address in the network menu.',p:[15,37,75]},
 sdiin:{n:'SDI inputs 1 to 8',label:'SDI INPUTS',g:'rv',what:'Connect cameras and other sources. Each input converts the format and synchronizes the picture to the switcher.',p:[10]},
 sdiout:{n:'SDI outputs 1 to 8',label:'SDI OUTPUTS',g:'rv',what:'Send picture back to the cameras. Camera control and tally travel along in the same signal.',use:'Connect one to the camera\'s program input and give the camera the same number as its switcher input.',p:[55,91]},
 auxo:{n:'Auxiliary outputs',label:'AUX 1, AUX 2',g:'rv',what:'Send any source you choose, such as an input, program, a clean feed or a media player.',use:'Choose the source with the aux buttons, the AUX menu or ATEM Software Control.',p:[9,36,61]},
 pgmo:{n:'Program output',label:'PROGRAM',g:'rv',what:'Sends the finished program, for example to a recorder.',p:[6,10]},
 mvo:{n:'Multiview outputs',label:'MULTIVIEW',g:'rv',what:'Show preview, program and all sources on one screen, over SDI or HDMI. You can set up to 16 views.',warn:'Do not use them for a camera: camera control is not sent on the multiview outputs.',p:[10,43,91]},
 ctlo:{n:'Control out',label:'CONTROL OUT',g:'ra',what:'Feeds the speakers in the control room. Turn it on with SPKR.',spec:[['Connector','1/4 inch TRS, left and right']],p:[22,83]},
 stuo:{n:'Studio out',label:'STUDIO OUT',g:'ra',what:'Feeds a speaker in the studio, so the presenter can hear you. Turn it on with STUDIO.',spec:[['Connector','1/4 inch TRS, left and right']],p:[22,83]},
 rca:{n:'Stereo input',label:'STEREO IN',g:'ra',what:'Takes stereo sound from a player or other source into the audio mixer.',spec:[['Connector','RCA, left and right']],p:[11]},
 xlr:{n:'Analog audio inputs',label:'ANALOG AUDIO IN CH 1, CH 2',g:'ra',what:'Take analog sound, such as a microphone, into the audio mixer.',spec:[['Connector','XLR']],p:[11]},
 tbx:{n:'Talkback headset',label:'TALKBACK',g:'ra',what:'Connects your intercom headset, for talking with the camera operators.',spec:[['Connector','5 pin XLR'],['Pins','1 mic common, 2 mic signal, 3 ground, 4 left, 5 right'],['Microphone','Dynamic; an electret microphone needs an adapter with bias power']],p:[21,179]}
};
ATEM.family('tvs',X);

const menu=joy=>({title:'LCD menus',intro:'What the buttons around the LCD open. Settings with several pages say which page the manual gives.',tabs:[
 {n:'Home',p:19,items:[
  {n:'Network',what:'Shows the IP address. Turn DHCP off to type a fixed address with the knobs, then press save changes.',opts:'DHCP on, DHCP off with a manual address',warn:'With a fixed address, use the same subnet as your other devices.',p:[15,19]},
  {n:'About',what:'Shows the software version.',p:19},
  {n:'Profiles',what:'Saves your panel settings and macros, so each operator can load their own.',p:19},
  {n:'Auto rate',what:'The time AUTO takes. Press the knob, type a value and press ENTER.',p:[18,26]}]},
 {n:'Settings',p:[19,20],what:'Press SETTINGS and use the arrows or number keys.',items:[
  {n:'Switcher video standard',what:'The resolution and frame rate the switcher works in.',warn:'Changing it erases the stills and clips in the media pool.',p:19},
  {n:'Multiview video standard',what:'Lets the multiview run at a lower frame rate, so more monitors can show it. Available from 1080p25 up.',p:19},
  {n:'Brightness',at:'page 4',what:'Sets how bright the buttons, labels and screens are. Useful in a dark control room.',p:[19,21]},
  {n:'Switcher timecode',what:'Runs the time of day by default. You can reset it to zero or type a start value.',p:20},
  {n:'Switching mode',at:'page 6',what:'Chooses how the two rows work.',opts:'Program preview (default), A/B direct',p:[18,20]},
  ...(joy?[{n:'Fade to black',what:'Turns the FTB button on or off, so nobody presses it by accident.',p:20}]:[]),
  {n:'Serial port',at:'page 8',what:'Sets what the REMOTE connector is used for. Press detect to find connected VISCA cameras.',opts:'None, VISCA, GVG; 9600 or 38400 baud',p:[20,58,149]},
  ...(joy?[{n:'Camera control',what:'Sets the tilt direction of the joystick and the output for camera monitoring.',opts:'Normal, inverted',p:[20,148]}]:[]),
  {n:'Language',what:'Sets the language of the switcher.',opts:'English, German, Spanish, French, Italian, Japanese, Korean, Polish, Portuguese, Russian, Turkish, Ukrainian, simplified Chinese',p:20},
  {n:'Format media',what:'Erases and prepares the internal storage or a USB disk for recording. Hold format for three seconds.',opts:'Mac OS Extended, exFAT',warn:'Formatting erases everything on the disk.',p:[20,39]},
  {n:'Startup state',what:'Saves the current settings, so the switcher starts with them each time. You can clear it again.',p:20},
  {n:'HyperDecks',what:'Links up to ten HyperDeck recorders: input, IP address, auto roll and frame offset.',use:'',p:[20,160]},
  {n:'Button mapping',what:'Decides which source sits on which button, and the color of the button and its label.',p:20}]},
 {n:'Transitions',p:[99,104],items:[
  {n:'Mix',what:'Rate only: how long the dissolve takes, in seconds and frames.',p:104},
  {n:'Dip',what:'Rate, and the source it dips through.',opts:'Usually a color generator or media player',p:[105,106]},
  {n:'Wipe',what:'Pattern, rate, direction, symmetry, position, softness, and the border with its source.',p:[106,107]},
  {n:'DVE',what:'Pattern, direction and rate of the push or squeeze. The effect option turns it into a graphic wipe.',opts:'Push, squeeze',p:[109,110,111]},
  {n:'Stinger',what:'Media player to use, clip duration, trigger point, mix rate and pre-roll.',warn:'The trigger point plus the mix rate cannot be longer than the clip duration.',p:[108,109]},
  {n:'Fade to black',what:'Rate, and AFV to fade the sound together with the picture.',p:29}]},
 {n:'Keyers',p:115,what:'A key places one picture over another. Four upstream keys belong to the transition area; two downstream keys sit on top of everything.',items:[
  {n:'Key type',what:'How the switcher decides which part is transparent.',opts:'Luma, chroma, pattern, DVE',p:[115,117]},
  {n:'Fill source and key source',what:'Fill is the picture you see; key is the picture that cuts the hole. For a luma key, choose the same source for both.',p:[115,117]},
  {n:'Luma settings',what:'Clip sets where the key cuts, gain softens the edge, and you can mask or invert it.',warn:'Turn on pre multiplied for graphics made in Photoshop.',p:[116,117,118]},
  {n:'Chroma sample',what:'Move the box over a typical part of the green screen to sample its color. Preview chroma shows the result.',use:'',p:[119,120]},
  {n:'Chroma adjustments',what:'Foreground, background and key edge clean up the key; spill and flare suppression remove the green glow.',p:121},
  {n:'Pattern',what:'Cuts the fill in one of 18 shapes. Set size, position, symmetry and softness.',p:[122,123]},
  {n:'DVE',what:'Makes a picture in picture box with position, size, border and shadow.',p:[124,126]},
  {n:'Downstream key 1 and 2',what:'Always a luma key. Choose DSK 1 or DSK 2 with the soft buttons, then the fill and key source.',p:118}]},
 {n:'Media and macros',p:[98,99],items:[
  {n:'Media players',what:'Choose a still or clip for each player. Clips have play, loop and step controls on the next page.',p:99},
  {n:'HyperDeck control',what:'Pick a HyperDeck and a clip, then play, jog, shuttle or record from the switcher.',p:[165,166]},
  {n:'Color',what:'Hue, saturation and luminance for color 1 and color 2.',p:98},
  {n:'Macro',what:'Pick a slot, press record, perform the actions and press stop. Add pause puts a wait between steps.',p:[157,158]},
  {n:'SuperSource',what:'Preset layouts, then position, size and crop for each box.',p:63}]},
 {n:'Outputs and sound',p:[22,36],items:[
  {n:'Aux',what:'The source for each auxiliary output. This is the way to reach clean feeds and color bars.',p:36},
  {n:'Headset',what:'Level, program mix, production and engineering talkback, sidetone and mic gain.',p:[22,23]},
  {n:'Control out and studio out',at:'pages 3 and 4',what:'Level, program mix, and production and engineering talkback for the speakers.',p:23}]}
]});

/* 584 x 376 x 161 mm (23 x 14.8 x 6.35 in, the maker's dimension drawing); 1 mm = 12/584 units.
   Deck positions: drawing on manual page 16. Console: the maker's square-on photo. Rear: the maker's connection drawing. */
const U=12/584;
const build=joy=>(k,A)=>{
 const P=A.pal,Z=d=>188-d,yt=d=>42.8+d*.082,T=k.T;
 /* lower body with its sloped front and side facets, and the deck plate */
 const lp=(x1,x2,zr,zm,zf,y)=>A.sub([[x1,zr],[-x1,zr],[-x2,zm],[-x2,zf],[x2,zf],[x2,zm]].map(([x,z])=>[x,typeof y=='function'?y(188-z):y,z]),10,0);
 A.add(A.skin([lp(266,266,Z(337),Z(336),Z(54),3),lp(266,284,Z(337),Z(279),Z(15),d=>yt(d)-5)],P.body,1));
 const dk=(i,h)=>A.loop(-292+i,292-i,Z(355)+i,188-i,14-i,(x,z)=>yt(188-z)+h);
 A.add(A.skin([dk(3,-6.5),dk(.4,-5),dk(0,-3),dk(.5,-.8),dk(1.6,0)],P.lip));A.add(A.skin([dk(1.8,-1),dk(1.8,.06)],P.body));
 const sx=(y,z)=>266+18*(y-3)/(yt(188-z)-8);for(const i of [-1,1])A.grille([[Z(181),14],[Z(315),14],[Z(283),49],[Z(159),49]],sx,i,11,6.4,1.8);
 A.feet([[-222,Z(68),40,18],[222,Z(68),40,18],[-222,Z(296),16,10],[222,Z(296),16,10]],3);
 A.add(A.rb(200,40,8,3,P.body),0,yt(300)-3,Z(312)).rotation.x=-Math.PI/2+.08;
 /* console */
 const C=A.sheet([72,Z(277)],[160.5,Z(353)],{ox:607,oy:183,mm:.602,my:.637}),cn=new T.Group;cn.scale.setScalar(U);C.g.add(cn);
 const cl=(i,lo,h)=>A.loop(-292+i,292-i,-116.6+i,-lo-i,16,h),sh=new T.Group;sh.rotation.x=Math.PI/2;cn.add(sh);
 sh.add(A.skin([cl(6,35,-33),cl(3,31,-32),cl(1,2,-7)],P.silver));sh.add(A.skin([cl(1.2,1.5,-7),cl(0,0,-5.5),cl(0,0,-1.2),cl(1.2,0,0)],P.body));
 const B=A.sheet([73,Z(330)],[143,Z(374)],{ox:0,oy:0,rear:1});B.mm(null,A.rb(548,64,3,10,P.black),0,-41);[-268,-179,-89,0,89,179,268].forEach(x=>B.mm(null,A.screw(2.4),x,-68,{},3));
 if(joy)B.mm(null,A.rb(44,56,10,8,P.black,3),-206,-40,{},2);
 /* deck */
 const F=A.sheet([42.8,188],[71.9,Z(355)],{ox:298.2,oy:560.7,mm:1.529}),xs=[144,155.2,166.4,177.6,188.7,199.8,211,222.2,233.4,244.5],q=11.1;
 F.row('cap','src',xs,467.5,q,q,'','LLLLLLYLLL'.split(''));F.row('cap','pgm',xs,513.5,q,q,'',['R','L']);F.row('cap','pvw',xs,531.2,q,q,'','LLLLLGLLLL'.split(''));
 F.cap('shift',262.6,467.5,q,q,'SHIFT');F.cap('shift',262.6,513.5,q,q,'SHIFT');F.cap('prev',262.6,531.2,q,q,'PREV\nTRANS');
 const nm=['Camera\n1','Camera\n2','Camera\n3','Camera\n4','Camera\n5','Camera\n6','Camera\n7','Camera\n8','Media\nPlayer 1','Media\nPlayer 2'];
 F.lcd('names',194.2,490,111,24.4,1400,(g,w,h)=>{g.fillStyle='#141d33';g.fillRect(0,0,w,h);g.fillStyle='#050608';g.fillRect(0,h*.49,w,h*.02);g.font=`600 ${h*.115}px "Barlow Semi Condensed",Arial`;g.textAlign='center';nm.forEach((t,i)=>[.2,.7].forEach((y,r)=>{g.fillStyle=i>7?'#19b5a5':r&&!i?'#f0262c':r&&i==5?'#2fdc3a':'#e6eaf2';t.split('\n').forEach((l,j)=>g.fillText(l,(i+.5)*w/10,h*(y+j*.135)));if(i){g.fillStyle='#47506a';g.fillRect(i*w/10,h*(y-.11),1.5,h*.3)}}))});
 F.lcd('adisp',194.2,404,111,24.8,1400,(g,w,h)=>{g.fillStyle='#1a2238';g.fillRect(0,0,w,h);const f=(s,n)=>{g.font=`${n||600} ${h*s}px "Barlow Semi Condensed",Arial`};['Cam1','Cam2','Cam3','Cam4','Cam5','Cam6','Cam7','Cam8','MP1','MP2'].forEach((t,i)=>{const x=i*w/10,W=w/10;g.fillStyle='#0c1120';g.fillRect(x,0,W-2,h*.19);g.fillStyle='#fff';g.textAlign='left';f(.1);g.fillText(t,x+6,h*.1);g.fillStyle='#a9b2c4';f(.07);g.fillText('A1/2',x+6,h*.17);g.fillStyle=[0,3,4,5,6,7].includes(i)?'#e2202b':i==1?'#66708a':'#d8a61f';g.fillRect(x+3,h*.2,W-8,h*.025);g.textAlign='center';g.fillStyle='#e6eaf2';f(.085);g.fillText('Level',x+W/2,h*.34);const v=[.45,0,.7,.8,.75,.7,.9,.55,.5,.4][i];for(let c=0;c<2;c++)for(let j=0;j<14;j++){const on=j/14<v-c*.12;g.fillStyle=on?(j>11?'#e2202b':j>8?'#e8c21a':'#25c033'):'#323b52';g.fillRect(x+W*(.36+c*.16),h*(.8-j*.028),W*.12,h*.02)}g.fillStyle='#59637c';f(.06);g.fillText('AFV    ON',x+W/2,h*.93)})});
 const on=(c)=>(g,w,h)=>{g.fillStyle='#191b1c';g.fillRect(0,0,w,h);g.strokeStyle=c;g.lineWidth=h*.09;g.beginPath();const r=h*.17;g.arc(w*.36,h/2,r,Math.PI/2,Math.PI*1.5);g.arc(w*.64,h/2,r,-Math.PI/2,Math.PI/2);g.closePath();g.stroke()};
 xs.forEach((x,i)=>{F.knob('aknob',x,425.4,11,13);F.key('aon',x,434.7,7.9,6.2,'','K',{icon:on([1,2,8,9].includes(i)?'#e6e9e8':'#e2202b')});F.key('solo',x,442.5,7.9,6.2,'SOLO',i==2?'W':'K');F.key('sel',x,450.4,7.9,6.2,'SEL')});
 F.grid('key','amode',[261.7,272.9],[395.8,403.7,411.6,419.4],7.9,6.2,[['LEVEL','PAN'],['EQ','EXP'],['COMP','LIM'],['GATE','CAM']]);
 F.key('mstr',261.7,442.5,7.9,6.2,'MSTR');F.key('alt',272.9,442.5,7.9,6.2,'ALT');F.key('bank',261.7,450.4,7.9,6.2,'<BNK');F.key('bank',272.9,450.4,7.9,6.2,'BNK>');
 const bx=[295,306.1,317.2,328.3,339.4];
 ['1','2','3','4','PGM'].forEach((t,i)=>{F.cap('auxsrc',bx[i],416.7,q,q,t,i==1?'Y':'L');F.cap('auxsrc',bx[i],427.8,q,q,['5','6','7','8','M/V\nPVW'][i])});F.cap('auxsel',357.8,416.7,q,q,'AUX 1');F.cap('auxsel',357.8,427.8,q,q,'AUX 2','Y');
 F.cap('grab',423.1,416.7,q,q,'GRAB\nSTILL');F.cap('recb',434.3,416.7,q,q,'REC','R');F.cap('sw',423.1,427.8,q,q,'SWITCH');F.cap('stop',434.3,427.8,q,q,'STOP');F.cap('onair',459.4,416.7,q,q,'ON AIR','R');F.cap('off',459.4,427.8,q,q,'OFF');F.fins(459.4,422.2,23,22);
 F.cap('macro',295,467.5,q,q,'MACRO');F.row('cap','keyon',bx.slice(1),467.5,q,q,'ON',['R','L','L','R']);F.row('cap','next',bx,478.5,q,q,['BKGD','KEY 1','KEY 2','KEY 3','KEY 4'],['Y','L']);
 F.row('cap','ttype',[317.3,328.4,339.4],502.3,q,q,['DIP','DVE','STING'],['L','Y','L']);F.row('cap','ttype',[317.3,328.4],513.5,q,q,['MIX','WIPE'],['L']);F.cap('arm',339.5,513.5,q,q,'ARM');
 F.cap('cut',317.2,531.2,q,q,'CUT');F.cap('auto',339.5,531.2,q,q,'AUTO','R');
 A.tbar(F,'fader',372.8,487.5,536,{pw:28.5,sx:4.9,gx:3.5,gw:44,len:53,ang:.72});
 F.cap('dtie',422.7,492,q,q,'DSK 1\nTIE');F.cap('dtie',433.9,492,q,q,'DSK 2\nTIE');F.cap('dcut',422.6,520.1,q,q,'DSK 1\nCUT','R');F.cap('dcut',433.7,520.1,q,q,'DSK 2\nCUT');F.cap('dauto',422.6,531.2,q,q,'DSK 1\nAUTO');F.cap('dauto',433.7,531.2,q,q,'DSK 2\nAUTO');F.cap('ftb',458.5,531.2,q,q,'FTB');F.fins(458.5,531.2,23,11.5);
 if(joy)F.lab(148,547.3,'ULTRA HD',3,null,'#b9bdbc');
 /* console controls */
 const kw=27,kh=13,ky=[50,74,97.5,121];
 [['call','CALL','pmix','PGM\nMIX'],['dim','DIM','mute','MUTE'],['cans','CANS','spkr','SPKR'],['talk','TALK','studio','STUDIO']].forEach((r,i)=>{C.key(r[0],234.5,ky[i],kw,kh,r[1],i==3?'W':'K');C.key(r[2],268,ky[i],kw,kh,r[3],i?'K':'W')});
 [['home:HOME','settings:SETTINGS','keyers:KEYERS','arrows:◁','arrows:▷'],['stype:MIX','stype:WIPE','stype:DVE','stype:STINGER','stype:DIP'],['sftb:FTB','mp:MEDIA\nPLAYERS','border:BORDER','color:COLOR','stalk:TALK'],['smacro:MACRO','ss:SUPER\nSOURCE','cam:CAMERA\nCONTROL','saudio:AUDIO','saux:AUX']].forEach((r,i)=>r.forEach((t,j)=>{const [id,l]=t.split(':');C.key(id,335.5+j*33.6,ky[i],kw,kh,l,i+j?'K':'W')}));
 C.grid('key','pad',[745,779,812.5],ky,kw,kh,[['1','2','3'],['4','5','6'],['7','8','9'],['ENTER','0','RESET']]);
 C.row('key','soft',[537,583,629,675],20.5,23,9,'','K',{icon:(g,w,h)=>{g.fillStyle='#191b1c';g.fillRect(0,0,w,h);g.fillStyle='#e9eceb';g.fillRect(w*.3,h*.38,w*.4,h*.24)}});
 C.lcd('lcd',606,85,187,97,1000,(g,w,h)=>{g.fillStyle='#131c33';g.fillRect(0,0,w,h);g.fillStyle='#1b2949';g.fillRect(0,h*.7,w,h*.3);const f=(s,n=600)=>g.font=`${n} ${h*s}px "Barlow Semi Condensed",Arial`;g.textAlign='center';['HOME','NETWORK','ABOUT','PROFILES'].forEach((t,i)=>{g.fillStyle=i?'#e6eaf2':'#ff8a1e';g.fillRect(i*w/4+4,0,w/4-8,h*.02);f(.06);g.fillText(t,(i+.5)*w/4,h*.12)});[['PREVIEW','Camera 6','#ffffff',.25],['PROGRAM','Camera 1','#f0262c',.75]].forEach(r=>{g.fillStyle='#8f9bb5';f(.05);g.fillText(r[0],w*r[3],h*.38);g.fillStyle=r[2];f(.12);g.fillText(r[1],w*r[3],h*.53)});[['1:20','AUTO RATE'],['1:10','DSK 1 RATE'],['2:15','DSK 2 RATE'],['0:12','FTB RATE']].forEach((r,i)=>{g.fillStyle='#fff';f(.085);g.fillText(r[0],(i+.5)*w/4,h*.86);g.fillStyle='#8f9bb5';f(.045);g.fillText(r[1],(i+.5)*w/4,h*.94)})});
 [536,582.5,629,675.5].forEach(x=>C.knob('sknob',x,150,15,17));
 if(joy)A.joy(C,'joy',949,95,{f:.8});
 /* rear: rows of the maker's connection drawing, 584 mm = 1322 px */
 const R=A.sheet([3,Z(337)],[70,Z(337)],{ox:661,oy:600,mm:.4417,rear:1}),L=(x,y,t,h=1.45)=>R.lab(x,y,t,h);
 R.mm(null,A.rb(528,58,3,2,P.black),661,526);const e={z:3},add=(fn,...a)=>{const g=R[fn](...a);g.position.z+=3*U;g.userData.z=1;return g};
 for(const fn of ['bnc','rj','usbc','hdmi','trs','rca','xlr','iec']){const f=R[fn];R[fn]=(...a)=>{const p=f(...a);p.position.z+=3*U;k.parts[a[0]].forEach(q=>{if(q.obj==p)q.z0=p.position.clone()});return p}}
 const lb=R.lab;R.lab=(...a)=>{const p=lb(...a);p.position.z+=3*U;return p};const ln=R.line;R.line=(...a)=>{const p=ln(...a);p.position.z+=3*U;return p};const mm=R.mm;
 R.iec('iec',106,528,{fuse:1});R.xlr('dc',172,529,4,{male:1,round:1});for(const [x,y] of [[150,506],[195,552]])mm(null,A.screw(2.4),x,y,{},3);R.lab(172,571,joy?'DC POWER':'12-30V 6A',1.45);
 for(const [id,x,a,b] of [['ref',225,'REF OUT','REF IN'],['tc',265,'TIMECODE OUT','TIMECODE IN'],['madi',305,'MADI OUT','MADI IN']]){R.bnc(id,x,500);R.bnc(id,x,546);R.lab(x,522.5,a,1.45);R.lab(x,571,b,1.45)}
 R.usbc('usb',347.5,509);R.usbc('usb',384,509);R.lab(347.5,520,'USB A',1.45);R.lab(384,520,'USB B',1.45);for(const x of [347.5,384])mm(null,A.cy(1.3,.6,A.glow('#3a3f41'),18),x,494,{},3);
 R.rj('remote',420,500).children[0].scale.multiplyScalar(.82);R.lab(420,520,'REMOTE',1.45);R.rj('tbrj',465,499);R.lab(465,520,'TALKBACK',1.45);
 [360.5,394,427,460].forEach(x=>R.rj('eth',x,545).children[0].scale.multiplyScalar(.93));R.brace(339,482,571,'ETHERNET',1.25,8);
 for(let i=0;i<8;i++){const x=516+i*40.1;R.bnc('sdiout',x,500);R.bnc('sdiin',x,546);R.lab(x-20,485,String(i+1),1.45);R.lab(x-20,531,String(i+1),1.45)}
 R.brace(496,815,522.5,joy?'SDI AUX OUTPUTS':'SDI OUTPUTS',1.25,15);R.brace(496,815,571,'SDI INPUTS',1.25,11);
 R.bnc('auxo',849,500);R.bnc('auxo',849,546);R.lab(849,522.5,joy?'AUX 9':'AUX 1',1.45);R.lab(849,571,joy?'AUX 10':'AUX 2',1.45);R.bnc('pgmo',889,500);R.lab(889,522.5,'PROGRAM',1.45);R.bnc('mvo',889,546);R.lab(889,571,'MULTIVIEW',1.45);R.hdmi('mvo',927,537,{rot:-Math.PI/2});R.lab(927,571,'MULTIVIEW',1.45);
 for(const [id,x,t] of [['ctlo',967,'CONTROL OUT'],['stuo',1009,'STUDIO OUT']]){R.trs(id,x,500);R.trs(id,x,543);R.lab(x-17,486,'L',1.45);R.lab(x-17,529,'R',1.45);R.lab(x,571,t,1.45)}
 R.rca('rca',1051,510,'#e8e9e6');R.rca('rca',1051,543,'#c81f25');R.lab(1036,498,'L',1.45);R.lab(1036,531,'R',1.45);R.lab(1051,571,'STEREO IN',1.45);
 R.xlr('xlr',1110,531);R.xlr('xlr',1165,531);R.xlr('tbx',1220,531,5);R.lab(1110,563,'CH 1',1.1);R.lab(1165,563,'CH 2',1.1);R.brace(1082,1192,571,'ANALOG AUDIO IN',1.25,14);R.lab(1220,571,'TALKBACK',1.45);
};
const ids=(joy)=>Object.keys(X).filter(i=>i!='groups'&&(joy||i!='joy'));
const views={panel:{n:'Panel',az:0,el:62,d:20,t:[0,1.6,-.2]},over:{n:'Whole unit',az:-28,el:32,d:23.5,t:[0,1.2,0]},lcd:{n:'LCD',az:0,el:42,d:9,t:[-.2,2.4,-2.6]},sound:{n:'Audio',az:0,el:66,d:9,t:[-2.7,1.3,.4]},side:{n:'Side',az:90,el:2,d:19,t:[0,1.4,0]},rear:{n:'Connections',az:180,el:10,d:17,t:[0,1.4,-3]}};
const SRC=[{n:'Maker\'s technical specifications: size, photos and connection drawings (used for the shape only)',url:'https://www.blackmagicdesign.com/products/atemtelevisionstudio/techspecs'}];
const base={family:'tvs',U,manual:MAN,sources:SRC,views,center:[0,1.4,0],dist:24,floor:0};
const gaps=['The manual shows REF, TIMECODE IN and TIMECODE OUT on its drawings but does not explain them.','It gives no size, weight or full connector specification.'];
ATEM.def('tvs-hd8',{...base,title:'ATEM Television Studio HD8',intro:'Live production switcher with a full control panel, 8 SDI inputs, audio mixer, streaming and recording.',ids:ids(0),menus:menu(0),build:build(0),gaps});
ATEM.def('tvs-hd8-iso',{...base,title:'ATEM Television Studio HD8 ISO',intro:'The HD8 panel, plus recording of every input and remote cameras over the network.',ids:ids(0),menus:menu(0),build:build(0),gaps:[...gaps,'The manual uses the same panel and connector drawings for the HD8 and the HD8 ISO.'],over:{
 recb:{what:'Starts recording the program to a USB disk or internal storage. This ISO model can also record every input as its own file, with a project for editing.',p:[37,135,141]},
 eth:{what:'Connect the switcher to a network for control, streaming and Blackmagic Cloud. On this ISO model, cameras can also come in over the network as a source.',use:'Choose the remote source for an input in the sources tab of ATEM Software Control.',p:[15,37,75,135,137]}}});
ATEM.def('tvs-4k8',{...base,title:'ATEM Television Studio 4K8',intro:'Ultra HD version of the panel switcher, with a joystick and 10 auxiliary outputs.',ids:ids(1),menus:menu(1),build:build(1),gaps,over:{
 sdiout:{n:'SDI aux outputs 1 to 8',label:'SDI AUX OUTPUTS',what:'Eight auxiliary outputs. Each can send any source, a camera return, or an input to a HyperDeck for separate recording.',use:'For a camera, connect one to its program input and give the camera the same number as its switcher input.',p:[9,61,91]},
 auxo:{label:'AUX 9, AUX 10',p:[9,36,61]},
 xlr:{p:[11,61]}}});
}

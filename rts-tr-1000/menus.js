/* Every TR-1000 menu item, for the setting list and for the working copy. go = menu/item. Options and defaults only where the manual (revision 02, 2026-05) names them. */
const TR_TABS=(()=>{const EV='Three switches: sound, light vibration, strong vibration. The A/C knob moves between them, the B/D knob turns one on or off.',EO='Sound, low vibration, high vibration: each on or off',OO='Off, On';return [
{n:'Beltpack: Key Assignments',p:99,items:[
 {go:'assign',n:'Key Assignments',what:'Choose who or what is on talk keys A to D. Press a key, turn a knob to scroll and press SEL/MENU to keep it. Choose ---- to clear a key. In keypanel mode the neighbouring key shows the type of assignment: hold it to change the type.',opts:'Conference mode: party lines. Keypanel mode: any type the intercom offers',p:[99,100]},
 {go:'assign',n:'Setup page',what:'Another set of assignments for the same keys, handy when people share a beltpack. In Key Assignments hold one knob, turn the other, then press SEL/MENU. The active page is green.',p:[88,100,101]}]},
{n:'Beltpack: Key Modes',p:101,items:['A','B','C','D'].map(q=>({go:'modes/key'+q,n:'Key '+q+'1',what:'How talk key '+q+' behaves. Latching: a tap turns it on or off, and holding it talks only while you hold. Momentary: on only while pressed.',opts:'Latching, Momentary, Always On, Always Off',p:101}))},
{n:'Beltpack: Key Backlight',p:102,what:'Light in the buttons. Off saves the battery and keeps the beltpack dark.',items:[
 {go:'backlight/talk',n:'Talk Active',what:'Color a talk key lights up in while you talk.',opts:'Red, White, Off (default)',p:102},
 {go:'backlight/nav',n:'Nav Active',what:'Color CLR/BACK, CALL and SEL/MENU light up in when you press them.',opts:'Red, White, Off (default)',p:103}]},
{n:'Beltpack: Flashlight',p:103,what:'The lamp on the connector end. Switch it on here first. After that a short press on the power button turns the light on and off.',items:[
 {go:'flash/en',n:'Enable',what:'Makes the flashlight available.',opts:OO,p:104},
 {go:'flash/color',n:'Color',what:'White gives the most light. Red spares your night vision. The lamp is on while you choose.',opts:'White, Red',p:105},
 {go:'flash/bright',n:'Brightness',what:'How bright the lamp is. The lamp is on while you change it.',opts:'In percent',p:[105,106]},
 {go:'flash/time',n:'Timeout',what:'Turns the light off by itself.',opts:'1, 2, 3, 4, 5 (default), 10, 15, 20, 25 or 30 minutes, or Disabled',p:106}]},
{n:'Beltpack: Alerts',p:106,what:'Sounds and vibrations.',items:[
 {go:'alerts/vol',n:'Alert Volume',what:'How loud the alert sounds are.',opts:'-30 to 0 (default -20)',p:107},
 {go:'alerts/call',n:'Call Events',what:'When someone calls you. '+EV,opts:EO,p:[107,108]},
 {go:'alerts/usb',n:'USB Events',what:'When a USB device is plugged in. '+EV,opts:EO,p:[108,109]},
 {go:'alerts/bt',n:'Bluetooth Events',what:'Bluetooth activity nearby. The icon table still says "Coming Soon!" for this one. '+EV,opts:EO,p:[92,109]},
 {go:'alerts/dect',n:'DECT Events',what:'When the wireless link connects, fails to register or drops out of range. '+EV,opts:EO,p:110},
 {go:'alerts/hw',n:'Hardware Events',what:'When the battery is full, the beltpack has started or it is shutting down. '+EV,opts:EO,p:[110,111]}]},
{n:'Beltpack: Display',p:111,items:[
 {go:'display/mode',n:'Display Mode',what:'Three fixed brightness levels to switch between.',opts:'Normal (72 %), Dim (26 %), Dark (0 %)',p:[112,113]},
 {go:'display/bright',n:'Brightness',what:'Brightness of the display mode you chose above. Each mode keeps its own value.',opts:'0 to 100 %, in steps of 2',p:113},
 {go:'display/saver',n:'Screen Saver',what:'Time without use before the screen saver starts.',opts:'Disabled, 5, 10, 20 or 30 Minutes, 1 Hour',p:114},
 {go:'display/off',n:'Dark Mode Timer',what:'Turns the display off when nothing is pressed for this long, for a dark theatre. Any key wakes it. The text calls it Display Off Timer.',opts:'Disabled (default), 5, 10, 15, 20, 30 or 45 seconds, 1, 2 or 5 minutes',p:[114,115]},
 {go:'display/lang',n:'Language',what:'Language of the menus.',opts:'The manual pictures Default and Français. It gives no full list',p:115},
 {go:'display/flip',n:'Screen Flip',what:'Turns the picture upside down, for wearing the pack the other way round. Keys and knobs keep their meaning.',opts:OO,p:[115,116]},
 {go:'display/banner',n:'Show ID Banner',what:'The line at the top of the home screen with the beltpack ID and the page number.',opts:'Off, On (default)',p:[116,117]},
 {go:'display/bcolor',n:'Banner Color',what:'B/D knob: background color of the banner. A/C knob: black or white letters.',p:117}]},
{n:'Audio: Headset',p:119,items:[
 {go:'headset/echo',n:'Hdst Echo Canceller',what:'Stops feedback between the microphone and the headset. Still an echo? Then it may come from someone else on the line.',opts:OO,p:[119,120]},
 {go:'headset/side',n:'Sidetone',what:'How loud you hear your own voice. XLR and 3.5 mm each have a value. You see the one for the microphone in use.',opts:'0 to 30 (default 10) or Disabled',p:120},
 {go:'headset/max',n:'Hdst Max Volume',what:'The headset can not go louder than this.',opts:'0 to 100 or Disabled',p:[120,121]},
 {go:'headset/min',n:'Hdst Min Volume',what:'The headset can not go softer than this, so you always hear something.',opts:'0 to 100 or Disabled',p:121}]},
{n:'Audio: Microphone',p:121,what:'The gain, noise gate and other lines follow the microphone chosen in Mic Select.',items:[
 {go:'mic/sel',n:'Mic Select',what:'Which microphone is in use. Plugging in or removing a headset can change it by itself.',opts:'XLR, 3.5mm, Embedded (the one inside the beltpack)',p:[122,123]},
 {go:'mic/gain',n:'Mic Gain',what:'Microphone level. Lower it when people hear you too loud or distorted, raise it when you are too soft.',opts:'-10 to +10 (default 0)',p:[123,124]},
 {go:'mic/gate',n:'Noise Gate',what:'Closes the microphone when the sound is softer than this level. While you set it, the line shows a level meter with blue arrows at the gate. Speak and set the arrows.',opts:'Disabled, -40 to 0. Default: XLR -30, 3.5 mm -24, Embedded -20',p:[124,125]},
 {go:'mic/hot',n:'Hot Mic',what:'Sends the microphone to the intercom all the time, whether a talk key is on or not.',opts:'Off (default), On',p:125},
 {go:'mic/agc',n:'Mic AGC Level',what:'Automatic gain: the level the beltpack steers your voice to. Softer speech is raised, louder speech is lowered.',opts:'Disabled, -40 to 0. The manual gives 6 as default, which is outside its own range',p:[125,126]},
 {go:'mic/nr',n:'Mic Noise Reduction',what:'Filters out hum, fans, wind and chatter. If vowels fade away in your voice, turn this off.',opts:OO,p:[126,192]},
 {go:'mic/type',n:'XLR Mic Type',what:'Type of microphone on the XLR connector. Only there when Mic Select is on XLR.',opts:'A automatic, E electret, D dynamic',p:[126,127]}]},
{n:'Audio: 3.5mm Aux',p:137,what:'Extra audio through the 3.5 mm socket.',items:[
 {go:'aux/mode',n:'Aux Mode',what:'What the 3.5 mm socket does.',opts:'Headset, Aux Input, Aux Output',p:[137,138]},
 {go:'aux/in',n:'Input Gain',what:'Level of the sound coming in. Raise it for a weak signal, lower it when it distorts.',opts:'-10 to 10 (default 0)',p:139},
 {go:'aux/out',n:'Output Gain',what:'Level of the sound going out.',opts:'-10 to 10 (default 0)',p:[139,140]},
 {go:'aux/stereo',n:'Aux Stereo Mix',what:'How left and right of the aux input are used. First set Aux Mode to Input.',opts:'Mono, Stereo, L/R Swap (default). The text also calls them Disabled and Enabled',p:[140,141]}]},
{n:'Audio: Speaker',p:127,items:[
 {go:'speaker/mode',n:'Speaker Mode',what:'Uses the built-in speaker and microphone, without a headset. Hidden unless Allow Speaker is on.',opts:OO,p:[128,129]},
 {go:'speaker/auto',n:'Auto Transfer',what:'Switches to the headset when you plug one in, and to the speaker when you pull it out.',opts:'Off (default), On',p:129},
 {go:'speaker/dim',n:'Speaker Dim',what:'Lowers the speaker while a microphone is on, against feedback and echo.',opts:'0 (default) to -19, or Disabled',p:[129,130]},
 {go:'speaker/hot',n:'Speaker Hot Key',what:'Lets you switch between headset and speaker: hold CLR/BACK and press the B/D knob.',opts:OO,p:130}]},
{n:'Audio: BT Levels',p:136,items:[{go:'btl/soon',n:'Bluetooth',what:'The beltpack shows "Coming Soon!" here.',p:[94,137]}]},
{n:'Audio: Mixer',p:131,what:'Which sound goes where. The A/C knob chooses the source, the B/D knob turns it on or off. More than one may be on.',items:[
 {go:'mixer/my',n:'My Sound',what:'What you hear, and where.',p:131},
 {go:'my/hsl',n:'Headset Left',what:'Sources in your left ear.',opts:'From Intercom (default), Aux In',p:132},
 {go:'my/hsr',n:'Headset Right',what:'Sources in your right ear.',opts:'From Intercom (default), Aux In',p:[132,133]},
 {go:'my/spk',n:'Speaker',what:'Sources on the built-in speaker.',opts:'From Intercom (default), Aux In',p:133},
 {go:'mixer/to',n:'To Intercom',what:'What you send to the intercom.',p:134},
 {go:'to/ic',n:'To Intercom sources',what:'Sources that go to the intercom.',opts:'Active Mic (default), Aux In',p:[134,135]},
 {go:'mixer/ext',n:'To External Devices',what:'What goes out of the 3.5 mm socket.',p:135},
 {go:'ext/aux',n:'Aux Output',what:'Sources that go to the aux output.',opts:'From Intercom, Active Mic',p:[135,136]}]},
{n:'Setup: Registration',p:142,items:[
 {go:'reg/reg',n:'Register?',what:'Links the beltpack to an AP-1000 access point. First put the access point in registration mode. Stay within 12 m (40 ft). When the system shows up, press SEL/MENU and choose Register, or Skip to look for the next system.',p:[58,59,143,144]},
 {go:'reg/active',n:'Active System',what:'The intercom system the beltpack is connected to. It does not change system by itself when you walk into another area.',p:143},
 {go:'reg/multi',n:'Third switch',what:'The picture of this menu shows a third line with a switch. The manual does not explain it.',p:143}]},
{n:'Setup: DECT',p:144,items:[
 {go:'dect/name',n:'Beltpack Name',what:'The name of this beltpack. The A/C knob moves to another character, the B/D knob changes it. Hold A/C to delete a character, hold B/D to insert one.',p:[145,146]},
 {go:'dect/tx',n:'TX Power',what:'Transmit power. You can only read it here. It is set in IPedit, on the DECT tab. Higher reaches further, lower saves the battery.',p:146}]},
{n:'Setup: Bluetooth',p:179,items:[{go:'bt/soon',n:'Bluetooth',what:'The manual only says "Coming soon!" here. The beltpack uses Bluetooth Low Energy to connect for its registration.',p:[27,179]}]},
{n:'Setup: Service',p:146,items:[
 {go:'service/tone',n:'Tone',what:'Sends a 500 Hz test tone, to check the sound path.',opts:OO,p:[147,148]},
 {go:'service/conf',n:'Conference Mode',what:'Party line use: everyone on the same line hears each other. You choose party lines on the beltpack. Relays and UPL resources only from AZedit.',opts:OO,p:148},
 {go:'service/demo',n:'Demo Mode',what:'Shows the beltpack at work without a system, for training. Only there when the beltpack is not connected.',opts:OO,p:149},
 {go:'service/fw',n:'Firmware Update',what:'Choose the part to update, then plug in a USB drive and press SEL/MENU.',p:[149,150]},
 {go:'service/ureset',n:'User Reset',what:'Most settings go back to standard. The link with the system stays. Hold SEL/MENU for 3 seconds. The beltpack does not restart.',p:[150,151]},
 {go:'service/freset',n:'Factory Reset',what:'Erases all your data and settings. Hold SEL/MENU for 3 seconds, then the beltpack restarts.',p:[151,152]},
 {go:'service/test',n:'Test Mode',what:'Checks every key, knob, light and the display. Hold CLR/BACK for 3 seconds to leave.',p:153},
 {go:'service/adv',n:'Advanced',what:'Log files, for service technicians.',p:154},
 {go:'logs/export',n:'Export Logs',what:'Copies the log files to a USB-C drive. After that you choose to keep them on the beltpack or delete them.',p:[154,155,156]},
 {go:'logs/del',n:'Delete Logs',what:'Removes the log files from the beltpack.',p:[156,157]},
 {go:'logs/save',n:'Save Log',what:'Keeps the current log.',p:[157,158]}]},
{n:'Setup: Status',p:162,what:'Only to read.',items:[
 {go:'batt/charge',n:'Charge State',what:'How full the battery is.',p:164},{go:'batt/time',n:'Time to Empty',what:'Estimated time left at the present use.',p:164},{go:'batt/temp',n:'Temperature',what:'Battery temperature now.',p:165},{go:'batt/mm',n:'Min / Max Temp',what:'Lowest and highest temperature of the battery.',p:[96,163,165]},
 {go:'conn/is',n:'Intercom Status',what:'How long you have been connected to the intercom. This should nearly match AP Status.',p:166},{go:'conn/id',n:'Intercom Drops',what:'How often the connection to the intercom was lost.',p:[96,167]},{go:'conn/as',n:'AP Status',what:'How long you have been connected to the access point.',p:167},{go:'conn/ad',n:'AP Drops',what:'How often the wireless link was lost. A rising number points to interference or bad range.',p:168},
 {go:'dst/id',n:'Beltpack ID',what:'The unique number of this beltpack. You need it in IPedit.',p:176},{go:'dst/cur',n:'Current AP',what:'The access point you are on now.',p:[176,177]},{go:'dst/home',n:'Home AP',what:'The access point this beltpack belongs to.',p:177},{go:'dst/rssi',n:'RSSI / FER',what:'Signal strength and share of bad frames. Green from -87 dBm and up, yellow from -88, red from -97. For errors: green up to 14 %, yellow from 15 %, red from 29 %.',p:[173,174,177]},{go:'dst/temp',n:'Temperature',what:'Temperature of the wireless module.',p:178},{go:'dst/mm',n:'Min / Max Temp',what:'Lowest and highest temperature of the wireless module.',p:[97,178]},
 {go:'ver/app',n:'Application',what:'Firmware version of the beltpack.',p:169},{go:'ver/dect',n:'DECT',what:'Version of the DECT module.',p:169},{go:'ver/bt',n:'Bluetooth',what:'Version of the Bluetooth part.',p:170},
 {go:'adv/survey',n:'Site Survey',what:'Walk round and look at the signal. The first page is your access point, the second lists all in range. Choose one there and press the B/D knob to make its white light blink.',p:[88,89,172,173]},{go:'adv/diag',n:'Diagnostics',what:'Technical details of the wireless module, for engineers.',p:174},{go:'adv/region',n:'Region',what:'The country setting that decides the allowed frequencies.',p:175},{go:'adv/enc',n:'Encryption',what:'The wireless link is always encrypted. You can not change this.',p:175},
 {go:'hw/sn',n:'Serial Number',what:'Serial number of this beltpack.',p:170},{go:'hw/main',n:'Main Board',what:'Version of the main board.',p:171},{go:'hw/disp',n:'Display Board',what:'Version of the display board.',p:171},{go:'hw/ant',n:'Antenna Board',what:'Version of the antenna board.',p:172}]},
{n:'Setup: Authentication',p:158,what:'A PIN code that locks the menu.',items:[
 {go:'auth/rpin',n:'Require PIN',what:'Asks for a PIN before the menu opens. First make a User PIN or Admin PIN.',opts:OO,p:[159,160]},
 {go:'auth/upin',n:'Set User PIN',what:'This code opens part of the menu. Press talk keys A to D in an order you choose.',opts:'1 to 8 key presses',p:[160,161]},
 {go:'auth/apin',n:'Set Admin PIN',what:'This code opens the whole menu.',opts:'1 to 8 key presses',p:161},
 {go:'auth/level',n:'User Level',what:'How much of the menu a user may change. The table at the back of the manual lists every item.',opts:'Admin, Restricted, Standard, Advanced',p:[161,162,218]}]},
{n:'Presets',p:182,what:'Keep your own settings and get them back, handy when people share a beltpack. A green name matches the settings now. Gold means something has changed since.',items:[
 {go:'presets/1',n:'Preset 1 to 4',what:'Press SEL/MENU on a preset for its four choices.',opts:'Rename, Load, Save, Reset',p:[182,183,184,185,186,187]}]},
{n:'Favorites',p:187,items:[{go:'favs',n:'Favorites',what:'Up to eight items: the ones you pinned (gold side) and the ones you use most (purple side). Hold SEL/MENU on any menu item to pin it.',p:[187,188,189]}]},
{n:'Intercom',p:179,items:[
 {go:'ic/allow',n:'Allow Mic Kill',what:'Lets a silent signal from someone else turn off your talk keys. It does nothing with Hot Mic on or with a key on Always On. It does not work with Clear-Com analog beltpacks.',opts:'On, Off. The text says off is the default',p:[179,180]},
 {go:'ic/kill',n:'Send Mic Kill',what:'Turns off the talk keys of everyone on the selected port. Hot Mic and Always On keys stay on.',p:[180,181]}]}]})();

/* Every TR-1800 menu item, for the setting list and for the working copy. go = menu/item. Options and defaults only where the manual (V04, 2023-12) names them. */
const RO_TABS=(()=>{const OO='Off (0), On (I)',PC='0 to 100 %';return [
{n:'Speaker settings',p:68,items:[
 {go:'speaker/aux',n:'Aux Input',what:'How loud you hear the sound that comes in on the AUX I/O socket.',opts:PC+' (default 50)',p:68},
 {go:'speaker/dim',n:'Aux Dim',what:'How far the aux sound drops when a talk or listen button is on, or when a call comes in on call waiting.',opts:PC+' (default 10)',p:69},
 {go:'speaker/limit',n:'Volume Limit',what:'The headphones can not go louder than this. Full output is 100 %.',opts:PC+' (default 100)',p:69},
 {go:'speaker/hs',n:'Headset Select',what:'Which socket your headset is on. With the wrong one chosen you hear nothing.',opts:'5-pin XLR or 3.5 mm',p:[70,109]}]},
{n:'Mic menu',p:70,items:[
 {go:'mic/gain',n:'Mic Gain',what:'Microphone level. Lower it when people hear you too loud, raise it when you are too soft. At 0 % nobody hears you.',opts:PC+' (default 30)',p:[70,110]},
 {go:'mic/side',n:'Sidetone',what:'How loud you hear your own voice in the headset.',opts:PC+' (default 50)',p:71},
 {go:'mic/gate',n:'Mic Noise Gate',what:'Sound softer than this level does not get through, so background noise stays out. At 0 % the gate is off and the microphone is always on.',opts:PC+' (default 14)',p:71},
 {go:'mic/hot',n:'Hot Mic',what:'On: your microphone always goes to the matrix, also with no talk button on. A red microphone then shows on the home screen.',opts:OO,p:[53,72]}]},
{n:'Brightness',p:72,items:[
 {go:'bright/led',n:'Talk/Listen LED',what:'Light in the talk and listen buttons.',opts:PC+' (default 20)',p:73},
 {go:'bright/front',n:'Front display brightness',what:'Brightness of the color display. At 0 % you can still see it when it is dark.',opts:PC+' (default 20)',p:[73,111]},
 {go:'bright/topd',n:'Top display brightness',what:'Brightness of the call waiting window.',opts:PC+' (default 20)',p:73},
 {go:'bright/time',n:'LCD Timeout',what:'Time without use before the color display goes blank.',opts:'5 to 180 seconds, or Inf. (never). Default 30 seconds',p:74},
 {go:'bright/tally',n:'Call Tally Talk',what:'The talk button and the name blink when someone calls. On: for 10 seconds. Endless: until the caller lets go or you answer.',opts:'Off (0), On (I, default), Indefinite (∞)',p:[61,74]},
 {go:'bright/flip',n:'Screen Flip',what:'Turns the picture upside down, so you can read it while the pack hangs on your belt.',opts:OO,p:75},
 {go:'bright/master',n:'Master Talk Switch',what:'Makes the volume knob one talk switch for all talk buttons you latched. Latched buttons wait in amber and turn red when you press the knob.',opts:'Off (0), talk while you press (I), press for on and again for off (II)',p:[75,76]},
 {go:'bright/excl',n:'Exclusive Key',what:'Of the buttons you mark here only one can be on at a time. Turning one on turns the other marked ones off.',opts:'Tap a button to mark it, tap again to undo',p:[76,77]},
 {go:'bright/dark',n:'Dark Mode Dim Switch',what:'In dark mode, tapping any button lights the active buttons dimly for 5 seconds, so you can see what is on.',opts:OO,p:77}]},
{n:'Alerts',p:77,what:'Sounds in your headset. All of them are on by default.',items:[
 {go:'alerts/batt',n:'Low Battery',what:'Three short tones, twice. Every 10 minutes below 10 %, every 5 minutes below 5 %, every minute below 2.5 %.',opts:OO,p:78},
 {go:'alerts/cw',n:'Call Waiting',what:'Four short tones when a call comes in on the call waiting window.',opts:OO,p:79},
 {go:'alerts/dect',n:'DECT Connection',what:'A short tone every 3 seconds while the beltpack is out of range.',opts:OO,p:79},
 {go:'alerts/matrix',n:'Matrix Connection',what:'A high and then a low tone every 3 seconds while there is no link to the matrix.',opts:OO,p:80},
 {go:'alerts/boot',n:'Dark Mode Boot',what:'In dark mode: low to high tone when the beltpack is ready, high to low when it has shut down.',opts:OO,p:[80,81]},
 {go:'alerts/click',n:'Key Clicks',what:'A click when you press MENU, SELECT, UP or DOWN.',opts:OO,p:81},
 {go:'alerts/level',n:'Alert Levels',what:'How loud all these alert sounds are.',opts:PC+' (default 50)',p:82}]},
{n:'Key Assignments',p:82,items:[
 {go:'assign',n:'Assign a button',what:'Choose who or what is on a button, without the AZedit software. Pick the column of the button, the type, the name and then the talk/listen option. Clear Entry at the bottom of the type list empties a button.',opts:'The types and names your intercom offers',p:[82,83]},
 {go:'assign/auto',n:'Talk/listen option',what:'Auto follow: listen to whoever is on the talk button. Auto listen: listen comes on with talk. Auto mute: listen goes off while you talk. Reciprocal: listen is always on. Table: listen to the source of an IFB. DIM: others who listen to the same person are turned down.',opts:'Talk+auto follow, listen, mute, reciprocal, table, Talk+DIM',p:[57,83]}]},
{n:'System',p:83,items:[
 {go:'sys/setup',n:'System Setup (subscribe)',what:'Connects the beltpack to an access point. Do this the first time, and after a change of codec or home access point. Stay within 12 m.',opts:'System ID (default B2B), then PIN (default 0000)',p:[30,31,50,51,83]},
 {go:'sys/lang',n:'Set Language',what:'Language of the menus.',opts:'English, French, Spanish, Arabic, Mandarin, Russian, Portuguese, German, Italian, Polish',p:[84,85]},
 {go:'sys/survey',n:'Site Survey',what:'Shows how good the signal is where you stand. UP starts a log, DOWN stops it and copies it to a USB drive. Hold SELECT for 3 seconds to stay on this access point.',opts:'RSSI 0 to 216, QF 0 to 10. More is better',p:[85,86,130]},
 {go:'sys/diag',n:'Diagnostics',what:'Details of the connection. UP or DOWN switches to the enhanced screen, where SELECT pauses the picture.',opts:'Only to read',p:[86,87,130,131,132,133]},
 {go:'sys/update',n:'Software Update',what:'Loads new software, fonts or a start picture from a USB flash drive.',opts:'Application (.bin), Bootloader, Unicode Fonts (.kpf), Splash Image (.pnm, 320 x 240), DECT Module (.dct)',p:[88,89,122,123]},
 {go:'sys/alpha',n:'Alpha Size',what:'Length of the names on the display. The beltpack restarts after a change.',opts:'4 Chars, 4 Ch Talk+Listen, 6 Chars, 8 Chars, 8 Chars (Unicode)',p:89},
 {go:'sys/vers',n:'Versions',what:'Software versions in the beltpack.',opts:'App, Boot, DECT, Font',p:90},
 {go:'sys/test',n:'Test',what:'Only for the factory and for service. The manual does not describe it.',p:[57,83]}]},
{n:'Icon Help',p:90,items:[{go:'help',n:'Icon Help',what:'Explains the icons, one list per screen.',opts:'Home, Speaker, Brightness, Alerts, Key Assignments, System Setup',p:[90,91]}]},
{n:'Scroll List',p:91,items:[{go:'scroll',n:'Scroll List',what:'Call someone who is not on one of your buttons. Choose the type, then the name. The name goes to the call waiting window: hold REPLY to talk, press CLEAR to end. SELECT on the home screen is the short way in.',opts:'Pt-to-Pt, Party Line, IFB, Spcl List, Sys Relay, Camera ISO, UPL, IFSL',p:[59,60,61,91]}]}
]})();

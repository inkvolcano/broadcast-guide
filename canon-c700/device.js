/* Canon EOS C700 series guide. Controls: controls.js. Settings: menus.js, practice display: menu.html and lcd.js. Model: model.js. */
{const UM="https://gdlp01.c-wss.com/gds/0/0300033320/03/eosc700series-im11-en.pdf";
Guide({title:"Canon EOS C700 series",maker:"Canon",example:"film in slow motion",
 intro:"Cinema cameras that record 4K on CFast cards, with a control display on the side. One guide for the C700, C700 PL, C700 GS PL, C700 FF and C700 FF PL. Turn the model, tap a button, lamp or connector to read what it does, and try its display and menus.",
 manual:{url:UM,name:"EOS C700 series Instruction Manual (PDF)",date:"June 2020",page:p=>UM+"#page="+p},
 sources:[{n:"EOS C700 and C700 PL product page with photos, used only for the shape and colours",url:"https://asia.canon/en/pro-imaging/eos-c700-eos-c700-pl/main/product"},{n:"EOS C700 GS PL product page with photos, used only for the shape and colours",url:"https://asia.canon/en/business/eos-c700-gs-pl/main/product"}],
 dist:35,center:[0,2.2,0],floor:-7.6,
 views:{front:{n:"Front",az:38,el:14},left:{n:"Display side",az:90,el:3},rear:{n:"Rear",az:180,el:6},right:{n:"Card side",az:-90,el:3},top:{n:"Top",az:180,el:84},under:{n:"Underside",az:0,el:-80}},
 groups:[{id:"disp",n:"Control display",zoom:9},{id:"side",n:"Display side",zoom:9},{id:"media",n:"Card side",zoom:9},{id:"front",n:"Front and lens mount",zoom:9},{id:"rear",n:"Connectors",zoom:8},{id:"batt",n:"Battery adapter and module bay",zoom:9},{id:"top",n:"Top",zoom:9},{id:"under",n:"Underside",zoom:9},{id:"handle",n:"Handle and microphone holder",zoom:9}],
 extras:[{id:"pl",n:"PL lens mount",slot:"mount"},{id:"cap",n:"Body cap",slot:"mount"},{id:"kit",n:"Handle and microphone holder",on:true},{id:"open",n:"Open card covers"},{id:"ros",n:"Without terminal covers",on:true},{id:"bare",n:"Without battery adapter"},{id:"feet",n:"Rubber feet"}],
 tasks:[
 {
  "n": "Lower or raise the ISO or gain",
  "say": "less gain, more gain, iso, brighter, darker, noise, gain omlaag, minder gain, meer gain",
  "steps": [
   "On the HOME screen, press the screen button of ISO/GAIN.",
   "To change between ISO and gain, press OPTIONS and choose Select.",
   "Turn the SELECT dial to the value and press SET."
  ],
  "c": [
   "sb4",
   "select"
  ],
  "go": "cam|ISO/Gain: Select",
  "p": [
   77
  ]
 },
 {
  "n": "Change the ISO with the control dial",
  "say": "custom switch, dial, iso wheel, draaiknop",
  "steps": [
   "In System Setup, open CUSTOM Switch and choose position 1 or 2.",
   "Choose ISO/Gain and press SET.",
   "Close the menu, put the CUSTOM switch in that position and turn the control dial."
  ],
  "c": [
   "custom",
   "cdial"
  ],
  "go": "sys|CUSTOM Switch: 2",
  "p": [
   77
  ]
 },
 {
  "n": "Open or close the aperture by hand",
  "say": "iris, exposure, f-stop, diafragma, belichting",
  "steps": [
   "The iris Mode must be Manual. That is the setting from the factory.",
   "Set the CUSTOM switch to position 1 and turn the control dial. From the factory it changes the aperture.",
   "Some lenses need a switch on A first. See the table on page 79."
  ],
  "c": [
   "custom",
   "cdial"
  ],
  "go": "cam|Iris: Mode",
  "p": [
   77,
   79
  ]
 },
 {
  "n": "Film in bright sun with an open aperture",
  "say": "nd filter, too bright, overexposed, te licht, zon, grijsfilter",
  "steps": [
   "Press ND FILTER + until the picture is dark enough.",
   "If 6 stops is not enough, set Extended ND Range to On. Then you can go to 8 and 10 stops.",
   "If the colour changed, set the white balance again."
  ],
  "c": [
   "ndp",
   "ndm"
  ],
  "go": "cam|Extended ND Range",
  "p": [
   78
  ]
 },
 {
  "n": "Set the white balance",
  "say": "daylight, tungsten, color temperature, witbalans, kleurtemperatuur, wb",
  "steps": [
   "On the HOME screen, press the screen button of WB.",
   "Turn the SELECT dial to the white balance that fits the light and press SET.",
   "To measure a grey card or white object, choose Set A or Set B, press WB SET, fill the middle of the picture with the card and press OK.",
   "To change the colour temperature, press ADJUST."
  ],
  "c": [
   "sb6",
   "select"
  ],
  "go": "cam|White Balance: C. Temp. Increment",
  "p": [
   86,
   87,
   88
  ]
 },
 {
  "n": "Set the shutter speed or angle",
  "say": "shutter, motion blur, flicker, sluitertijd, sluiterhoek, knipperen",
  "steps": [
   "On the HOME screen, press the screen button of SHUTTER.",
   "Press OPTIONS, choose Mode and then Speed or Angle.",
   "Press BACK, turn the SELECT dial to the value and press SET."
  ],
  "c": [
   "sb3",
   "back",
   "select"
  ],
  "go": "cam|Shutter: Mode",
  "p": [
   75
  ]
 },
 {
  "n": "Film in slow motion",
  "say": "slow and fast motion, high frame rate, slowmotion, vertraagd",
  "steps": [
   "On the HOME screen, press the screen button of S&F FPS.",
   "Press ACTIVATE and choose On.",
   "Choose a shooting frame rate that is higher than the frame rate of the clip and press SET."
  ],
  "c": [
   "sb1",
   "select"
  ],
  "go": "rec|Slow & Fast Motion",
  "p": [
   68,
   69,
   70
  ]
 },
 {
  "n": "Record a small copy on the SD card",
  "say": "proxy, sub recording, offline editing, kopie, montage, sd kaart",
  "steps": [
   "Put a CFast card and an SD card in the camera.",
   "In Rec/Media Setup, open Sub Rec (XF-AVC) and set Recording Media to SD Card.",
   "Press REC. The main clip goes to the CFast card and the small copy to the SD card."
  ],
  "c": [
   "sdslot",
   "cfa",
   "rec"
  ],
  "go": "rec|Sub Rec (XF-AVC): Recording Media",
  "p": [
   71
  ]
 },
 {
  "n": "Start with a new card",
  "say": "format card, initialize, cfast, sd, geheugenkaart, formatteren",
  "steps": [
   "Open the cover and put the card in.",
   "In Rec/Media Setup, choose Initialize Media and then CFast A, CFast B or SD Card.",
   "Press both FORMAT buttons at the same time and then OK. Everything on the card is erased."
  ],
  "c": [
   "cfswa",
   "cfa",
   "cfb",
   "sdslot"
  ],
  "go": "rec|Initialize Media: CFast A",
  "p": [
   50,
   51
  ]
 },
 {
  "n": "Record on two cards at once",
  "say": "backup, double slot recording, twee kaarten, reservekopie",
  "steps": [
   "Put a CFast card in both slots.",
   "In Rec/Media Setup, open Double/Relay Rec and set Double Slot Rec to On. The same clip goes to both cards."
  ],
  "c": [
   "cfa",
   "cfb"
  ],
  "go": "rec|Double/Relay Rec: Double Slot Rec",
  "p": [
   52
  ]
 },
 {
  "n": "Go on with the second card when the first is full",
  "say": "relay recording, card full, kaart vol, doorgaan",
  "steps": [
   "Put a CFast card in both slots.",
   "In Rec/Media Setup, open Double/Relay Rec and set Relay Recording to On."
  ],
  "c": [
   "cfa",
   "cfb"
  ],
  "go": "rec|Double/Relay Rec: Relay Recording",
  "p": [
   52
  ]
 },
 {
  "n": "Choose the other card",
  "say": "slot select, card b, andere kaart, wisselen",
  "steps": [
   "Press SLOT SEL. while you are not recording. The lamp of the chosen slot turns green."
  ],
  "c": [
   "slotsel",
   "cflampa",
   "cflampb"
  ],
  "p": [
   52
  ]
 },
 {
  "n": "Connect a microphone with 48 V phantom power",
  "say": "xlr, condenser mic, 48v, no sound, microfoon, fantoomvoeding",
  "steps": [
   "Connect the microphone to INPUT 1 or INPUT 2.",
   "Set the audio input switch of that input to ANALOG.",
   "Then set the ANALOG switch to MIC+48V.",
   "Press ALT, then AUDIO and CH1/2 IN, and choose INPUT Terminals."
  ],
  "c": [
   "input1",
   "aud1",
   "ana1",
   "input2",
   "aud2",
   "ana2",
   "alt"
  ],
  "go": "audio|Audio Input: Select CH1/CH2 Input",
  "p": [
   110,
   111
  ]
 },
 {
  "n": "Set the sound level by hand",
  "say": "audio level, volume, too loud, too soft, geluid, niveau",
  "steps": [
   "Press ALT, then AUDIO and REC LEVEL, and choose the channel.",
   "Switch from A to M.",
   "Turn the SELECT dial and press SET. 50 is 0 dB.",
   "The meter should pass the -18 dB mark only now and then."
  ],
  "c": [
   "alt",
   "select"
  ],
  "p": [
   111,
   112
  ]
 },
 {
  "n": "Check whether the picture is sharp",
  "say": "focus, peaking, magnify, blurry, scherpstellen, onscherp",
  "steps": [
   "Press PEAKING to mark the sharp outlines on the monitor.",
   "Press MAGN. to enlarge the picture.",
   "Press the same buttons again to switch both off."
  ],
  "c": [
   "peak",
   "magn"
  ],
  "go": "assist|Peaking: MON.+HDMI Output",
  "p": [
   91,
   92
  ]
 },
 {
  "n": "Let the camera focus once",
  "say": "autofocus, one shot, af, automatisch scherpstellen",
  "steps": [
   "This works on the C700 and C700 FF only.",
   "Set the focus switch on the lens to AF. AF Mode must be One Shot, as from the factory.",
   "Hold ONE-SHOT AF until the frame on the monitor turns green."
  ],
  "c": [
   "osaf"
  ],
  "go": "cam|Focus: AF Mode",
  "p": [
   92,
   93
  ]
 },
 {
  "n": "Check that the camera stands level",
  "say": "horizon, tilt, roll, waterpas, scheef, recht zetten",
  "steps": [
   "Press ALT. The display shows Tilt and Roll.",
   "To make the present position the new zero, press CAM LVL and then both SET buttons at the same time."
  ],
  "c": [
   "alt"
  ],
  "go": "sys|Level Sensitivity",
  "p": [
   40
  ]
 },
 {
  "n": "See which parts are too bright",
  "say": "zebra, overexposed, blown highlights, overbelicht, te licht",
  "steps": [
   "In Assist. Functions, open Zebra.",
   "Set VIDEO Output, MON.+HDMI Output or both to On.",
   "At Select, choose Zebra 1, Zebra 2 or both, and set the level."
  ],
  "c": [
   "menu",
   "select"
  ],
  "go": "assist|Zebra: Select",
  "p": [
   99
  ]
 },
 {
  "n": "Run several cameras on one reference signal",
  "say": "genlock, sync, black burst, tri-level, multicamera, synchroniseren",
  "steps": [
   "Connect the reference signal to GENLOCK/SYNC OUT.",
   "In System Setup, open GENLOCK/SYNC OUT and set Terminal Function to Genlock Input.",
   "Wait about 10 seconds. The Gen. icon stays on when the camera follows the signal."
  ],
  "c": [
   "genlock"
  ],
  "go": "sys|GENLOCK/SYNC OUT: Terminal Function",
  "p": [
   106
  ]
 },
 {
  "n": "Take in time code from another device",
  "say": "ltc, timecode, sync audio, tijdcode",
  "steps": [
   "Press TC and then OPTIONS. Set Run to Free Run.",
   "Set TC In/Out to In.",
   "Connect the device to TIME CODE IN/OUT."
  ],
  "c": [
   "tc",
   "tcio"
  ],
  "go": "sys|Time Code: TC In/Out",
  "p": [
   101,
   106
  ]
 },
 {
  "n": "Show Canon Log in normal colours on the monitor",
  "say": "lut, flat picture, gray picture, log, kleuren, flets beeld",
  "steps": [
   "On the HOME screen, press COLOR and then LUT.",
   "Choose the connector your monitor is on and press SET.",
   "Choose the LUT, for example BT.709, and press SET."
  ],
  "c": [
   "sb5",
   "select"
  ],
  "go": "mon|LUT: HDMI",
  "p": [
   155
  ]
 },
 {
  "n": "Watch a clip again",
  "say": "playback, review, play, terugkijken, afspelen",
  "steps": [
   "Press PLAY. The last clip is ready, in pause.",
   "To choose another clip, press CLIP LIST and turn the SELECT dial.",
   "Press SET to play or pause. HOME goes back to shooting."
  ],
  "c": [
   "play",
   "sb6",
   "select",
   "home"
  ],
  "p": [
   141,
   142
  ]
 },
 {
  "n": "Give the USER screen your own buttons",
  "say": "user menu, assign function, own menu, functie toewijzen, eigen knoppen",
  "steps": [
   "Press USER and then SET. An orange frame appears.",
   "Turn the SELECT dial to the button you want to change and press SET.",
   "Choose the function and press SET."
  ],
  "c": [
   "user",
   "select"
  ],
  "p": [
   130
  ]
 },
 {
  "n": "Lock the buttons",
  "say": "key lock, accidental press, vergrendelen, blokkeren",
  "steps": [
   "Hold the lock button until the countdown on the display ends.",
   "To unlock, hold it again for about 3 seconds."
  ],
  "c": [
   "key"
  ],
  "go": "sys|Key Lock",
  "p": [
   56
  ]
 },
 {
  "n": "Adjust the black balance",
  "say": "abb, black level, zwartbalans, noise in black",
  "steps": [
   "Switch the camera off, take off the lens, put on the body cap and switch it on.",
   "In Camera Setup, choose ABB and press OK.",
   "Wait 40 to 50 seconds and press OK at the message."
  ],
  "c": [
   "bodycap"
  ],
  "go": "cam|ABB",
  "p": [
   54
  ]
 },
 {
  "n": "Replace the button battery",
  "say": "settings lost, date lost, backup battery, cr2025, knoopcel, datum weg",
  "steps": [
   "Take away all power and take off the V-mount battery.",
   "Remove the four screws of the battery adapter, two on top and two underneath.",
   "Slide the release switch, pull the locking lever up and lift the adapter off.",
   "Turn the round cover to OPEN with a coin. Put in the new battery with the + side facing out and turn the cover to LOCK."
  ],
  "c": [
   "adscrew",
   "adrel",
   "adapter",
   "coin"
  ],
  "p": [
   23,
   24
  ]
 }
],
 controls:window.C7_CONTROLS,
 menus:{frame:"menu.html",title:"Practice display and menus",intro:"This copy follows the pictures and menu tables in the manual: the same menus, names and order. Use the buttons around the display like those on the camera, or tap the 3D model. Settings start at the factory values that the manual marks. With the button Browser Remote web page at the top you see the page that the camera shows in a browser.",
  tabs:window.C7_MENUS.map(t=>({...t,items:t.items.map(x=>({...x,opts:x.dyn=="fn"?"one of the assignable functions on pages 128 and 129":x.opts}))}))},
 gaps:[
  "Browser Remote (manual p. 171 to 181): the copy of the web page shows only the screens and values that the manual pictures. The live picture is an empty frame, and lists that the manual does not picture are left out or shown as plain buttons below the page.",
 "The outside follows the drawings (p. 13-19) and sizes (p. 242-243) in the manual and Canon’s product photos. Judged by eye: the exact sizes of the handle, microphone holder and clamp base, the inside of the module bay and card slots, the pins of the round connectors and the depth behind the covers.",
 "One guide for five models. The C700 and C700 FF have the EF mount. The C700 PL, C700 GS PL and C700 FF PL have the PL mount. The rest of the body is drawn once for all five.",
 "Not in 3D: the optional viewfinder EVF-V70, remote operation unit OU-700, remote controller RC-V100, shoulder grip SG-1, shoulder support SU-15, transmitters WFT-E6 and WFT-E8, GPS receiver GP-E1, mount adapters MO-4E and MO-4P and recorder CDX-36150.",
 "The manual pictures the HOME screen, the shutter list, the camera menu, the USER screen, the PLAY screen and the INFO screens. Those are copied. The other value lists use the look of the shutter list.",
 "The manual does not picture the TC and COLOR screens, and shows only the CAM LVL corner of the ALT screen. It also does not picture the extra commands of the S&F FPS, IRIS, ISO/GAIN and WB screens. The practice copy lists those commands as buttons under the display, without a place on the screen.",
 "The monitoring menu shows only on the optional viewfinder or on a monitor. Its settings are in the plain list, not in a copy of the menu.",
 "The manual does not list the shutter speeds or clear scan frequencies one by one. The practice copy has only the speeds that the manual names.",
 "The manual does not give a start value for ISO, gain, aperture, shutter and white balance. The practice copy shows --- until you choose one. Battery, card time and lens data also stay ---.",
 "One RAW size of the C700 FF is printed as 5952x2352 on page 193, but as 5952x2532 on pages 206 and 239. This guide uses the second.",
 "The start positions of the CUSTOM switch and the sound switches are our choice. So is the clip name with yymmddXX in the practice copy. That is the pattern of the manual, not a real clip.",
 "The maker’s name on the camera and on the battery plate is left off the model."
],
 modelNote:"The camera is built from the drawings and sizes in the manual. Buttons, labels and connectors were compared with product photos. Weight of the body: C700 3,440 g, C700 PL and C700 GS PL 3,600 g, C700 FF 3,450 g, C700 FF PL 3,610 g.",
 build:window.C7_BUILD
});}

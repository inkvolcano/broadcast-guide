/* Canon EOS C300 Mark II guide. Controls: controls.js. Settings: menus.js, practice screen: menu.html and lcd.js. Model: model.js. */
{const UM="https://gdlp01.c-wss.com/gds/2/0300033322/03/eosc300mk2-300mk2pl-im10-en.pdf";
Guide({title:"Canon EOS C300 Mark II",maker:"Canon",example:"record a small copy on the SD card",
 intro:"A cinema camera with a Super 35 mm sensor and an EF lens mount that records 4K on CFast cards. It comes with a monitor unit, handle and grip. Turn the model, tap a button, lamp or connector to read what it does, and try its screen, rear panel and menus.",
 manual:{url:UM,name:"EOS C300 Mark II Instruction Manual (PDF)",date:"June 2020",page:p=>UM+"#page="+p},
 sources:[{n:"EOS C300 Mark II product page with photos, used only for the shape and colours",url:"https://asia.canon/en/business/eos-c300-mark-ii/main/product"}],
 dist:31,center:[0,2.9,1],floor:-4.6,
 views:{front:{n:"Front",az:38,el:14},left:{n:"Button side",az:90,el:3},rear:{n:"Rear",az:180,el:6},right:{n:"Grip side",az:-90,el:5},top:{n:"Top",az:180,el:84},under:{n:"Underside",az:0,el:-80}},
 groups:[{id:"side",n:"Button side",zoom:7},{id:"front",n:"Front and lens mount",zoom:8},{id:"rear",n:"Rear and viewfinder",zoom:7},{id:"card",n:"Cards and battery",zoom:7},{id:"term",n:"Connectors",zoom:7},{id:"grip",n:"Grip and grip side",zoom:8},{id:"top",n:"Top",zoom:8},{id:"under",n:"Body and underside",zoom:9},{id:"ctl",n:"Monitor unit: buttons and sound",zoom:6},{id:"unit",n:"Monitor unit: screen and connectors",zoom:8},{id:"handle",n:"Handle and bracket",zoom:8}],
 extras:[{id:"mon",n:"Monitor unit",slot:"mon",on:true},{id:"monopen",n:"Monitor unit, open inputs",slot:"mon"},{id:"kit",n:"Handle",on:true},{id:"grip",n:"Grip",slot:"grip",on:true},{id:"solo",n:"Grip taken off",slot:"grip"},{id:"ros",n:"Without thumb rest"},{id:"open",n:"Open terminal covers"},{id:"cards",n:"Open card covers"},{id:"batt",n:"Open battery cover",slot:"batt"},{id:"empty",n:"Without battery",slot:"batt"},{id:"cap",n:"Body cap"}],
 tasks:[
 {
  "n": "Lower or raise the ISO or gain",
  "say": "less gain, more gain, iso, brighter, darker, noise, gain omlaag, minder gain, meer gain",
  "steps": [
   "In Camera Setup, choose ISO or Gain at ISO/Gain, Select.",
   "Close the menu and press ISO/GAIN (button 5).",
   "Push the joystick up or down, or turn the SELECT dial, and press SET."
  ],
  "c": [
   "b5",
   "select",
   "joy"
  ],
  "go": "camera|ISO/Gain: Select",
  "p": [
   70,
   67
  ]
 },
 {
  "n": "Open or close the aperture by hand",
  "say": "iris, exposure, f-stop, diafragma, belichting",
  "steps": [
   "In Camera Setup, set the iris Mode to Manual. That is the setting from the factory.",
   "Turn the control dial on the camera or on the grip. From the factory both change the aperture."
  ],
  "c": [
   "cdial",
   "gdial"
  ],
  "go": "camera|Iris: Mode",
  "p": [
   73,
   74
  ]
 },
 {
  "n": "Film in bright sun with an open aperture",
  "say": "nd filter, too bright, overexposed, te licht, zon, grijsfilter",
  "steps": [
   "Press ND FILTER + until the picture is dark enough.",
   "If 6 stops is not enough, set Extended ND Range to On. Then you can go to 8 and 10 stops.",
   "If the colour changed, measure the white balance again."
  ],
  "c": [
   "ndp",
   "ndm"
  ],
  "go": "camera|Extended ND Range",
  "p": [
   72
  ]
 },
 {
  "n": "Set the white balance with a white or grey card",
  "say": "white card, custom white balance, calibrate, witbalans",
  "steps": [
   "Press WB. Choose A or B with the joystick or SELECT dial and press SET.",
   "Fill the whole screen with a grey card or white object, in the light you will use.",
   "Press the white balance adjustment button (INDEX) and wait until the icon stops flashing."
  ],
  "c": [
   "wb",
   "wbset",
   "select",
   "joy"
  ],
  "p": [
   78,
   79
  ]
 },
 {
  "n": "Set the shutter speed or angle",
  "say": "shutter, motion blur, sluitertijd, sluiterhoek",
  "steps": [
   "In Camera Setup, choose Speed or Angle at the shutter Mode.",
   "Close the menu and press SHUTTER (button 6).",
   "Choose the value with the joystick or SELECT dial and press SET."
  ],
  "c": [
   "b6",
   "select",
   "joy"
  ],
  "go": "camera|Shutter: Mode",
  "p": [
   67,
   68
  ]
 },
 {
  "n": "Change shutter, white balance and ISO without the monitor",
  "say": "func button, rear panel, direct setting, zonder scherm, snel instellen",
  "steps": [
   "Press FUNC. (button 9). The rear panel shows only the setting you can change.",
   "Press FUNC. again for the next setting.",
   "Choose the value with the joystick or SELECT dial and press SET."
  ],
  "c": [
   "b9",
   "panel",
   "select",
   "joy"
  ],
  "p": [
   67
  ]
 },
 {
  "n": "Check whether the picture is sharp",
  "say": "focus, peaking, magnify, blurry, scherpstellen, onscherp",
  "steps": [
   "Press PEAKING (button 2) to mark the sharp outlines.",
   "Press MAGN. (button 1) to enlarge the picture. Move the part you see with the joystick.",
   "Press the same buttons again to switch both off."
  ],
  "c": [
   "b2",
   "b1"
  ],
  "go": "assist|Peaking: Activate",
  "p": [
   84
  ]
 },
 {
  "n": "Let the camera focus once",
  "say": "autofocus, one shot, af, automatisch scherpstellen",
  "steps": [
   "Set the switch on the lens to AF.",
   "In Camera Setup, set AF Mode to One Shot.",
   "Hold ONE-SHOT AF (button 11) until the frame turns green."
  ],
  "c": [
   "b11"
  ],
  "go": "camera|Focus: AF Mode",
  "p": [
   85
  ]
 },
 {
  "n": "See which way to turn the focus ring",
  "say": "focus guide, manual focus, handmatig scherpstellen, scherpstelhulp",
  "steps": [
   "Press FOCUS GUIDE (button 1) on the grip.",
   "Move the frame with the joystick to what must be sharp.",
   "Turn the focus ring until the guide shows that the picture is in focus."
  ],
  "c": [
   "g1",
   "gjoy"
  ],
  "go": "assist|Focus Guide",
  "p": [
   83
  ]
 },
 {
  "n": "See which parts are too bright",
  "say": "zebra, overexposed, blown highlights, overbelicht, te licht",
  "steps": [
   "Press ZEBRA (button 3).",
   "In Assistance Functions, choose Zebra 1, Zebra 2 or both at Zebra, Select, and set the level."
  ],
  "c": [
   "b3"
  ],
  "go": "assist|Zebra: Select",
  "p": [
   92
  ]
 },
 {
  "n": "Record a small copy on the SD card",
  "say": "proxy, offline editing, kopie, montage, sd kaart",
  "steps": [
   "Put a CFast card in slot A or B and an SD card in the SD card slot.",
   "In Recording/Media Setup, set XF-AVC Proxy Recording, Activate, to On.",
   "Press START/STOP. The main clip goes to the CFast card, the 2K copy to the SD card."
  ],
  "c": [
   "sdslot",
   "cfslota",
   "rec"
  ],
  "go": "rec|XF-AVC Proxy Recording: Activate",
  "p": [
   116
  ]
 },
 {
  "n": "Film in slow motion",
  "say": "high frame rate, slowmotion, vertraagd, 120 fps",
  "steps": [
   "At Recording Mode, choose Slow & Fast Motion. For up to 120 frames per second in 2K, choose Slow & Fast Motion (crop).",
   "Press S&F FRAME RATE (button 7), choose a rate that is higher than the frame rate of the clip and press SET.",
   "Press START/STOP. In most cases no sound is recorded."
  ],
  "c": [
   "b7",
   "select",
   "rec"
  ],
  "go": "rec|Recording Mode",
  "p": [
   118,
   119
  ]
 },
 {
  "n": "Connect a microphone with 48 V phantom power",
  "say": "xlr, condenser mic, 48v, no sound, microfoon, fantoomvoeding",
  "steps": [
   "Connect the monitor unit with its two cables.",
   "Set the switch of the input to MIC and connect the microphone to INPUT 1 or INPUT 2.",
   "Set the switch to MIC+48V.",
   "For one microphone on both channels, use INPUT 1 and set CH2 Input to INPUT 1."
  ],
  "c": [
   "xlr1",
   "in1",
   "xlr2",
   "in2",
   "mcable"
  ],
  "go": "audio|Audio Input: CH2 Input",
  "p": [
   102,
   103
  ]
 },
 {
  "n": "Set the sound level by hand",
  "say": "audio level, volume, too loud, too soft, geluid, niveau",
  "steps": [
   "Open the clear cover on the monitor unit.",
   "Set the level switch of the channel to M.",
   "Turn its dial. 5 is 0 dB.",
   "The meter should pass the -18 dB mark only now and then."
  ],
  "c": [
   "mcover",
   "ch1am",
   "dial1",
   "ch2am",
   "dial2"
  ],
  "p": [
   104
  ]
 },
 {
  "n": "Start with a new card",
  "say": "format card, initialize, cfast, sd, geheugenkaart, formatteren",
  "steps": [
   "Open the cover and put the card in.",
   "In Recording/Media Setup, choose Initialize Media.",
   "Choose CFast A, CFast B or SD Card and then OK. Everything on it is erased."
  ],
  "c": [
   "cfswa",
   "cfslota",
   "cfslotb",
   "sdslot"
  ],
  "go": "rec|Initialize Media: CFast A",
  "p": [
   48,
   49,
   50
  ]
 },
 {
  "n": "Record on two cards at once",
  "say": "backup, double slot recording, twee kaarten, reservekopie",
  "steps": [
   "Put a CFast card in both slots.",
   "Set Double Slot Recording to On. The same clip goes to both cards."
  ],
  "c": [
   "cfslota",
   "cfslotb"
  ],
  "go": "rec|Relay/Double Slot Rec: Double Slot Recording",
  "p": [
   51
  ]
 },
 {
  "n": "Go on with the second card when the first is full",
  "say": "relay recording, card full, kaart vol, doorgaan",
  "steps": [
   "Put a CFast card in both slots.",
   "Set Relay Recording to On."
  ],
  "c": [
   "cfslota",
   "cfslotb"
  ],
  "go": "rec|Relay/Double Slot Rec: Relay Recording",
  "p": [
   51
  ]
 },
 {
  "n": "Get a picture on an external monitor",
  "say": "sdi output, hdmi, no picture, geen beeld, uitgang",
  "steps": [
   "Connect the monitor to MON. or HDMI OUT.",
   "In Picture/Terminals Setup, open Select Monitoring Devices and choose an option with MON. and HDMI.",
   "At MON. Terminal, Output, choose the picture size."
  ],
  "c": [
   "mon",
   "hdmi"
  ],
  "go": "pic|Select Monitoring Devices",
  "p": [
   170,
   172
  ]
 },
 {
  "n": "Run several cameras on one reference signal",
  "say": "genlock, sync, black burst, tri-level, multicamera, synchroniseren",
  "steps": [
   "Connect the reference signal to GENLOCK/SYNC OUT.",
   "In Picture/Terminals Setup, set GENLOCK/SYNC OUT Term., Select, to Genlock Input.",
   "Wait about 10 seconds. The Gen. icon stays on when the camera follows the signal."
  ],
  "c": [
   "genlock"
  ],
  "go": "pic|GENLOCK/SYNC OUT Term.: Select",
  "p": [
   97,
   98
  ]
 },
 {
  "n": "Take in time code from another device",
  "say": "ltc, timecode, sync audio, tijdcode",
  "steps": [
   "In Picture/Terminals Setup, set the time code Run to Free Run.",
   "Set TC In/Out to In.",
   "Connect the device to TIME CODE."
  ],
  "c": [
   "timecode"
  ],
  "go": "pic|Time Code: TC In/Out",
  "p": [
   93,
   97,
   98
  ]
 },
 {
  "n": "Watch a clip again",
  "say": "playback, review, play, terugkijken, afspelen",
  "steps": [
   "Set the switch to MEDIA.",
   "Choose the clip with the joystick.",
   "Press the play button (WB on the camera, button 2 on the monitor unit) to play and pause. The stop button goes back to the index."
  ],
  "c": [
   "power",
   "wb",
   "wbset",
   "m2",
   "m5"
  ],
  "p": [
   155
  ]
 },
 {
  "n": "Adjust the black balance",
  "say": "abb, black level, zwartbalans, noise in black",
  "steps": [
   "Switch the camera off, take off the lens and put on the body cap.",
   "Switch the camera on, open Camera Setup and choose ABB, then OK. At 23.98P and 24.00P it takes about 40 seconds."
  ],
  "c": [
   "bodycap"
  ],
  "go": "camera|ABB",
  "p": [
   36,
   53
  ]
 },
 {
  "n": "Turn the picture on the screen the right way up",
  "say": "mirror, upside down, shoulder, beeld omgekeerd, spiegelen",
  "steps": [
   "Press MIRROR on the monitor unit until the picture is right."
  ],
  "c": [
   "mirror"
  ],
  "p": [
   42
  ]
 },
 {
  "n": "Change what a button does",
  "say": "assign button, custom key, knop toewijzen, functieknop",
  "steps": [
   "Hold MENU and press the assignable button.",
   "Choose the function in the list and press SET."
  ],
  "c": [
   "menu",
   "b8"
  ],
  "go": "sys|Assignable Buttons: Camera 8",
  "p": [
   135,
   136
  ]
 }
],
 controls:window.C3M2_CONTROLS,
 menus:{frame:"menu.html",title:"Practice screen, rear panel and menus",intro:"This copy follows the pictures and menu tables in the manual: the same menus, names and order. Use the buttons under the screen like those on the camera, or tap the 3D model. Settings start at the factory values that the manual marks. With the button Browser Remote web page at the top you see the page that the camera shows in a browser.",
  tabs:window.C3M2_MENUS.map(t=>({...t,items:t.items.map(x=>({...x,opts:x.dyn=="fn"?"one of the assignable functions on pages 136 and 137":x.opts}))}))},
 gaps:[
  "Browser Remote (manual p. 125 to 134): the copy of the web page shows only the screens and values that the manual pictures. The live picture is an empty frame, and lists that the manual does not picture are left out or shown as plain buttons below the page.",
 "The outside follows the drawings in the manual (p. 14-22), its sizes (p. 219-221) and Canon’s product photos. Judged by eye: the depth behind the covers, the inside of the card slots and battery compartment, the pins of the round connectors, the curve of the thumb rest, the shape of the belt, how the monitor cables run and the smaller parts of the monitor unit.",
 "This guide is about the model with the EF lens mount. The same manual file is also meant for the version with a PL lens mount, but its pages do not describe that one.",
 "Not in the 3D model: the large eye cup, the viewfinder cap, the shoulder strap, the 1/4-inch tripod base and the bracket for a GPS receiver or transmitter.",
 "The manual names the two SDI connectors MON. and REC OUT, and so does the model. Some product photos show covers with 3G-SDI 1 and 3G-SDI 2.",
 "The colour of the START/STOP button on the grip and the colour of the button lighting are not shown anywhere, so they are left plain. A small window beside the eyepiece is visible on photos. The manual does not name it.",
 "The maker’s name is left off the model.",
 "The grip, monitor unit and viewfinder stand in one position. The model does not show them turning, or the fan running. With the grip taken off, its internal cable is not drawn.",
 "The manual pictures the recording screen, the rear panel, the index screen, playback and the status pages. Those are copied. It does not picture the menu pages, the clip menu or the choice of index screens, so those are plain lists.",
 "The status pages about the network and GPS are left out, because they appear only with an optional transmitter or receiver.",
 "Which icons stay in the step Surrounding Icons of the DISP. button is not pictured. The placing in the practice copy is our choice.",
 "Focal length, minutes left on the card and battery time depend on the lens, card and battery. The practice screen shows --- for them.",
 "The manual does not say how the sound switches and dials stand in a new camera, or which white balance is chosen first. Those starting positions are our choice. The factory frame rate depends on the region. The practice copy uses 59.94 Hz and 29.97P.",
 "The picture in the practice screen is our own test picture. Effects on the picture, such as gain, colour or a LUT, are not imitated. The waveform monitor is not drawn."
],
 modelNote:"The camera is built from the drawings and sizes in the manual: 149 mm wide, 183 mm high and 183 mm deep with the thumb rest. Buttons, labels and connectors were compared with product photos. The shape of the handle is that of the same handle on a later camera, checked with the drawing of this one.",
 build:window.C3M2_BUILD
});}

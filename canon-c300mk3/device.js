/* Canon EOS C300 Mark III and EOS C500 Mark II guide. Controls: controls.js. Settings: menus.js, practice screen: menu.html and lcd.js. Model: model.js. */
{const UM="https://gdlp01.c-wss.com/gds/5/0300042345/10/eosc300mk3-500mk2-im15-en.pdf";
const menus=frame=>({frame,title:"Practice screen and menus",intro:"This copy follows the pictures and menu tables in the manual: the same menus, names and order. Use the buttons under the screen like those on the camera, or tap the 3D model. Settings start at the factory values that the manual marks. With the button Browser Remote web page at the top you see the page that the camera shows in a browser.",
  tabs:window.C300_MENUS.map(t=>({...t,items:t.items.map(x=>({...x,opts:x.fn?"one of the assignable functions on pages 130 to 132":x.opts}))}))});
Guide({title:"Canon EOS C300 Mark III and C500 Mark II",maker:"Canon",example:"set the white balance with a card",
 intro:"Two cinema cameras with an EF lens mount in the same body: the C300 Mark III with a Super 35 mm sensor and the C500 Mark II with a full-frame sensor. Turn the model, tap a button, lamp or connector to read what it does, and try its screen and menus.",
 models:[{id:"c300mk3",n:"C300 Mark III"},{id:"c500mk2",n:"C500 Mark II",over:{menus:menus("menu.html?c500")}}],
 manual:{url:UM,name:"EOS C300 Mark III / EOS C500 Mark II Instruction Manual (PDF)",date:"firmware 1.0.9.1 / 1.1.3.1, May 2025",page:p=>UM+"#page="+p},
 sources:[{n:"EOS C300 Mark III product page with photos, used for the shape, the colours and the sensor size",url:"https://asia.canon/en/business/eos-c300-mark-iii/main/product"},{n:"EOS C500 Mark II product page with photos, used for the shape, the colours and the sensor size",url:"https://asia.canon/en/business/eos-c500-mark-ii/main/product"},{n:"Photos of a dealer, used only for the shape and colours",url:"https://www.adorama.com/images/Large/cac300m3.jpg"}],
 dist:22,center:[1.8,1.7,2],floor:-4,
 views:{front:{n:"Front",az:-36,el:14},left:{n:"Button side",az:90,el:3},rear:{n:"Rear",az:180,el:6},right:{n:"Grip side",az:-90,el:5},top:{n:"Top",az:180,el:84},under:{n:"Underside",az:0,el:-80}},
 groups:[{id:"side",n:"Button side",zoom:7},{id:"audio",n:"Sound controls",zoom:6},{id:"card",n:"Cards and battery",zoom:8},{id:"term",n:"Connectors",zoom:7},{id:"front",n:"Front and lens mount",zoom:8},{id:"rear",n:"Rear buttons",zoom:7},{id:"grip",n:"Camera grip and grip side",zoom:8},{id:"top",n:"Top",zoom:8},{id:"under",n:"Body and underside",zoom:9},{id:"lcd",n:"LCD monitor",zoom:7},{id:"unit",n:"Arm of the monitor",zoom:7},{id:"handle",n:"Handle and microphone holder",zoom:8}],
 extras:[{id:"kit",n:"Handle and monitor",on:true},{id:"mic",n:"Microphone holder"},{id:"grip",n:"Camera grip",on:true},{id:"ros",n:"Without thumb rest"},{id:"open",n:"Open terminal covers"},{id:"cards",n:"Open card cover"},{id:"audio",n:"Open sound cover"},{id:"batt",n:"Without battery"},{id:"exp",n:"Expansion connector open"},{id:"cap",n:"Body cap"},{id:"noarm",n:"Handle without monitor"},{id:"solo",n:"Grip on its own"}],
 tasks:[
 {
  "n": "Lower or raise the ISO or gain by hand",
  "say": "less gain, more gain, iso, brighter, darker, noise, gain omlaag, minder gain, meer gain",
  "steps": [
   "In Camera Setup, choose ISO or Gain at ISO/Gain. On the C300 Mark III, also set ISO/Gain Mode to Manual.",
   "Close the menu and press ISO/GAIN (button 6).",
   "Change the value with the joystick or the SELECT dial."
  ],
  "c": [
   "b6",
   "joy",
   "seldial"
  ],
  "go": "camera|ISO/Gain",
  "p": [
   75,
   71
  ]
 },
 {
  "n": "Open or close the aperture by hand",
  "say": "iris, exposure, f-stop, diafragma, belichting",
  "steps": [
   "In Camera Setup, set Iris Mode to Manual.",
   "Turn the control dial on the camera or on the grip. From the factory both change the iris."
  ],
  "c": [
   "cdial",
   "gdial"
  ],
  "go": "camera|Iris Mode",
  "p": [
   78,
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
  "go": "camera|Extended ND Range",
  "p": [
   77
  ]
 },
 {
  "n": "Set the white balance with a white or grey card",
  "say": "white card, custom white balance, calibrate, witbalans",
  "steps": [
   "Press WB (button 10) and choose A or B.",
   "Fill the whole screen with a grey card or white object, in the light you will use.",
   "Press button 11 and wait until the icon stops flashing."
  ],
  "c": [
   "b10",
   "b11"
  ],
  "p": [
   82,
   83
  ]
 },
 {
  "n": "Set the shutter speed or angle",
  "say": "shutter, motion blur, sluitertijd, sluiterhoek",
  "steps": [
   "In Camera Setup, choose Speed or Angle at Shutter Mode.",
   "Close the menu, press SHUTTER (button 7) and change the value with the joystick."
  ],
  "c": [
   "b7",
   "joy"
  ],
  "go": "camera|Shutter Mode",
  "p": [
   73
  ]
 },
 {
  "n": "Stop lamps from flickering",
  "say": "flicker, led light, fluorescent, flikkeren, strepen",
  "steps": [
   "Set Shutter Mode to Speed.",
   "Press SHUTTER (button 7) and choose a value that fits the mains: 1/50 or 1/100 for 50 Hz, 1/60 or 1/120 for 60 Hz."
  ],
  "c": [
   "b7"
  ],
  "go": "camera|Shutter Mode",
  "p": [
   73
  ]
 },
 {
  "n": "Check whether the picture is sharp",
  "say": "focus, peaking, magnify, blurry, scherpstellen, onscherp",
  "steps": [
   "Press PEAKING (button 2) to mark the sharp edges.",
   "Press MAGN. (button 1) to enlarge the picture. Press SET for 5 and 10 times.",
   "Press the same buttons again to switch both off."
  ],
  "c": [
   "b2",
   "b1"
  ],
  "go": "assist|Peaking",
  "p": [
   88
  ]
 },
 {
  "n": "Let the camera focus once",
  "say": "autofocus, one shot, af, automatisch scherpstellen",
  "steps": [
   "Set the lens to AF.",
   "In Camera Setup, set AF Mode to One Shot.",
   "Hold ONE-SHOT AF (button 15) until the frame turns green."
  ],
  "c": [
   "b15"
  ],
  "go": "camera|AF Mode",
  "p": [
   90
  ]
 },
 {
  "n": "See which parts are too bright",
  "say": "zebra, overexposed, blown highlights, overbelicht, te licht",
  "steps": [
   "Choose Zebra 1, Zebra 2 or both at Zebra in Assistance Functions, and set the level.",
   "Press ZEBRA (button 3)."
  ],
  "c": [
   "b3"
  ],
  "go": "assist|Zebra",
  "p": [
   99
  ]
 },
 {
  "n": "Film in slow motion",
  "say": "slow and fast motion, high frame rate, s&f, slowmotion, vertraagd",
  "steps": [
   "Press S&F (button 8).",
   "Press S&F FPS (button 9) and choose a number that is higher than the frame rate of the clip.",
   "Press REC. The clip has no sound."
  ],
  "c": [
   "b8",
   "b9",
   "rec"
  ],
  "go": "rec|Slow & Fast Frame Rate",
  "p": [
   121,
   123
  ]
 },
 {
  "n": "Connect a microphone with 48 V phantom power",
  "say": "xlr, condenser mic, 48v, no sound, microfoon, fantoomvoeding",
  "steps": [
   "Switch the camera off or set the INPUT switch to MIC.",
   "Connect the microphone to INPUT 1 or INPUT 2.",
   "Set the switch to MIC+48V.",
   "In the menu, choose INPUT Terminals at Audio Input Selection."
  ],
  "c": [
   "input1",
   "in1",
   "input2",
   "in2"
  ],
  "go": "audio|Audio Input Selection: CH1/CH2",
  "p": [
   109,
   110
  ]
 },
 {
  "n": "Set the sound level by hand",
  "say": "audio level, volume, too loud, too soft, geluid, niveau",
  "steps": [
   "Open the clear cover over the sound controls.",
   "Set the level switch of the channel to M.",
   "Turn its dial. 5 is 0 dB.",
   "The meter on the screen should pass the -18 dB mark only now and then."
  ],
  "c": [
   "audiocover",
   "ch1am",
   "ch1",
   "ch2am",
   "ch2"
  ],
  "p": [
   111
  ]
 },
 {
  "n": "Start with a new card",
  "say": "format card, initialize, cfexpress, sd, geheugenkaart, formatteren",
  "steps": [
   "Slide the switch of the card cover and put the card in, label towards the battery side.",
   "In the menu, choose Recording/Media Setup, then Initialize Media.",
   "Choose CFexpress A, CFexpress B or SD Card and then OK. Everything on it is erased."
  ],
  "c": [
   "doorsw",
   "slota",
   "slotb",
   "slotsd"
  ],
  "go": "rec|Initialize Media",
  "p": [
   44,
   45,
   46
  ]
 },
 {
  "n": "Record on two cards at once",
  "say": "backup, double slot recording, twee kaarten, reservekopie",
  "steps": [
   "Put a CFexpress card in both slots.",
   "Set Double Slot Recording to On. The same clip goes to both cards."
  ],
  "c": [
   "slota",
   "slotb",
   "acccf"
  ],
  "go": "rec|Double Slot Recording",
  "p": [
   47
  ]
 },
 {
  "n": "Go on with the second card when the first is full",
  "say": "relay recording, card full, kaart vol, doorgaan",
  "steps": [
   "Put a CFexpress card in both slots.",
   "Set Relay Recording to On."
  ],
  "c": [
   "slota",
   "slotb"
  ],
  "go": "rec|Relay Recording",
  "p": [
   47
  ]
 },
 {
  "n": "Choose the picture size for SDI OUT",
  "say": "sdi output, no picture, monitor, switcher, geen beeld, uitgang, 4k",
  "steps": [
   "Connect a BNC cable to SDI OUT.",
   "In System Setup, choose the largest picture size at SDI OUT Output (Max Res.)."
  ],
  "c": [
   "sdiout"
  ],
  "go": "sys|SDI OUT Output (Max Res.)",
  "p": [
   156
  ]
 },
 {
  "n": "Lock several cameras to the same time code",
  "say": "timecode, sync, multi camera, tijdcode, synchroniseren",
  "steps": [
   "Set TC In/Out to In.",
   "Set Time Code Run to Free Run.",
   "Connect the time code signal to the TIME CODE terminal. It must fit the frame rate."
  ],
  "c": [
   "timecode"
  ],
  "go": "sys|TC In/Out",
  "p": [
   100,
   103,
   104
  ]
 },
 {
  "n": "Adjust the black balance",
  "say": "abb, black level, zwartbalans, noise in black",
  "steps": [
   "Switch the camera off, take off the lens and put on the body cap.",
   "Switch the camera on, open Camera Setup and choose ABB, then OK. It takes about 1 minute."
  ],
  "c": [
   "bodycap"
  ],
  "go": "camera|ABB",
  "p": [
   49
  ]
 },
 {
  "n": "Turn the picture on the monitor the right way up",
  "say": "mirror, upside down, flip screen, beeld omgekeerd, spiegelen",
  "steps": [
   "Press MIRROR on the monitor until the picture is right."
  ],
  "c": [
   "lmirror"
  ],
  "p": [
   32
  ]
 },
 {
  "n": "Change what a button does",
  "say": "assign button, custom key, knop toewijzen, functieknop",
  "steps": [
   "Hold MENU and press the assignable button.",
   "Choose the function in the list."
  ],
  "c": [
   "menu",
   "b1"
  ],
  "go": "btn|Camera 1",
  "p": [
   129
  ]
 }
],
 controls:window.C300_CONTROLS,
 menus:menus("menu.html?c300"),
 gaps:[
  "Browser Remote (manual p. 187 to 193): the copy of the web page shows only the screens and values that the manual pictures. The live picture is an empty frame, and lists that the manual does not picture are left out or shown as plain buttons below the page.",
 "The outside follows the drawings in the manual, its sizes (p. 243) and Canon’s product photos. Judged by eye: the depth behind the terminal covers, the inside of the card and battery compartments, the pins of the special connectors, how the camera grip curves at the rear, the shape of the grip belt, the way the monitor cable runs and the colours of the battery.",
 "The two cameras have the same body in the manual. The model changes only the size of the sensor and the name on the card cover.",
 "The maker’s name is left off the model and the HDMI logo is written as plain text.",
 "The grip, monitor and arm stand in one position. The model does not show them turning, or the fan running.",
 "The optional expansion units EU-V1, EU-V2 and EU-V3 and the viewfinders are not in the model. Their settings are in the menus.",
 "The manual pictures some screens only. Menu pages that it does not picture are shown as a plain list, and settings that it only names are given in words.",
 "Focal length, minutes left on the card and battery time depend on the lens, card and battery. The practice screen shows --- for them.",
 "The manual does not say how the sound switches stand in a new camera, so the starting position in the practice copy is our choice.",
 "The picture in the practice screen is our own test picture. Effects on the picture, such as gain or colour, are not imitated."
],
 modelNote:"The camera is built from the drawings and sizes in the manual: the body is 153 mm wide, 148 mm high and 168 mm deep. Buttons, labels and connectors were compared with product photos.",
 build:window.C300_BUILD
});}

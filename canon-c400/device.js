/* Canon EOS C400 guide. Controls: controls.js. Settings: menus.js, practice screen: menu.html and lcd.js. Model: model.js. */
{const UM="https://gdlp01.c-wss.com/gds/2/0300049872/08/eosc400-im8-en.pdf";
Guide({title:"Canon EOS C400",maker:"Canon",example:"set the white balance with a card",
 intro:"Cinema camera with a full-frame sensor and an RF lens mount, with separate handle, grip and LCD monitor. Turn the model, tap a button, lamp or connector to read what it does, and try its screen and menus.",
 manual:{url:UM,name:"EOS C400 Instruction Manual (PDF)",date:"firmware 1.0.9.1",page:p=>UM+"#page="+p},
 sources:[{n:"EOS C400 product page with photos, used for the shape, the colours and one menu page",url:"https://asia.canon/en/business/eos-c400/main/product"},{n:"Photos of a dealer, used only for the shape and colours",url:"https://www.adorama.com/images/Large/cac400.jpg"}],
 dist:20,center:[1.6,1.2,2],floor:-4.1,
 views:{front:{n:"Front",az:-36,el:14},left:{n:"Button side",az:90,el:3},rear:{n:"Rear",az:180,el:6},right:{n:"Grip side",az:-90,el:5},top:{n:"Top",az:180,el:84},under:{n:"Underside",az:0,el:-80}},
 groups:[{id:"side",n:"Button side",zoom:7},{id:"audio",n:"Sound controls",zoom:6},{id:"card",n:"Cards and battery",zoom:8},{id:"term",n:"Connectors",zoom:7},{id:"front",n:"Front and lens mount",zoom:8},{id:"rear",n:"Rear buttons",zoom:7},{id:"grip",n:"Camera grip and grip side",zoom:8},{id:"top",n:"Top",zoom:8},{id:"under",n:"Body and underside",zoom:9},{id:"lcd",n:"LCD monitor",zoom:7},{id:"unit",n:"Arm of the monitor",zoom:7},{id:"handle",n:"Handle and microphone holder",zoom:8}],
 extras:[{id:"kit",n:"Handle and monitor",on:true},{id:"mic",n:"Microphone holder"},{id:"grip",n:"Camera grip",on:true},{id:"open",n:"Open terminal covers"},{id:"cards",n:"Open card cover"},{id:"audio",n:"Open sound cover"},{id:"batt",n:"Without battery"},{id:"cap",n:"Body cap"},{id:"shoe",n:"Without shoe covers"}],
 tasks:[
 {
  "n": "Lower or raise the ISO or gain by hand",
  "say": "less gain, more gain, iso, brighter, darker, noise, gain omlaag, minder gain, meer gain",
  "steps": [
   "In Camera Setup, choose ISO or Gain at ISO/Gain and set ISO/Gain Mode to Manual.",
   "Press ISO/GAIN (button 5).",
   "Change the value with the joystick or the SELECT dial."
  ],
  "c": [
   "b5",
   "joy",
   "seldial"
  ],
  "go": "camera|ISO/Gain Mode",
  "p": [
   79,
   66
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
   83,
   84
  ]
 },
 {
  "n": "Film in bright sun with an open aperture",
  "say": "nd filter, too bright, overexposed, te licht, zon, grijsfilter",
  "steps": [
   "Press ND FILTER + until the picture is dark enough.",
   "If 6 stops is not enough, set Extended ND Range to On. Then you can go to 8 and 10 stops.",
   "Check the focus and the white balance again."
  ],
  "c": [
   "ndp",
   "ndm"
  ],
  "go": "camera|Extended ND Range",
  "p": [
   82
  ]
 },
 {
  "n": "Set the white balance with a white or grey card",
  "say": "white card, custom white balance, calibrate, witbalans",
  "steps": [
   "Press WB (button 9) and choose A or B.",
   "Fill the whole screen with a grey card or white object, in the light you will use.",
   "Press button 10 and wait until the icon stops flashing."
  ],
  "c": [
   "b9",
   "b10"
  ],
  "p": [
   87,
   88
  ]
 },
 {
  "n": "Set the shutter speed or angle",
  "say": "shutter, motion blur, sluitertijd, sluiterhoek",
  "steps": [
   "Choose Speed or Angle at Shutter Mode.",
   "Press SHUTTER (button 6) and change the value with the joystick."
  ],
  "c": [
   "b6",
   "joy"
  ],
  "go": "camera|Shutter Mode",
  "p": [
   76,
   66
  ]
 },
 {
  "n": "Stop lamps or screens from flickering",
  "say": "flicker, led light, clear scan, flikkeren, strepen",
  "steps": [
   "Set Shutter Mode to Clear Scan.",
   "Choose Auto Clear Scan Setting and then OK. The camera measures the light and changes the shutter speed.",
   "If it still flickers, do it again."
  ],
  "c": [],
  "go": "camera|Auto Clear Scan Setting",
  "p": [
   76
  ]
 },
 {
  "n": "Check whether the picture is sharp",
  "say": "focus, peaking, magnify, blurry, scherpstellen, onscherp",
  "steps": [
   "Press PEAKING (button 2) to mark the sharp edges.",
   "Press MAGN. (button 1) to enlarge the picture.",
   "Press the same buttons again to switch both off."
  ],
  "c": [
   "b2",
   "b1"
  ],
  "go": "assist|Peaking",
  "p": [
   91
  ]
 },
 {
  "n": "Keep a moving subject in focus",
  "say": "autofocus, tracking, af, follow focus, automatisch scherpstellen",
  "steps": [
   "Set the lens to autofocus.",
   "Set Continuous AF to On in Camera Setup.",
   "Press AF LOCK (button 13) to hold the focus where it is. Press it again to let the camera focus."
  ],
  "c": [
   "b13"
  ],
  "go": "camera|Continuous AF",
  "p": [
   94,
   95
  ]
 },
 {
  "n": "Film in slow motion",
  "say": "slow and fast motion, high frame rate, s&f, slowmotion, vertraagd",
  "steps": [
   "Press S&F (button 4).",
   "Press S&F FPS (button 7) and choose a number that is higher than the frame rate of the clip.",
   "Press REC. The clip has no sound."
  ],
  "c": [
   "b4",
   "b7",
   "rec"
  ],
  "go": "rec|Slow & Fast Frame Rate",
  "p": [
   128,
   48
  ]
 },
 {
  "n": "Connect a microphone with 48 V phantom power",
  "say": "xlr, condenser mic, 48v, no sound, microfoon, fantoomvoeding",
  "steps": [
   "Switch the camera off or set the INPUT switch to MIC.",
   "Connect the microphone to INPUT 1 or INPUT 2.",
   "Set the switch to MIC+48V.",
   "In the menu, choose the INPUT terminals at Audio Input Selection."
  ],
  "c": [
   "input1",
   "in1",
   "input2",
   "in2"
  ],
  "go": "audio|Audio Input Selection: CH1/CH2",
  "p": [
   116,
   117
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
   118
  ]
 },
 {
  "n": "Start with a new card",
  "say": "format card, initialize, cfexpress, sd, geheugenkaart, formatteren",
  "steps": [
   "Slide the switch of the card cover and put the card in, label towards the battery side.",
   "In the menu, choose Recording/Media Setup, then Initialize Media.",
   "Choose CFexpress or SD Card and then OK. Everything on it is erased."
  ],
  "c": [
   "doorsw",
   "slotcf",
   "slotsd"
  ],
  "go": "rec|Initialize Media",
  "p": [
   45,
   46
  ]
 },
 {
  "n": "Record on two cards at once",
  "say": "backup, double slot recording, proxy, relay, twee kaarten, reservekopie",
  "steps": [
   "Put a CFexpress card and an SD card in the camera.",
   "Choose what happens at 2nd Card Rec Functions. Double Slot Recording puts the same clip on both cards."
  ],
  "c": [
   "slotcf",
   "slotsd",
   "access"
  ],
  "go": "rec|2nd Card Rec Functions",
  "p": [
   48
  ]
 },
 {
  "n": "Send the picture out over SDI",
  "say": "sdi output, no picture, monitor, switcher, geen beeld, uitgang",
  "steps": [
   "Connect a BNC cable to SDI OUT.",
   "In System Setup, set SDI Output to On.",
   "Choose the signal at SDI Output Signal."
  ],
  "c": [
   "sdiout"
  ],
  "go": "sys|SDI Output",
  "p": [
   169
  ]
 },
 {
  "n": "See the program picture from the switcher",
  "say": "return video, ret, live, studio, retourbeeld, regie",
  "steps": [
   "Connect the return signal to G-LOCK/SYNC/RET. It must be 1920x1080.",
   "Set G-LOCK/SYNC/RET Term. to RET Input.",
   "Set the RET Output of the screen you use to Enable.",
   "Give a button the function RET and press it."
  ],
  "c": [
   "glock"
  ],
  "go": "sys|G-LOCK/SYNC/RET Term.",
  "p": [
   102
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
   110
  ]
 },
 {
  "n": "Control the camera from a web browser",
  "say": "browser remote, network, wifi, lan, bediening op afstand, tablet",
  "steps": [
   "Connect the camera to the network, with a cable or Wi-Fi.",
   "Choose a connection setting that uses Browser Remote.",
   "Find the address on the Network Settings status screen and open it in the browser."
  ],
  "c": [
   "ethernet"
  ],
  "go": "net|Connect",
  "p": [
   187,
   206
  ]
 },
 {
  "n": "Turn the picture on the monitor the right way up",
  "say": "mirror, upside down, flip screen, beeld omgekeerd, spiegelen",
  "steps": [
   "Press MIRROR on the end of the monitor until the picture is right."
  ],
  "c": [
   "lmirror"
  ],
  "p": [
   33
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
   "b12"
  ],
  "go": "btn|Camera 12",
  "p": [
   135
  ]
 }
],
 controls:window.C400_CONTROLS,
 menus:{frame:"menu.html",title:"Practice screen and menus",intro:"This copy follows the pictures and menu tables in the manual: the same menus, names and order. Use the buttons under the screen like those on the camera, or tap the 3D model. Settings start at the factory values that the manual marks. With the button Browser Remote web page at the top you see the page that the camera shows in a browser.",
  tabs:window.C400_MENUS.map(t=>({n:t.n,p:t.p,what:t.what,items:t.items.map(x=>({...x,opts:x.fn?"one of the assignable functions on pages 136 to 139":x.opts}))}))},
 gaps:[
  "Browser Remote (manual p. 206 to 211): the copy of the web page shows only the screens and values that the manual pictures. The live picture is an empty frame, and lists that the manual does not picture are left out or shown as plain buttons below the page.",
 "The outside of the model follows the dimension drawings in the manual (p. 285 and 286) and product photos. Judged by eye: the depth behind the terminal covers, the inside of the card and battery compartments, how the camera grip curves at the rear, the shape of the grip belt, the way the monitor cable runs and the colours of the battery.",
 "The maker’s name is left off the model and the HDMI logo is written as plain text.",
 "The grip, monitor and arm stand as in the maker’s drawing. The model does not show them turning, or the fan running.",
 "The manual names the illumination button but has no text about pressing it. Only the menu setting Button Illumination is explained.",
 "The manual pictures some screens only. Menu pages that it does not picture are shown as a plain list. Page 2 of the recording settings comes from Canon’s product page. Not drawn: pages 1 and 3 of it, the status screens, the choice of index screens, and the look of the waveform and the vectorscope.",
 "The manual does not say exactly which signs stay on the screen at DISP level 2, and it gives no full list of the shutter speeds and aperture steps. The practice screen uses only values that the manual names.",
 "Focal length, minutes left on the card and battery time depend on the lens, card and battery. The practice screen shows --- for them.",
 "The manual does not say how the sound switches stand in a new camera. The practice copy starts with both inputs at LINE and both channels at A.",
 "The picture in the practice screen is our own test picture. Effects on the picture, such as gain or colour, are not imitated."
],
 modelNote:"The camera is built from the maker’s dimension drawings: the body is 142 mm wide, 135 mm high and 135 mm deep. Buttons, labels and connectors were compared with product photos.",
 build:window.C400_BUILD
});}

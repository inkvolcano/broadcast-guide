/* Canon EOS R5 C guide. Controls: controls.js. Settings: menus.js, practice screen: menu.html and lcd.js. Model: model.js. */
{const UM="https://gdlp01.c-wss.com/gds/5/0300043545/11/eosr5c-aug12-video-en.pdf";
Guide({title:"Canon EOS R5 C",maker:"Canon",example:"set the white balance with a card",
 intro:"Small cinema camera with a full-frame sensor, an RF lens mount and a viewfinder. Turn the model, tap a button, lamp or connector to read what it does, and try its screen and menus. This guide covers VIDEO mode.",
 manual:{url:UM,name:"EOS R5 C Advanced User Guide, VIDEO Edition (PDF)",date:"firmware 1.1.4.1",page:p=>UM+"#page="+p},
 sources:[{n:"EOS R5 C product page with photos, used for the shape, the colours and one menu page",url:"https://asia.canon/en/business/eos-r5-c/main/product"},{n:"Canon’s manual site, also for the separate manual for PHOTO mode",url:"https://cam.start.canon/"}],
 dist:14,center:[0,0,0],floor:-2.9,
 views:{front:{n:"Front",az:28,el:12},left:{n:"Terminal side",az:90,el:3},rear:{n:"Rear",az:180,el:6},right:{n:"Grip side",az:-90,el:5},top:{n:"Top",az:180,el:84},under:{n:"Underside",az:0,el:-80}},
 groups:[{id:"rear",n:"Screen, viewfinder and rear buttons",zoom:7},{id:"top",n:"Top",zoom:7},{id:"front",n:"Front and lens mount",zoom:8},{id:"grip",n:"Grip",zoom:8},{id:"card",n:"Cards and battery",zoom:8},{id:"term",n:"Connectors",zoom:7},{id:"under",n:"Body and underside",zoom:9}],
 extras:[{id:"open",n:"Open terminal covers"},{id:"lcd",n:"Open screen"},{id:"cards",n:"Open card cover"},{id:"batt",n:"Open battery cover"},{id:"shoe",n:"Without shoe cover"},{id:"cap",n:"Body cap"}],
 tasks:[
 {
  "n": "Lower or raise the ISO or gain by hand",
  "say": "less gain, more gain, iso, brighter, darker, noise, gain omlaag, minder gain, meer gain",
  "steps": [
   "In Camera Setup, choose ISO or Gain at ISO/Gain and set ISO/Gain Mode to Manual.",
   "Press FUNC until the ISO or gain value is orange.",
   "Change it with the joystick, the SELECT dial or the grip dial and press SET."
  ],
  "c": [
   "b11",
   "joy",
   "setb"
  ],
  "go": "camera|ISO/Gain Mode",
  "p": [
   79,
   80,
   62
  ]
 },
 {
  "n": "Open or close the aperture by hand",
  "say": "iris, exposure, f-stop, diafragma, belichting",
  "steps": [
   "If the lens has an iris ring, set the lens to automatic aperture.",
   "In Camera Setup, set Iris Mode to Manual.",
   "Turn the grip control dial. From the factory it changes the iris."
  ],
  "c": [
   "gdial",
   "b5"
  ],
  "go": "camera|Iris Mode",
  "p": [
   83,
   84,
   203
  ]
 },
 {
  "n": "Set the white balance with a white or grey card",
  "say": "white card, custom white balance, calibrate, witbalans",
  "steps": [
   "Press FUNC until the white balance is orange and choose A or B.",
   "Fill the middle of the picture with a grey card or white object, in the light you will use.",
   "Press button 13 and wait until the icon stops flashing."
  ],
  "c": [
   "b11",
   "b13"
  ],
  "p": [
   87,
   88
  ]
 },
 {
  "n": "Set the shutter speed or angle",
  "say": "shutter, flicker, motion blur, sluitertijd, flikkeren",
  "steps": [
   "Choose the kind of shutter at Shutter Mode: Speed or Angle.",
   "Press FUNC until the shutter is orange, change the value and press SET.",
   "If lamps make the picture flicker, use Speed: 1/50 or 1/100 with 50 Hz mains, 1/60 or 1/120 with 60 Hz mains."
  ],
  "c": [
   "b11"
  ],
  "go": "camera|Shutter Mode",
  "p": [
   77,
   78,
   62
  ]
 },
 {
  "n": "Check whether the picture is sharp",
  "say": "focus, peaking, magnify, blurry, scherpstellen, onscherp",
  "steps": [
   "Press MAGN. to enlarge the picture. Press SET for 2, 5 or 10 times. Press MAGN. again to stop.",
   "To mark the sharp edges, set Peaking: LCD to On in Assistance Functions."
  ],
  "c": [
   "b2",
   "setb"
  ],
  "go": "assist|Peaking: LCD",
  "p": [
   92
  ]
 },
 {
  "n": "Keep a moving subject in focus",
  "say": "autofocus, tracking, af, follow focus, automatisch scherpstellen",
  "steps": [
   "Set the lens to autofocus.",
   "Set Continuous AF to Enable in Camera Setup.",
   "Press AF LOCK to hold the focus where it is. Press it again to let the camera focus."
  ],
  "c": [
   "b6"
  ],
  "go": "camera|Continuous AF",
  "p": [
   93,
   95
  ]
 },
 {
  "n": "See which parts are too bright",
  "say": "zebra, false color, overexposed, clipping, overbelicht, te licht",
  "steps": [
   "In Assistance Functions, set Zebra: LCD to On. Stripes mark the bright parts.",
   "Choose the level at Zebra 1 Level or Zebra 2 Level.",
   "Or set False Color: LCD to On. Red means that white is clipped."
  ],
  "c": [
   "lcd"
  ],
  "go": "assist|Zebra: LCD",
  "p": [
   103
  ]
 },
 {
  "n": "Use the viewfinder instead of the screen",
  "say": "evf, screen stays black, no picture on lcd, zoeker, scherm blijft zwart",
  "steps": [
   "Look into the viewfinder. It switches on by itself.",
   "Turn the dioptric knob until it looks sharp.",
   "If the wrong one comes on, choose what you want at LCD/VF Output."
  ],
  "c": [
   "evf",
   "dioptric",
   "eyesensor"
  ],
  "go": "mon|LCD/VF Output",
  "p": [
   35
  ]
 },
 {
  "n": "Connect a microphone and set the sound level",
  "say": "external mic, audio level, volume, too loud, no sound, microfoon, geluid",
  "steps": [
   "Connect the microphone to the MIC terminal.",
   "In Audio Setup, set Audio Rec Level CH1/CH2 to Manual and change CH1/CH2 Level. 50 is 0 dB.",
   "The meter on the screen should pass the -18 dB mark only now and then."
  ],
  "c": [
   "mic35",
   "phones"
  ],
  "go": "audio|CH1/CH2 Level",
  "p": [
   109,
   110
  ]
 },
 {
  "n": "Start with a new memory card",
  "say": "format card, initialize, sd, cfexpress, geheugenkaart, formatteren",
  "steps": [
   "Slide the card cover open. CFexpress goes in the rear slot, SD in the front slot, labels facing you.",
   "In the menu, choose Recording/Media Setup, then Initialize Media.",
   "Choose the card and confirm. Everything on it is erased."
  ],
  "c": [
   "carddoor",
   "slot1",
   "slot2"
  ],
  "go": "rec|Initialize Media",
  "p": [
   38,
   39
  ]
 },
 {
  "n": "Record on two cards at once",
  "say": "backup, double slot recording, proxy, relay, twee kaarten, reservekopie",
  "steps": [
   "Put a CFexpress card in slot 1 and an SD card in slot 2.",
   "Choose what the other card does at 2nd Card Rec Functions. Double Slot Recording makes a second copy."
  ],
  "c": [
   "slot1",
   "slot2"
  ],
  "go": "rec|2nd Card Rec Functions",
  "p": [
   42,
   43
  ]
 },
 {
  "n": "Film in slow motion",
  "say": "high frame rate, 120 fps, overcrank, slowmotion, vertraagd",
  "steps": [
   "Set Recording Mode to Slow & Fast Motion.",
   "Choose the speed at Slow & Fast Frame Rate.",
   "Press REC."
  ],
  "c": [
   "rec"
  ],
  "go": "rec|Recording Mode",
  "p": [
   42,
   120
  ]
 },
 {
  "n": "Send the picture to a monitor or recorder",
  "say": "hdmi output, no picture, external recorder, geen beeld, uitgang",
  "steps": [
   "Connect a micro HDMI cable to HDMI OUT.",
   "In System Setup, choose the signal at HDMI Output Signal.",
   "To send the time code too, set HDMI Time Code to On in Recording/Media Setup."
  ],
  "c": [
   "hdmi"
  ],
  "go": "sys|HDMI Output Signal",
  "p": [
   155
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
   104,
   106,
   107
  ]
 },
 {
  "n": "Run the camera from the mains or over USB",
  "say": "power adapter, charge, battery empty, opladen, netstroom",
  "steps": [
   "For the mains, use the DR-E6C DC coupler with the CA-946 AC adapter, sold separately.",
   "For USB, leave a battery in and connect the PD-E2 or PD-E1 adapter to the USB terminal.",
   "With USB, VIDEO powers the camera and OFF charges the battery."
  ],
  "c": [
   "usb",
   "battery",
   "dchole"
  ],
  "go": "sys|Power Source Navigation",
  "p": [
   18,
   216
  ]
 },
 {
  "n": "Stop the fan noise while recording",
  "say": "quiet fan, noise in sound, ventilator, stil, geluid van de fan",
  "steps": [
   "In System Setup, set Fan Mode to Automatic. The fan then stops while you record.",
   "It starts again if the camera gets too hot."
  ],
  "c": [
   "exhaust",
   "intake"
  ],
  "go": "sys|Fan Mode",
  "p": [
   48
  ]
 },
 {
  "n": "Use the camera as a web camera",
  "say": "webcam, usb, computer, streaming, teams, zoom",
  "steps": [
   "In System Setup, set USB Mode to Video Output (UVC).",
   "Connect the USB terminal to the computer with the supplied cable or a Canon cable.",
   "Open your video program on the computer. Only the picture is sent, no sound."
  ],
  "c": [
   "usb"
  ],
  "go": "sys|USB Mode",
  "p": [
   127
  ]
 },
 {
  "n": "Make another button a REC button",
  "say": "front record button, second rec, opnameknop, extra opname",
  "steps": [
   "In System Setup, set Assign. Button 10 as REC or Assign. Button 13 as REC to On.",
   "Press that button to start and stop recording."
  ],
  "c": [
   "b10",
   "b13"
  ],
  "go": "sys|Assign. Button 10 as REC",
  "p": [
   129,
   204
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
   129
  ]
 }
],
 controls:window.R5C_CONTROLS,
 menus:{frame:"menu.html",title:"Practice screen and menus",intro:"This copy follows the pictures and menu tables in the manual: the same menus, names and order. Use the buttons under the screen like those on the camera, or tap the 3D model. Settings start at the factory values that the manual marks. With the button Browser Remote web page at the top you see the page that the camera shows in a browser.",
  tabs:window.R5C_MENUS.map(t=>({n:t.n,p:t.p,what:t.what,items:t.items.map(x=>({...x,opts:x.fn?"one of the assignable functions on pages 130 to 132":x.opts}))}))},
 gaps:[
  "Browser Remote (manual p. 185 to 191): the copy of the web page shows only the screens and values that the manual pictures. The live picture is an empty frame, and lists that the manual does not picture are left out or shown as plain buttons below the page.",
 "The outside of the model follows the dimension drawings in the manual (p. 251) and Canon’s product photos. The depth behind the terminal covers, the inside of the card slots and of the battery compartment, the parts behind the screen, the colours of the battery and the way the opened covers stand were judged by eye.",
 "The inside of the remote control terminal is not pictured, so its cover stays closed.",
 "The maker’s name is left off the model and the HDMI logo is written as plain text.",
 "The model does not show the screen turning over, the shutter closing or the fan running.",
 "This guide covers VIDEO mode. PHOTO mode gives some buttons another name and function. Canon describes it in a separate manual.",
 "The manual pictures no menu page. Canon’s product page shows one, the first page of the assignable buttons, so MENU opens that page here. All other menus are shown as a plain list.",
 "Not drawn: pages 2 and 3 of the recording settings, the status screens, the choice of index screens, and the look of the waveform and the vectorscope.",
 "The signs for the tele-converter, the look file and the optical stabiliser are listed in the manual without a place on the screen, so they are left out.",
 "The screen is 3:2. The manual does not say where a wider picture sits on it. The practice screen puts it in the middle.",
 "The manual does not say exactly which signs stay on the screen at each DISP level, and it does not list the steps of the clear scan setting. The practice screen uses only values that the manual names.",
 "The practice screen starts with the aperture, ISO and shutter from the pictures in the manual (F1.4, ISO 200, 180.00°, p. 61). The manual does not say which values a new camera has.",
 "Focal length, minutes left on the card and battery time depend on the lens, card and battery. The practice screen shows --- for them.",
 "The picture in the practice screen is our own test picture. Effects on the picture, such as gain or colour, are not imitated."
],
 modelNote:"The camera is built from the maker’s dimension drawings: 141.3 mm wide, 100.9 mm high and 111 mm deep. Buttons, labels and connectors were compared with the maker’s photos.",
 build:window.R5C_BUILD
});}

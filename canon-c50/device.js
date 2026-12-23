/* Canon EOS C50 guide. Controls: controls.js. Settings: menus.js, practice screen: menu.html and lcd.js. Model: model.js. */
{const UM="https://gdlp01.c-wss.com/gds/3/0300052803/04/eosc50-aug4-video-en.pdf";
Guide({title:"Canon EOS C50",maker:"Canon",example:"set the white balance with a card",
 intro:"Small cinema camera with a full-frame sensor and an RF lens mount. Turn the model, tap a button, lamp or connector to read what it does, and try its screen and menus. This guide covers VIDEO mode.",
 manual:{url:UM,name:"EOS C50 Advanced User Guide, VIDEO Edition (PDF)",date:"firmware 1.0.7.1",page:p=>UM+"#page="+p},
 sources:[{n:"EOS C50 product page with photos, used for the shape, the colours and one menu page",url:"https://asia.canon/en/business/eos-c50/main/product"},{n:"Canon support page where this manual comes from",url:"https://asia.canon/en/support/0305280301"},{n:"The separate manual for PHOTO mode",url:"https://asia.canon/en/support/0305282501"}],
 dist:14,center:[0,0,0],floor:-2.6,
 views:{front:{n:"Front",az:28,el:12},left:{n:"Terminal side",az:90,el:3},rear:{n:"Rear",az:180,el:6},right:{n:"Grip side",az:-90,el:5},top:{n:"Top",az:180,el:84},under:{n:"Underside",az:0,el:-80}},
 groups:[{id:"rear",n:"Screen and rear buttons",zoom:7},{id:"top",n:"Top",zoom:7},{id:"front",n:"Front and lens mount",zoom:8},{id:"grip",n:"Grip",zoom:8},{id:"card",n:"Cards and battery",zoom:8},{id:"term",n:"Connectors",zoom:7},{id:"under",n:"Body and underside",zoom:9},{id:"handle",n:"Handle and microphone holder",zoom:8},{id:"audio",n:"Sound inputs and controls on the handle",zoom:6}],
 extras:[{id:"handle",n:"Handle and microphone holder"},{id:"open",n:"Open terminal covers"},{id:"lcd",n:"Open screen"},{id:"cards",n:"Open card cover"},{id:"batt",n:"Open battery cover"},{id:"shoe",n:"Without shoe cover"},{id:"audl",n:"Open sound controls cover"}],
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
   78,
   61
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
   82,
   83
  ]
 },
 {
  "n": "Set the white balance with a white or grey card",
  "say": "white card, custom white balance, calibrate, witbalans",
  "steps": [
   "Press FUNC until the white balance is orange and choose A or B.",
   "Fill the middle of the picture with a grey card or white object, in the light you will use.",
   "Press button 14 and wait until the icon stops flashing."
  ],
  "c": [
   "b11",
   "b14"
  ],
  "p": [
   86,
   87
  ]
 },
 {
  "n": "Set the shutter speed or angle",
  "say": "shutter, flicker, motion blur, sluitertijd, flikkeren",
  "steps": [
   "Set Shutter Mode to Manual and choose Speed or Angle at Shutter Manual.",
   "Press FUNC until the shutter is orange, change the value and press SET."
  ],
  "c": [
   "b11"
  ],
  "go": "camera|Shutter Manual",
  "p": [
   75,
   61
  ]
 },
 {
  "n": "Check whether the picture is sharp",
  "say": "focus, peaking, magnify, blurry, scherpstellen, onscherp",
  "steps": [
   "Press PEAKING to mark the sharp edges.",
   "Press MAGN. to enlarge the picture. Press SET for 2, 5 or 10 times.",
   "Press the same buttons again to switch both off."
  ],
  "c": [
   "b9",
   "b2",
   "setb"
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
   "Set Continuous AF to Enable in Camera Setup.",
   "Press AF LOCK to hold the focus where it is. Press it again to let the camera focus."
  ],
  "c": [
   "b12"
  ],
  "go": "camera|Continuous AF",
  "p": [
   92,
   93
  ]
 },
 {
  "n": "Zoom with the lever",
  "say": "servo zoom, zoom speed, inzoomen, zoomsnelheid",
  "steps": [
   "Attach a lens or lens adapter that can zoom by motor and set the lens to SERVO.",
   "Push the lever towards T to zoom in or towards W to zoom out.",
   "Set the two speeds of the lever at Speed Level (Camera), and the one of the handle at Speed Level (Handle)."
  ],
  "c": [
   "zoom",
   "hzoom"
  ],
  "go": "camera|Optical Zoom Speed: Speed Level (Camera) level 1",
  "p": [
   98,
   99
  ]
 },
 {
  "n": "Connect a microphone with 48 V phantom power",
  "say": "xlr, condenser mic, 48v, no sound, microfoon, fantoomvoeding",
  "steps": [
   "Attach the handle unit. The XLR inputs are on it.",
   "Switch the camera off and set the INPUT switch to MIC.",
   "Connect the microphone to INPUT 1 or INPUT 2.",
   "Set the switch to MIC+48V, and HANDLE INPUT 1/2 to ON."
  ],
  "c": [
   "input1",
   "in1",
   "input2",
   "in2",
   "hin"
  ],
  "p": [
   110,
   111
  ]
 },
 {
  "n": "Put one microphone on two channels",
  "say": "safety track, backup level, one mic, twee kanalen, reservespoor",
  "steps": [
   "Connect the microphone to INPUT 1.",
   "In Audio Setup, set CH2 Input to INPUT 1.",
   "Set a different level for each channel with the CH1 and CH2 dials."
  ],
  "c": [
   "input1",
   "ch1",
   "ch2"
  ],
  "go": "audio|CH2 Input",
  "p": [
   111,
   113
  ]
 },
 {
  "n": "Set the sound level by hand",
  "say": "audio level, volume, too loud, too soft, geluid, niveau",
  "steps": [
   "With the handle on: set the level switch of the channel to M and turn its dial. 5 is 0 dB.",
   "Without the handle: set the level in the menu at Audio Rec Level.",
   "The meter on the screen should pass the -18 dB mark only now and then."
  ],
  "c": [
   "ch1am",
   "ch1",
   "ch2am",
   "ch2"
  ],
  "go": "audio|Audio Rec Level",
  "p": [
   112,
   113
  ]
 },
 {
  "n": "Start with a new memory card",
  "say": "format card, initialize, sd, cfexpress, geheugenkaart, formatteren",
  "steps": [
   "Slide the card cover open. CFexpress goes in slot 1 at the back, SD in slot 2 in front, labels facing you.",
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
   39,
   40
  ]
 },
 {
  "n": "Record on two cards at once",
  "say": "backup, double slot recording, proxy, relay, vertical crop, twee kaarten, reservekopie",
  "steps": [
   "Put a CFexpress card in slot 1 and an SD card in slot 2.",
   "Choose what the second card does at 2nd Card Rec Functions. Double Slot Recording makes a second copy."
  ],
  "c": [
   "slot1",
   "slot2",
   "access"
  ],
  "go": "rec|2nd Card Rec Functions",
  "p": [
   43,
   44
  ]
 },
 {
  "n": "Record an upright picture at the same time",
  "say": "vertical video, 9:16, social media, crop, reels, staand beeld, verticaal",
  "steps": [
   "Put a card in each slot. The upright clip goes to card 2.",
   "Set Sensor Mode to Full Frame or Super 35mm (Cropped).",
   "Set 2nd Card Rec Functions to Main / Crop Rec and choose the resolution of the second card.",
   "Move the cut-out at Crop Setting: Position."
  ],
  "c": [
   "slot2"
  ],
  "go": "rec|2nd Card Rec Functions",
  "p": [
   72
  ]
 },
 {
  "n": "Send the picture to a monitor or recorder",
  "say": "hdmi output, no picture, external recorder, geen beeld, uitgang",
  "steps": [
   "Connect an HDMI cable to HDMI OUT.",
   "In System Setup, set HDMI Output to On.",
   "Choose the signal at HDMI Output Signal."
  ],
  "c": [
   "hdmi"
  ],
  "go": "sys|HDMI Output Signal",
  "p": [
   157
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
   106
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
   "b6"
  ],
  "go": "btn|Camera 6",
  "p": [
   131
  ]
 }
],
 controls:window.C50_CONTROLS,
 menus:{frame:"menu.html",title:"Practice screen and menus",intro:"This copy follows the pictures and menu tables in the manual: the same menus, names and order. Use the buttons under the screen like those on the camera, or tap the 3D model. Settings start at the factory values that the manual marks.",
  tabs:window.C50_MENUS.map(t=>({n:t.n,p:t.p,what:t.what,items:t.items.map(x=>({...x,opts:x.fn?"one of the assignable functions on pages 132 to 134":x.opts}))}))},
 gaps:[
 "The outside of the model follows the dimension drawings in the manual (p. 252, 253) and Canon’s product photos. The depth behind the terminal covers, the inside of the card slots and of the battery compartment, the plug of the handle, the parts behind the screen, the colours of the battery and the way the opened covers stand were judged by eye.",
 "The maker’s name is left off the model and the HDMI logo is written as plain text.",
 "The model does not show the screen turning over or the fan running.",
 "This guide covers VIDEO mode. PHOTO mode gives some buttons another name and function. Canon describes it in a separate manual.",
 "The manual pictures some screens only. Menu pages that it does not picture are shown as a plain list. Canon’s product page shows one real menu page, the one for the zoom speed, so MENU opens that page here.",
 "Not drawn: pages 2 and 3 of the recording settings, the status screens, the choice of index screens, and the look of the waveform and the vectorscope.",
 "The screen is 3:2. The manual does not say where a wider picture sits on it. The practice screen puts it in the middle.",
 "The manual does not say exactly which signs stay on the screen at each DISP level, and it gives no full list of the shutter speeds and aperture steps. The practice screen uses only values that the manual names.",
 "The manual does not state the factory setting for the base ISO and the bit rate, so those start blank.",
 "The manual does not say how the switches and the REC lock lever on the handle stand in a new camera. The practice copy starts with HANDLE INPUT 1/2 at ON, both inputs at LINE, both channels at A and the REC lock lever open.",
 "The manual does not say which way the lock lever of the REC button moves.",
 "Focal length, minutes left on the card and battery time depend on the lens, card and battery. The practice screen shows --- for them.",
 "The picture in the practice screen is our own test picture. Effects on the picture, such as gain or colour, are not imitated."
],
 modelNote:"The camera is built from the maker’s dimension drawings: 142 mm wide, 88 mm high and 95 mm deep without accessories. Buttons, labels and connectors were compared with the maker’s photos.",
 build:window.C50_BUILD
});}

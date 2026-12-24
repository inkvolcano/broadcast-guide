/* Canon EOS C70 guide. Controls: controls.js. Settings: menus.js, practice screen: menu.html and lcd.js. Model: model.js. */
{const UM="https://gdlp01.c-wss.com/gds/4/0300040134/12/eosc70-im13-en.pdf";
Guide({title:"Canon EOS C70",maker:"Canon",example:"set the white balance with a card",
 intro:"Cinema camera with a Super 35 mm sensor and an RF lens mount. Turn the model, tap a button, lamp or connector to read what it does, and try its screen and menus.",
 manual:{url:UM,name:"EOS C70 Instruction Manual (PDF)",date:"November 2025",page:p=>UM+"#page="+p},
 sources:[{n:"EOS C70 product page with photos, used only for the shape and colours",url:"https://asia.canon/en/business/eos-c70/main/product"}],
 dist:17,center:[0,0,0],floor:-3.85,
 views:{front:{n:"Front",az:32,el:12},left:{n:"Terminal side",az:90,el:3},rear:{n:"Rear",az:180,el:6},right:{n:"Grip side",az:-90,el:5},top:{n:"Top",az:180,el:84},under:{n:"Underside",az:0,el:-80}},
 groups:[{id:"side",n:"Button side",zoom:7},{id:"term",n:"Connectors",zoom:7},{id:"front",n:"Front and lens mount",zoom:8},{id:"grip",n:"Grip side",zoom:8},{id:"top",n:"Top",zoom:7},{id:"rear",n:"Screen and rear buttons",zoom:7},{id:"audio",n:"Sound controls behind the screen",zoom:6},{id:"card",n:"Cards and battery",zoom:8},{id:"under",n:"Body and underside",zoom:9},{id:"handle",n:"Handle and microphone holder",zoom:8}],
 extras:[{id:"open",n:"Open terminal covers"},{id:"lcd",n:"Open screen"},{id:"cards",n:"Open card door"},{id:"batt",n:"Without battery"},{id:"handle",n:"Handle and microphone holder"},{id:"belt",n:"Grip belt"},{id:"cap",n:"Body cap"}],
 tasks:[
 {
  "n": "Lower or raise the ISO or gain by hand",
  "say": "less gain, more gain, iso, brighter, darker, noise, gain omlaag, minder gain, meer gain",
  "steps": [
   "In Camera Setup, choose ISO or Gain at ISO/Gain and set ISO/Gain Mode to Manual.",
   "Press FUNC until the ISO or gain value is chosen.",
   "Change it with the joystick or the SELECT dial and press SET."
  ],
  "c": [
   "b9",
   "joy",
   "setb"
  ],
  "go": "camera|ISO/Gain Mode",
  "p": [
   67,
   55
  ]
 },
 {
  "n": "Open or close the aperture by hand",
  "say": "iris, exposure, f-stop, diafragma, belichting",
  "steps": [
   "If the lens has an iris ring, set the lens to automatic aperture.",
   "In Camera Setup, set Iris Mode to Manual.",
   "Turn the front control dial. From the factory it changes the iris."
  ],
  "c": [
   "fdial",
   "b7"
  ],
  "go": "camera|Iris Mode",
  "p": [
   71,
   72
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
   70
  ]
 },
 {
  "n": "Set the white balance with a white or grey card",
  "say": "white card, custom white balance, calibrate, witbalans",
  "steps": [
   "Press button 1 (WB) and choose A or B.",
   "Fill the middle of the picture with a grey card or white object, in the light you will use.",
   "Press button 2 and wait until the icon stops flashing."
  ],
  "c": [
   "b1",
   "b2"
  ],
  "p": [
   75,
   76
  ]
 },
 {
  "n": "Set the shutter speed or angle",
  "say": "shutter, flicker, motion blur, sluitertijd, flikkeren",
  "steps": [
   "Choose Speed or Angle at Shutter Mode.",
   "Press FUNC until the shutter is chosen, change the value and press SET.",
   "If lamps flicker, try 1/50 or 1/100 with 50 Hz mains and 1/60 or 1/120 with 60 Hz."
  ],
  "c": [
   "b9"
  ],
  "go": "camera|Shutter Mode",
  "p": [
   65,
   66,
   55
  ]
 },
 {
  "n": "Check whether the picture is sharp",
  "say": "focus, peaking, magnify, blurry, scherpstellen, onscherp",
  "steps": [
   "Press PEAKING to mark the sharp edges.",
   "Press MAGN. to enlarge the picture. Press SET for 5 or 10 times.",
   "Press the same buttons again to switch both off."
  ],
  "c": [
   "b3",
   "b8",
   "setb"
  ],
  "go": "assist|Peaking",
  "p": [
   80,
   81
  ]
 },
 {
  "n": "Let the camera focus once",
  "say": "one shot autofocus, af button, scherpstellen met een knop",
  "steps": [
   "Set the lens to autofocus.",
   "Set AF Mode to One Shot in Camera Setup.",
   "Hold the ONE-SHOT AF button until the frame turns green."
  ],
  "c": [
   "b10"
  ],
  "go": "camera|AF Mode",
  "p": [
   81
  ]
 },
 {
  "n": "Keep a moving subject in focus",
  "say": "autofocus, tracking, af, follow focus, automatisch scherpstellen",
  "steps": [
   "Set the lens to autofocus.",
   "Set AF Mode to Continuous in Camera Setup.",
   "Press AF LOCK to hold the focus where it is. Press it again to let the camera focus."
  ],
  "c": [
   "b12"
  ],
  "go": "camera|AF Mode",
  "p": [
   82,
   83
  ]
 },
 {
  "n": "Find parts that are too bright",
  "say": "zebra, overexposed, exposure, highlights, overbelicht",
  "steps": [
   "Press ZEBRA to put stripes over bright parts.",
   "Choose Zebra 1, Zebra 2 or both, and their levels, in Assistance Functions.",
   "Press WFM for a waveform monitor or vectorscope."
  ],
  "c": [
   "b6",
   "b4"
  ],
  "go": "assist|Zebra",
  "p": [
   92,
   105
  ]
 },
 {
  "n": "Connect a microphone with 48 V phantom power",
  "say": "xlr, condenser mic, 48v, no sound, microfoon, fantoomvoeding",
  "steps": [
   "Switch the camera off and set the INPUT switch to MIC.",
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
   98,
   99,
   100
  ]
 },
 {
  "n": "Set the sound level by hand",
  "say": "audio level, volume, too loud, too soft, geluid, niveau",
  "steps": [
   "Open the screen. The sound controls are behind it.",
   "Set the level switch of the channel to M.",
   "Turn its dial. 5 is 0 dB.",
   "The meter on the screen should pass the -18 dB mark only now and then."
  ],
  "c": [
   "ch1am",
   "ch1",
   "ch2am",
   "ch2"
  ],
  "p": [
   101
  ]
 },
 {
  "n": "Start with a new SD card",
  "say": "format card, initialize, sd, geheugenkaart, formatteren",
  "steps": [
   "Open the card door and push the card in until it clicks, with the label away from the lens side.",
   "In the menu, choose Recording/Media Setup, then Initialize Media.",
   "Choose the card and then OK. Everything on it is erased."
  ],
  "c": [
   "carddoor",
   "slota",
   "slotb"
  ],
  "go": "rec|Initialize Media",
  "p": [
   35
  ]
 },
 {
  "n": "Record on two cards at once",
  "say": "backup, double slot recording, proxy, relay, twee kaarten, reservekopie",
  "steps": [
   "Put a card in slot A and in slot B.",
   "Choose what the second card does at 2nd Card Rec Functions."
  ],
  "c": [
   "slota",
   "slotb",
   "access"
  ],
  "go": "rec|2nd Card Rec Functions",
  "p": [
   38,
   39
  ]
 },
 {
  "n": "Send the picture to a monitor over HDMI",
  "say": "hdmi output, no picture, monitor, recorder, geen beeld, uitgang",
  "steps": [
   "Connect an HDMI cable to HDMI OUT.",
   "Choose the highest resolution at HDMI Max Res. and the scan mode at HDMI Scan Mode.",
   "To hide the information on the monitor, set OSD Output: HDMI to Off."
  ],
  "c": [
   "hdmi"
  ],
  "go": "sys|HDMI Max Res.",
  "p": [
   144,
   145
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
   95
  ]
 },
 {
  "n": "Control the camera from a web browser",
  "say": "browser remote, network, wifi, lan, bediening op afstand, tablet",
  "steps": [
   "Connect a Wi-Fi or Ethernet adapter to the USB terminal.",
   "Set Network to Enable and choose a connection setting that uses Browser Remote.",
   "Find the address on the Network Settings status screen and open it in the browser."
  ],
  "c": [
   "usb"
  ],
  "go": "net|Network",
  "p": [
   11,
   158,
   175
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
   "b11"
  ],
  "go": "btn|Camera 11",
  "p": [
   119
  ]
 }
],
 controls:window.C70_CONTROLS,
 menus:{frame:"menu.html",title:"Practice screen and menus",intro:"This copy follows the pictures and menu tables in the manual: the same menus, names and order. Use the buttons under the screen like those on the camera, or tap the 3D model. Settings start at the factory values that the manual marks. With the button Browser Remote web page at the top you see the page that the camera shows in a browser.",
  tabs:window.C70_MENUS.map(t=>({n:t.n,p:t.p,what:t.what,items:t.items.map(x=>({...x,opts:x.fn?"one of the assignable functions on pages 120 to 122":x.opts}))}))},
 gaps:[
  "Browser Remote (manual p. 175 to 181): the copy of the web page shows only the screens and values that the manual pictures. The live picture is an empty frame, and lists that the manual does not picture are left out or shown as plain buttons below the page.",
 "The outside of the model follows the dimension drawings in the manual (p. 233 and 234), its drawings of the parts (p. 11 to 16) and Canon’s product photos. The depth behind the terminal covers, the inside of the card slots and of the battery compartment, the thickness of the grip belt and the colours of the battery were judged by eye.",
 "The maker’s name is left off the model and the HDMI logo is written as plain text.",
 "The model does not show the screen turning over or the fan running.",
 "The manual pictures some screens only. Menu pages that it does not picture are shown as a plain list. Not drawn: pages 2 and 3 of the recording settings, the status screens, the choice of index screens, the upright screen (p. 52), and the waveform and the vectorscope (p. 105).",
 "The manual pictures the slider for ISO only (p. 68). The practice screen uses the same slider for the ND filter, aperture and shutter.",
 "The manual gives no full list of the shutter speeds and aperture steps. The practice screen uses only values that the manual names.",
 "The practice camera has no lens and no subject, so the focus guide always shows the sign for focusing farther (p. 80).",
 "Focal length, minutes left on the card and battery voltage depend on the lens, card and battery. The practice screen shows --- for them.",
 "The manual does not give a start position for the sound switches behind the screen. The practice screen starts with LINE and A, which is our choice.",
 "The picture in the practice screen is our own test picture. Effects on the picture, such as gain or colour, are not imitated."
],
 modelNote:"The camera is built from the maker’s dimension drawings: 160 mm wide, 130 mm high and 116 mm deep without accessories. Buttons, labels and connectors were compared with the maker’s photos.",
 build:window.C70_BUILD
});}

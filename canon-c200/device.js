/* Canon EOS C200 and EOS C200B guide. Controls: controls.js. Settings: menus.js, practice screen: menu.html and lcd.js. Model: model.js. */
{const UM="https://gdlp01.c-wss.com/gds/1/0300032721/05/eosc200-200b-im11-en.pdf";
const menus=frame=>({frame,title:"Practice screen and menus",intro:"This copy follows the pictures and menu tables in the manual: the same menus, names and order. Use the buttons under the screen like those on the camera, or tap the 3D model. Settings start at the factory values that the manual marks. With the button Browser Remote web page at the top you see the page that the camera shows in a browser.",
  tabs:window.C200_MENUS.map(t=>({...t,items:t.items.map(x=>({...x,opts:x.dyn=="fn"?"one of the assignable functions on pages 126 to 128":x.opts}))}))});
Guide({title:"Canon EOS C200 and C200B",maker:"Canon",example:"set the white balance with a card",
 intro:"Two cinema cameras with a Super 35 mm sensor and an EF lens mount. The C200 comes with a viewfinder, monitor, handle and grip. The C200B is the bare body. Turn the model, tap a button, lamp or connector to read what it does, and try its screen and menus.",
 models:[{id:"c200",n:"C200"},{id:"c200b",n:"C200B",over:{menus:menus("menu.html?c200b"),extras:[{id:"kit",n:"Handle and monitor"},{id:"mic",n:"Microphone holder"},{id:"grip",n:"Camera grip"},{id:"ros",n:"Without thumb rest"},{id:"open",n:"Open terminal covers"},{id:"cards",n:"Open card covers"},{id:"audio",n:"Open sound cover"},{id:"batt",n:"Without battery"},{id:"cap",n:"Body cap"},{id:"noarm",n:"Handle without monitor"},{id:"solo",n:"Grip on its own"}]}}],
 manual:{url:UM,name:"EOS C200 / EOS C200B Instruction Manual (PDF)",date:"firmware 1.0.7.1, September 2023",page:p=>UM+"#page="+p},
 sources:[{n:"EOS C200 product page with photos, used only for the shape and colours",url:"https://asia.canon/en/business/eos-c200/main/product"},{n:"Photos of the EOS C200B from a dealer, used only for the shape and colours",url:"https://www.adorama.com/images/Large/cac200b.jpg"}],
 dist:24,center:[.3,.6,1.2],floor:-4,
 views:{front:{n:"Front",az:-36,el:14},left:{n:"Button side",az:90,el:3},rear:{n:"Rear",az:180,el:6,t:[.3,0,1.2]},right:{n:"Grip side",az:-90,el:5},top:{n:"Top",az:180,el:84},under:{n:"Underside",az:0,el:-80}},
 groups:[{id:"side",n:"Button side",zoom:7},{id:"audio",n:"Sound controls",zoom:6},{id:"card",n:"Cards and battery",zoom:8},{id:"term",n:"Connectors",zoom:7},{id:"front",n:"Front and lens mount",zoom:8},{id:"rear",n:"Rear",zoom:7},{id:"grip",n:"Camera grip and grip side",zoom:8},{id:"top",n:"Top",zoom:8},{id:"under",n:"Body and underside",zoom:9},{id:"lcd",n:"LCD monitor",zoom:7},{id:"unit",n:"Arm of the monitor",zoom:7},{id:"handle",n:"Handle and microphone holder",zoom:8}],
 extras:[{id:"kit",n:"Handle and monitor",on:true},{id:"mic",n:"Microphone holder"},{id:"grip",n:"Camera grip",on:true},{id:"ros",n:"Without thumb rest"},{id:"open",n:"Open terminal covers"},{id:"cards",n:"Open card covers"},{id:"audio",n:"Open sound cover"},{id:"batt",n:"Without battery"},{id:"cap",n:"Body cap"},{id:"noarm",n:"Handle without monitor"},{id:"solo",n:"Grip on its own"}],
 tasks:[
 {
  "n": "Lower or raise the ISO or gain by hand",
  "say": "less gain, more gain, iso, brighter, darker, noise, gain omlaag, minder gain, meer gain",
  "steps": [
   "In Camera Setup, choose ISO or Gain at ISO/Gain.",
   "Close the menu and press ISO/GAIN (button 5).",
   "Push the joystick up or down for the value and press it."
  ],
  "c": [
   "b5",
   "joy"
  ],
  "go": "camera|ISO/Gain",
  "p": [
   69,
   66
  ]
 },
 {
  "n": "Open or close the aperture by hand",
  "say": "iris, exposure, f-stop, diafragma, belichting",
  "steps": [
   "In Camera Setup, set Iris Mode to Manual. That is the setting from the factory.",
   "Turn the control dial on the camera or on the grip. From the factory both change the aperture."
  ],
  "c": [
   "cdial",
   "gdial"
  ],
  "go": "camera|Iris Mode",
  "p": [
   72,
   73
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
   71
  ]
 },
 {
  "n": "Set the white balance with a white or grey card",
  "say": "white card, custom white balance, calibrate, witbalans",
  "steps": [
   "Press WB and choose A or B with the joystick.",
   "Fill the whole screen with a grey card or white object, in the light you will use.",
   "Press the white balance adjustment button (INDEX) and wait until the icon stops flashing."
  ],
  "c": [
   "wb",
   "wbset",
   "joy"
  ],
  "p": [
   77,
   78
  ]
 },
 {
  "n": "Set the shutter speed or angle",
  "say": "shutter, motion blur, sluitertijd, sluiterhoek",
  "steps": [
   "In Camera Setup, choose Speed or Angle at Shutter Mode.",
   "Close the menu, press SHUTTER (button 6) and change the value with the joystick."
  ],
  "c": [
   "b6",
   "joy"
  ],
  "go": "camera|Shutter Mode",
  "p": [
   67,
   68
  ]
 },
 {
  "n": "Stop lamps from flickering",
  "say": "flicker, led light, fluorescent, flikkeren, strepen",
  "steps": [
   "Set Shutter Mode to Speed.",
   "Press SHUTTER (button 6) and choose a value that fits the mains: 1/50 or 1/100 for 50 Hz, 1/60 or 1/120 for 60 Hz."
  ],
  "c": [
   "b6"
  ],
  "go": "camera|Shutter Mode",
  "p": [
   68
  ]
 },
 {
  "n": "Check whether the picture is sharp",
  "say": "focus, peaking, magnify, blurry, scherpstellen, onscherp",
  "steps": [
   "Press PEAKING (button 2) to mark the sharp edges.",
   "Press MAGN. (button 1) to enlarge the picture. Press the joystick to enlarge it more.",
   "Press the same buttons again to switch both off."
  ],
  "c": [
   "b2",
   "b1"
  ],
  "go": "assist|Peaking",
  "p": [
   83
  ]
 },
 {
  "n": "Let the camera focus once",
  "say": "autofocus, one shot, af, automatisch scherpstellen",
  "steps": [
   "Set the lens to AF.",
   "In Camera Setup, set AF Mode to One Shot.",
   "Hold ONE-SHOT AF (button 11) until the frame turns green."
  ],
  "c": [
   "b11"
  ],
  "go": "camera|AF Mode",
  "p": [
   84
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
   91
  ]
 },
 {
  "n": "Record in RAW with a small copy",
  "say": "raw, proxy, cfast, cinema raw light, kopie, montage",
  "steps": [
   "Put a CFast card in its slot and an SD card in slot A or B.",
   "In Recording/Media Setup, set Main Rec Format to RAW (CFast).",
   "Choose MP4 or XF-AVC at Sub Rec Format.",
   "Press REC. The RAW clip goes to the CFast card, the 2K copy to the SD card."
  ],
  "c": [
   "cfslot",
   "sdslota",
   "rec"
  ],
  "go": "rec|Main Rec Format",
  "p": [
   64,
   113
  ]
 },
 {
  "n": "Film in slow motion",
  "say": "high frame rate, slowmotion, vertraagd, 120 fps",
  "steps": [
   "Set Main Rec Format to MP4 or XF-AVC. Slow motion does not work with RAW.",
   "At Recording Mode, choose Slow Motion Recording.",
   "Press REC. The clip has no sound."
  ],
  "c": [
   "rec"
  ],
  "go": "rec|Recording Mode",
  "p": [
   114,
   115
  ]
 },
 {
  "n": "Connect a microphone with 48 V phantom power",
  "say": "xlr, condenser mic, 48v, no sound, microfoon, fantoomvoeding",
  "steps": [
   "Set the upper switch of the input to ANALOG and the other one to MIC.",
   "Connect the microphone to INPUT 1 or INPUT 2.",
   "Set the switch to MIC+48V.",
   "In Audio Setup, choose INPUT Terminals at Select CH1/CH2 Input."
  ],
  "c": [
   "input1",
   "in1a",
   "in1b",
   "input2",
   "in2a",
   "in2b"
  ],
  "go": "audio|Select CH1/CH2 Input",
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
   101
  ]
 },
 {
  "n": "Start with a new card",
  "say": "format card, initialize, cfast, sd, geheugenkaart, formatteren",
  "steps": [
   "Open the cover and put the card in.",
   "In Recording/Media Setup, choose Initialize Media.",
   "Choose CFast, SD Card A or SD Card B and then OK. Everything on it is erased."
  ],
  "c": [
   "doorsw",
   "cfslot",
   "sdslota",
   "sdslotb"
  ],
  "go": "rec|Initialize Media",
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
   "Put an SD card in both slots.",
   "Set Double Slot Recording to On. The same clip goes to both cards."
  ],
  "c": [
   "sdslota",
   "sdslotb"
  ],
  "go": "rec|Double Slot Recording",
  "p": [
   51
  ]
 },
 {
  "n": "Go on with the second card when the first is full",
  "say": "relay recording, card full, kaart vol, doorgaan",
  "steps": [
   "Put an SD card in both slots.",
   "Set Relay Recording to On."
  ],
  "c": [
   "sdslota",
   "sdslotb"
  ],
  "go": "rec|Relay Recording",
  "p": [
   51
  ]
 },
 {
  "n": "Get a picture from SDI",
  "say": "sdi output, no picture, monitor, switcher, geen beeld, uitgang",
  "steps": [
   "Connect a BNC cable to the SDI terminal.",
   "In System Setup, choose the picture size at SDI Output.",
   "To see information on that monitor too, leave OSD Output on."
  ],
  "c": [
   "sdi"
  ],
  "go": "sys|SDI Output",
  "p": [
   152,
   157
  ]
 },
 {
  "n": "Switch on the red recording lamps",
  "say": "tally, on air, lamp, opnamelamp, rood lampje",
  "steps": [
   "In System Setup, set Tally Lamp (Front) or Tally Lamp (Rear) to On."
  ],
  "c": [
   "lampf",
   "lampr"
  ],
  "go": "sys|Tally Lamp (Front)",
  "p": [
   194
  ]
 },
 {
  "n": "Watch a clip again",
  "say": "playback, review, play, terugkijken, afspelen",
  "steps": [
   "Set the switch to MEDIA.",
   "Choose the clip with the joystick.",
   "Press the play button (WB) to play and pause. The stop button (INDEX) goes back."
  ],
  "c": [
   "power",
   "wb",
   "wbset",
   "joy"
  ],
  "p": [
   139,
   141
  ]
 },
 {
  "n": "Adjust the black balance",
  "say": "abb, black level, zwartbalans, noise in black",
  "steps": [
   "Switch the camera off, take off the lens and put on the body cap.",
   "Switch the camera on, open Camera Setup and choose ABB, then OK. It takes about 40 seconds."
  ],
  "c": [
   "bodycap"
  ],
  "go": "camera|ABB",
  "p": [
   53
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
   40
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
   125,
   126
  ]
 }
],
 controls:window.C200_CONTROLS,
 menus:menus("menu.html?c200"),
 gaps:[
  "Browser Remote (manual p. 171 to 181): the copy of the web page shows only the screens and values that the manual pictures. The live picture is an empty frame, and lists that the manual does not picture are left out or shown as plain buttons below the page.",
 "The outside follows the drawings in the manual (p. 12-19), its sizes (p. 227-228) and Canon’s product photos. Judged by eye: the depth behind the terminal covers, the inside of the card slots and battery compartment, the pins of the special connectors, the curve of the grip, the shape of the belt, how the monitor cable runs and the colours of the battery.",
 "The C200B comes without viewfinder, monitor, handle and grip. In this guide you can switch the optional parts on. A rear plate takes the place of the viewfinder.",
 "The large eye cup and the cap of the viewfinder are not in the model.",
 "The maker’s name is left off the model.",
 "The grip, monitor, arm and viewfinder stand in one position. The model does not show them turning, or the fan running.",
 "The manual pictures the recording screen, the index screen, playback and the status pages. Those are copied. It does not picture the menu pages, so the menus are a plain list.",
 "The manual marks Off as the start value of the tally lamps and card lamps (p. 194), but describes them as lighting up (p. 48, 49 and 56). This guide follows the table. You can switch them on with the buttons at each lamp.",
 "Focal length, minutes left on the card and battery time depend on the lens, card and battery. The practice screen shows --- for them.",
 "The manual does not say how the sound switches stand in a new camera, so the starting position in the practice copy is our choice.",
 "The picture in the practice screen is our own test picture. Effects on the picture, such as gain, colour or a LUT, are not imitated. The waveform monitor is not pictured clearly in the manual and not drawn."
],
 modelNote:"The camera is built from the drawings and sizes in the manual: the body of the C200 is 144 mm wide, 153 mm high and 179 mm deep, that of the C200B 144 x 146 x 137 mm. Buttons, labels and connectors were compared with product photos.",
 build:window.C200_BUILD
});}

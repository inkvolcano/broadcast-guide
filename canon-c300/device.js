/* Canon EOS C300 and C300 PL guide. Controls: controls.js. Settings: menus.js, practice screen: menu.html and lcd.js. Model: model.js. */
{const UM="https://gdlp01.c-wss.com/gds/8/0300029268/01/eosc300-300pl-im12-en.pdf";
const menus=(frame,id)=>({frame,title:"Practice screen, rear panel and menus",intro:"This copy follows the pictures and menu tables in the manual: the same menus, names and order. Use the buttons under the screen like those on the camera, or tap the 3D model. Settings start at the factory values that the manual marks.",
  tabs:window.C300_MENUS.map(t=>({...t,items:t.items.filter(x=>!x.m||x.m.includes(id)).map(x=>({...x,opts:x.dyn=="fn"?"one of the assignable functions on pages 114 and 115":x.opts}))}))});
Guide({title:"Canon EOS C300 and C300 PL",maker:"Canon",example:"record on two cards at once",
 intro:"A cinema camera with a Super 35 mm sensor that records Full HD on CF cards. The C300 has an EF lens mount, the C300 PL a PL mount. Both come with a monitor unit, handle and grip. Turn the model, tap a button, lamp or connector to read what it does, and try its screen, rear panel and menus.",
 models:[{id:"c300",n:"C300"},{id:"c300pl",n:"C300 PL",over:{menus:menus("menu.html?c300pl","c300pl")}}],
 manual:{url:UM,name:"EOS C300 / EOS C300 PL Instruction Manual (PDF)",date:"2017",page:p=>UM+"#page="+p},
 sources:[{n:"Product photo of the C300 at the dealer Adorama, used only for the shape and colors",url:"https://www.adorama.com/images/Large/cac300ef.jpg"},{n:"Product photo of the C300 PL at the dealer Adorama, used only for the shape and colors",url:"https://www.adorama.com/images/Large/cac300pl.jpg"}],
 dist:31,center:[0,3.1,1],floor:-4.6,
 views:{front:{n:"Front",az:38,el:14},left:{n:"Button side",az:90,el:3},rear:{n:"Rear",az:180,el:6},right:{n:"Grip side",az:-90,el:5},top:{n:"Top",az:180,el:84},under:{n:"Underside",az:0,el:-80}},
 groups:[{id:"side",n:"Button side",zoom:7},{id:"front",n:"Front and lens mount",zoom:8},{id:"rear",n:"Rear and viewfinder",zoom:7},{id:"card",n:"Cards and battery",zoom:7},{id:"term",n:"Connectors",zoom:7},{id:"grip",n:"Grip and grip side",zoom:8},{id:"top",n:"Top",zoom:8},{id:"under",n:"Body and underside",zoom:9},{id:"ctl",n:"Monitor unit: buttons and sound",zoom:6},{id:"unit",n:"Monitor unit: screen and connectors",zoom:8},{id:"handle",n:"Handle",zoom:8}],
 extras:[{id:"mon",n:"Monitor unit",on:true},{id:"kit",n:"Handle"},{id:"grip",n:"Grip",slot:"grip",on:true},{id:"solo",n:"Grip taken off",slot:"grip"},{id:"ros",n:"Without thumb rest"},{id:"vfup",n:"Viewfinder pulled out and up"},{id:"open",n:"Open terminal covers"},{id:"cards",n:"Open card covers"},{id:"batt",n:"Open battery cover",slot:"batt"},{id:"empty",n:"Without battery",slot:"batt"},{id:"cap",n:"Body cap"}],
 tasks:[
 {
  "n": "Lower or raise the ISO or gain",
  "say": "less gain, more gain, iso, brighter, darker, noise, gain omlaag, minder gain, meer gain",
  "steps": [
   "In Camera Setup, choose ISO or Gain at ISO/Gain, Select.",
   "Press FUNC. until the ISO speed or gain is marked in orange.",
   "Push the joystick up or down, or turn the SELECT dial, and press SET."
  ],
  "c": [
   "func",
   "joy",
   "select"
  ],
  "go": "camera|ISO/Gain: Select",
  "p": [
   61,
   65
  ]
 },
 {
  "n": "Open or close the aperture by hand",
  "say": "iris, exposure, f-stop, diafragma, belichting",
  "steps": [
   "On the C300, set the iris Mode in Camera Setup to Manual. That is the setting from the factory.",
   "Turn the control dial on the camera or on the grip. From the factory both change the aperture.",
   "On the C300 PL you change the aperture on the lens."
  ],
  "c": [
   "cdial",
   "gdial"
  ],
  "go": "other|Custom Function: Control Dial",
  "p": [
   69,
   70
  ]
 },
 {
  "n": "Film in bright sun with an open aperture",
  "say": "nd filter, too bright, overexposed, te licht, zon, grijsfilter",
  "steps": [
   "Press ND FILTER + until the picture is dark enough. The steps are 2, 4 and 6 stops.",
   "If the color changed, measure the white balance again."
  ],
  "c": [
   "ndp",
   "ndm"
  ],
  "p": [
   68
  ]
 },
 {
  "n": "Set the white balance with a white or grey card",
  "say": "white card, custom white balance, calibrate, witbalans",
  "steps": [
   "Press FUNC. until the white balance is marked. Choose A or B with the joystick or SELECT dial and press SET.",
   "Fill the whole screen with a grey card or white object, in the light you will use.",
   "Press the white balance button (INDEX) and wait until the icon stops flashing."
  ],
  "c": [
   "func",
   "wbset",
   "joy",
   "select"
  ],
  "p": [
   75
  ]
 },
 {
  "n": "Set a color temperature in kelvin",
  "say": "kelvin, 5600, 3200, daylight, kleurtemperatuur, witbalans",
  "steps": [
   "Press FUNC. until the white balance is marked and choose the K sign.",
   "Press FUNC. again. Choose a value from 2,000 to 15,000 K and press SET."
  ],
  "c": [
   "func",
   "joy",
   "select"
  ],
  "p": [
   75,
   76
  ]
 },
 {
  "n": "Set the shutter speed or angle",
  "say": "shutter, motion blur, sluitertijd, sluiterhoek, flicker",
  "steps": [
   "In Camera Setup, choose Speed or Angle at the shutter Mode.",
   "Press FUNC. until the shutter is marked.",
   "Choose the value with the joystick or SELECT dial and press SET."
  ],
  "c": [
   "func",
   "joy",
   "select"
  ],
  "go": "camera|Shutter: Mode",
  "p": [
   62,
   63
  ]
 },
 {
  "n": "Change the main settings without the monitor",
  "say": "func button, rear panel, direct setting, zonder scherm, snel instellen",
  "steps": [
   "Press FUNC. The rear panel shows only the setting you can change.",
   "Press FUNC. again for the next setting: white balance, ISO speed or gain, shutter.",
   "Choose the value with the joystick or SELECT dial and press SET."
  ],
  "c": [
   "func",
   "panel",
   "joy"
  ],
  "p": [
   57,
   61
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
  "go": "lcd|Peaking",
  "p": [
   80
  ]
 },
 {
  "n": "See which parts are too bright",
  "say": "zebra, overexposed, blown highlights, overbelicht, te licht",
  "steps": [
   "Press ZEBRA (button 3).",
   "In LCD/VF Setup, choose Zebra 1, Zebra 2 or both at Zebra, Select, and set the level."
  ],
  "c": [
   "b3"
  ],
  "go": "lcd|Zebra: Select",
  "p": [
   85
  ]
 },
 {
  "n": "Record with Canon Log",
  "say": "flat picture, cinema locked, log, grading, dynamic range, kleurcorrectie",
  "steps": [
   "In Camera Setup, set CP CINEMA Locked to On. The screen shows CP LOCKED.",
   "For a better look on the screen while you film, set View Assist. to On in LCD/VF Setup. It does not change the recording."
  ],
  "c": [
   "menu"
  ],
  "go": "camera|CP CINEMA Locked",
  "p": [
   58
  ]
 },
 {
  "n": "Choose the resolution and frame rate",
  "say": "25p, 50i, 23.98, 1080, 720, format, resolutie, beeldsnelheid",
  "steps": [
   "In Other Functions, choose NTSC or PAL at NTSC/PAL.",
   "Choose the quality and picture size at Bit Rate/Resolution.",
   "Choose the rate at Frame Rate. For true 24 frames per second, set 24.00P to On."
  ],
  "c": [
   "menu"
  ],
  "go": "other|Bit Rate/Resolution",
  "p": [
   59,
   60
  ]
 },
 {
  "n": "Film in slow or fast motion",
  "say": "high frame rate, slowmotion, vertraagd, versneld, 60 fps",
  "steps": [
   "Choose a frame rate that ends in P. For up to 60 frames per second, choose 1280x720.",
   "At Slow & Fast Motion, set the S&F Frame Rate. Higher than the frame rate gives slow motion, lower gives fast motion.",
   "Set Special Rec to Slow & Fast Motion and press START/STOP. No sound is recorded."
  ],
  "c": [
   "menu",
   "rrec"
  ],
  "go": "other|Special Rec",
  "p": [
   110,
   111
  ]
 },
 {
  "n": "Start recording 3 seconds before you press",
  "say": "pre-record, missed the moment, buffer, vooropname",
  "steps": [
   "Set Special Rec to Pre Rec.",
   "Press START/STOP. The clip starts about 3 seconds before that moment."
  ],
  "c": [
   "rrec"
  ],
  "go": "other|Special Rec",
  "p": [
   108,
   112
  ]
 },
 {
  "n": "Connect a microphone with 48 V phantom power",
  "say": "xlr, condenser mic, 48v, no sound, microfoon, fantoomvoeding",
  "steps": [
   "Connect the monitor unit with its two cables.",
   "Leave the MIC terminal of the camera empty, because the camera uses that one first.",
   "Set the switch of the channel to MIC and connect the microphone to CH1 or CH2.",
   "Set the switch to MIC+48V.",
   "For one microphone on both channels, use CH1 and set XLR Rec Channel to CH1/CH2."
  ],
  "c": [
   "xlr1",
   "in1",
   "xlr2",
   "in2",
   "mcable"
  ],
  "go": "audio|Audio Input: XLR Rec Channel",
  "p": [
   93,
   94
  ]
 },
 {
  "n": "Set the sound level by hand",
  "say": "audio level, volume, too loud, too soft, geluid, niveau",
  "steps": [
   "Open the protective cover on the monitor unit.",
   "Set the AUDIO LEVEL switch of the channel to M.",
   "Turn its dial. 5 is 0 dB.",
   "The meter should pass the 18 dB mark only now and then."
  ],
  "c": [
   "mcover",
   "ch1am",
   "dial1",
   "ch2am",
   "dial2"
  ],
  "p": [
   95
  ]
 },
 {
  "n": "Start with a new card",
  "say": "format card, initialize, cf card, sd, geheugenkaart, formatteren",
  "steps": [
   "Open the cover and put the card in.",
   "In Other Functions, choose Initialize Media.",
   "Choose CF A, CF B or SD Card and then OK. Everything on it is erased."
  ],
  "c": [
   "cfswa",
   "cfslota",
   "cfslotb",
   "sdslot"
  ],
  "go": "other|Initialize Media: CF A",
  "p": [
   43,
   44,
   45
  ]
 },
 {
  "n": "Record on two cards at once",
  "say": "backup, double slot recording, twee kaarten, reservekopie",
  "steps": [
   "Put a CF card in both slots.",
   "Set Double Slot Rec to On. The same clip goes to both cards."
  ],
  "c": [
   "cfslota",
   "cfslotb"
  ],
  "go": "other|Double Slot Rec",
  "p": [
   46,
   47
  ]
 },
 {
  "n": "Go on with the second card when the first is full",
  "say": "relay recording, card full, kaart vol, doorgaan",
  "steps": [
   "Put a CF card in both slots.",
   "Relay Rec is on from the factory. If you switched it off, set it to On."
  ],
  "c": [
   "cfslota",
   "cfslotb"
  ],
  "go": "other|Relay Rec",
  "p": [
   46
  ]
 },
 {
  "n": "Get a picture on an external monitor",
  "say": "sdi output, hdmi, no picture, geen beeld, uitgang",
  "steps": [
   "Connect the monitor to HD/SD SDI or HDMI OUT.",
   "For SDI, choose HD or SD at SDI Output in Video Setup.",
   "To see the information of the screen there too, set HD Onscreen Disp. to On."
  ],
  "c": [
   "sdi",
   "hdmi"
  ],
  "go": "video|SDI Output",
  "p": [
   142,
   143,
   144
  ]
 },
 {
  "n": "Run several cameras on one reference signal",
  "say": "genlock, sync, black burst, tri-level, multicamera, synchroniseren",
  "steps": [
   "Connect the reference signal to GENLOCK.",
   "Wait about 10 seconds. Gen. shows at the upper right of the screen when the camera follows the signal."
  ],
  "c": [
   "genlock"
  ],
  "go": "other|Genlock Adjust.",
  "p": [
   90,
   91
  ]
 },
 {
  "n": "Take in time code from another device",
  "say": "ltc, timecode, sync audio, tijdcode",
  "steps": [
   "In TC/UB Setup, set the time code Run to Free Run and TC In/Out to In.",
   "Connect the device to TIME CODE. EXT-LOCK shows on the rear panel when the camera follows it."
  ],
  "c": [
   "timecode",
   "panel"
  ],
  "go": "tc|TC In/Out",
  "p": [
   86,
   91
  ]
 },
 {
  "n": "Watch a clip again",
  "say": "playback, review, play, terugkijken, afspelen",
  "steps": [
   "For the last clip, press the review button while you are in CAMERA mode.",
   "For other clips, set the POWER switch to MEDIA and choose the clip with the joystick.",
   "Press the play button to play and pause. The stop button goes back to the index."
  ],
  "c": [
   "review",
   "power",
   "wbset",
   "m11",
   "m14"
  ],
  "p": [
   107,
   129
  ]
 },
 {
  "n": "Adjust the black balance",
  "say": "abb, black level, zwartbalans, noise in black",
  "steps": [
   "Take off the lens and put on the body cap.",
   "Open Camera Setup and choose ABB, then OK. At 23.98P and 24.00P it takes about 40 seconds."
  ],
  "c": [
   "bodycap"
  ],
  "go": "camera|ABB",
  "p": [
   48
  ]
 },
 {
  "n": "Put a lens on the C300 PL",
  "say": "pl mount, cinema lens, lens plaatsen, bayonet",
  "steps": [
   "Set the POWER switch to OFF.",
   "Turn the bayonet ring counter-clockwise and take off the body cap.",
   "Line up a groove of the lens with the index pin and turn the ring clockwise."
  ],
  "c": [
   "plring",
   "plhandle",
   "plpin",
   "pl"
  ],
  "p": [
   36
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
   38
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
   "b1",
   "m10"
  ],
  "go": "other|Assign Button: 10",
  "p": [
   113,
   114
  ]
 }
],
 controls:window.C300_CONTROLS,
 menus:menus("menu.html","c300"),
 gaps:[
 "The outside follows the drawings in the manual (p. 14-21), its sizes (p. 189) and product photos of a dealer. Judged by eye: the depth behind the covers, the inside of the card slots and battery compartment, the pins of the round connectors, the curves of the grip and thumb rest, the depth of the monitor unit, how its cables run and how far the viewfinder pulls out.",
 "A small cover on the grip side and a small window on its shoulder can be seen in the drawings or photos. The manual does not name them, so they are in the model without a name.",
 "Not in the 3D model: the eye cup, the viewfinder cap, the shoulder strap, the 1/4-inch tripod base and the bracket for a wireless transmitter.",
 "The maker’s name is left off the model.",
 "The model does not show the monitor unit and its screen turning.",
 "The manual pictures the recording screen, the rear panel, the index screen, playback and the status pages. Those are copied. It lists the menu settings but does not picture each menu page, so those are a plain list. The clip menu and the choice of index screens are plain buttons.",
 "The status page about GPS is left out, because it appears only with an optional receiver. The app Wi-Fi Remote for a phone, tablet or computer is not copied. It needs an optional transmitter.",
 "Focal length, minutes left on the card and battery time depend on the lens, card and battery. The practice screen shows --- for them. The same goes for the aperture and the date.",
 "The manual does not say how the sound switches and dials stand in a new camera, which white balance is chosen first, which ISO speed or shutter speed it starts with, or which custom picture file is chosen. Those starting positions are our choice. The factory frame rate depends on the region. The practice copy uses 59.94i.",
 "The picture in the practice screen is our own test picture. Effects on the picture, such as gain, color or View Assist., are not imitated. The waveform monitor, vectorscope and edge monitor are not drawn."
],
 modelNote:"The camera is built from the drawings and sizes in the manual: 133 mm wide, 179 mm high and 171 mm deep with the thumb rest, or 177 mm deep for the PL version. Buttons, labels and connectors were compared with product photos.",
 build:window.C300_BUILD
});}

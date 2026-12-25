/* Canon EOS C500 and C500 PL guide. Controls: controls.js. Settings: menus.js, practice screen: menu.html and lcd.js. Model: model.js. */
{const UM="https://gdlp01.c-wss.com/gds/5/0300021155/01/eosc500-500pl-im8a-en.pdf";
const menus=(frame,id)=>({frame,title:"Practice screen, rear panel and menus",intro:"This copy follows the pictures and menu tables in the manual: the same menus, names and order. Use the buttons under the screen like those on the camera, or tap the 3D model. Settings start at the factory values that the manual marks.",
  tabs:window.C500_MENUS.map(t=>({...t,items:t.items.filter(x=>!x.m||x.m.includes(id)).map(x=>({...x,opts:x.dyn=="fn"?"one of the assignable functions on pages 112 and 113":x.opts}))}))});
Guide({title:"Canon EOS C500 and C500 PL",maker:"Canon",example:"connect a 4K recorder",
 intro:"A cinema camera with a Super 35 mm sensor that sends 4K and 2K pictures to an external recorder and records HD on CF cards. The C500 has an EF lens mount, the C500 PL a PL mount. Both come with a monitor unit and handle. Turn the model, tap a button, lamp or connector to read what it does, and try its screen, rear panel and menus.",
 models:[{id:"c500",n:"C500"},{id:"c500pl",n:"C500 PL",over:{menus:menus("menu.html?c500pl","c500pl")}}],
 manual:{url:UM,name:"EOS C500 / EOS C500 PL Instruction Manual (PDF)",page:p=>UM+"#page="+p},
 sources:[{n:"Product photo of the C500 at the dealer Adorama, used only for the shape and colors",url:"https://www.adorama.com/images/Large/cac500ef.jpg"}],
 dist:31,center:[0,3.1,1],floor:-4.6,
 views:{front:{n:"Front",az:38,el:14},left:{n:"Button side",az:90,el:3},rear:{n:"Rear",az:180,el:6},right:{n:"Terminal side",az:-90,el:5},top:{n:"Top",az:180,el:84},under:{n:"Underside",az:0,el:-80}},
 groups:[{id:"side",n:"Button side",zoom:7},{id:"front",n:"Front and lens mount",zoom:8},{id:"rear",n:"Rear and viewfinder",zoom:7},{id:"card",n:"Cards and battery",zoom:7},{id:"term",n:"Connectors",zoom:7},{id:"side2",n:"Fan block, 4K and monitor outputs",zoom:8},{id:"top",n:"Top",zoom:8},{id:"under",n:"Body and underside",zoom:9},{id:"ctl",n:"Monitor unit: buttons and sound",zoom:6},{id:"unit",n:"Monitor unit: screen and connectors",zoom:8},{id:"handle",n:"Handle",zoom:8}],
 extras:[{id:"mon",n:"Monitor unit",on:true},{id:"kit",n:"Handle"},{id:"sdi",n:"MON./3G-SDI cover off"},{id:"vfup",n:"Viewfinder pulled out and up"},{id:"open",n:"Open terminal covers"},{id:"cards",n:"Open card covers"},{id:"batt",n:"Open battery cover",slot:"batt"},{id:"empty",n:"Without battery",slot:"batt"},{id:"cap",n:"Body cap"}],
 tasks:[
 {
  "n": "Connect a 4K or 2K recorder",
  "say": "external recorder, raw recorder, 3g-sdi, 4k recording, recorder aansluiten",
  "steps": [
   "Turn the screw of the MON./3G-SDI cover loose and pull the cover out.",
   "Connect both 3G-SDI terminals to the recorder with two BNC cables.",
   "In 4K/2K/MXF Setup, 3G-SDI Output is on from the factory. If you switched it off, set it to On.",
   "Make a test recording first. For 4K, the recorder must be able to record Canon RAW."
  ],
  "c": [
   "sdiscrew",
   "sdicover",
   "sdi1",
   "sdi2"
  ],
  "go": "fmt|3G-SDI Output",
  "p": [
   41,
   42
  ]
 },
 {
  "n": "Choose between 4K, 2K and HD",
  "say": "system priority, resolution, mxf, format, resolutie kiezen",
  "steps": [
   "In 4K/2K/MXF Setup, choose 4K, 2K or MXF at System Priority. MXF is HD on the CF cards.",
   "In the 4K and 2K modes the camera sends the picture to an external recorder. With a CF card in the camera it also records an MXF clip."
  ],
  "c": [
   "menu"
  ],
  "go": "fmt|System Priority",
  "p": [
   60,
   61,
   63,
   64
  ]
 },
 {
  "n": "Set the resolution and frame rate in 4K or 2K",
  "say": "raw, hraw, 4k1k, rgb444, ycc422, 24p, 60p, beeldsnelheid",
  "steps": [
   "Choose 59.94, 50.00 or 24.00 Hz at System Frequency.",
   "At 4K (4096/3840) or 2K (2048/1920), choose the Mode, the Resolution and the Frame Rate.",
   "HRAW, 4K1K RAW and YCC422 work only at 59.94P or 50.00P."
  ],
  "c": [
   "menu"
  ],
  "go": "fmt|4K (4096/3840): Mode",
  "p": [
   60,
   61,
   62
  ]
 },
 {
  "n": "Set the resolution and frame rate of the CF recording",
  "say": "1080, 720, mxf, bit rate, 50 mbps, 25p, 50i, resolutie",
  "steps": [
   "Set System Priority to MXF.",
   "Choose the quality and picture size at MXF, Bit Rate/Resolution.",
   "Choose the rate at MXF, Frame Rate."
  ],
  "c": [
   "menu",
   "cfslota"
  ],
  "go": "fmt|MXF: Bit Rate/Resolution",
  "p": [
   64,
   65
  ]
 },
 {
  "n": "Change the lens while the camera stays on",
  "say": "lens exchange, swap lens, time code keeps running, lens wisselen",
  "steps": [
   "Hold LENS EXCHANGE (button 5) for 1 second. The LCD screen goes off and the tally lamp starts to flash.",
   "Change the lens.",
   "Press the button again."
  ],
  "c": [
   "b5",
   "tally"
  ],
  "p": [
   34
  ]
 },
 {
  "n": "Put an EF lens on the C500",
  "say": "ef mount, attach lens, mount handle, lens plaatsen",
  "steps": [
   "Set the POWER switch to OFF.",
   "Turn the mount handle clockwise until it stops and take off the body cap.",
   "Line up the red or white mark on the lens with the mark of the same color on the camera.",
   "Do not turn the lens. Turn the mount handle counter-clockwise until it is tight."
  ],
  "c": [
   "mhandle",
   "index",
   "indexs",
   "mount"
  ],
  "p": [
   33
  ]
 },
 {
  "n": "Put a lens on the C500 PL",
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
   35
  ]
 },
 {
  "n": "Show a monitor a normal picture while you film in Canon Log",
  "say": "lut, flat picture, monitor too gray, rec 709, lut op monitor",
  "steps": [
   "Connect the monitor to MON. 1 or MON. 2.",
   "In 4K/2K/MXF Setup, choose BT. 709, Wide DR or DCI at MON. 1 & 2, LUT Select.",
   "Set LUT there to On. HD/SD SDI has its own LUT setting."
  ],
  "c": [
   "mon1",
   "mon2",
   "b6",
   "sdi"
  ],
  "go": "fmt|MON. 1 & 2: LUT",
  "p": [
   147,
   148
  ]
 },
 {
  "n": "Get a picture on an external monitor",
  "say": "sdi output, hdmi, no picture, geen beeld, uitgang",
  "steps": [
   "In the 4K and 2K modes you can use MON. 1 and MON. 2, behind the cover at the back.",
   "In every mode you can use HD/SD SDI or HDMI OUT.",
   "To see the information of the screen on HD/SD SDI or HDMI, set HD Onscreen Disp. to On."
  ],
  "c": [
   "mon1",
   "mon2",
   "sdi",
   "hdmi"
  ],
  "go": "fmt|HD/SD SDI: Output",
  "p": [
   147,
   149,
   150
  ]
 },
 {
  "n": "Clean the filter of the cooling fan",
  "say": "dust, overheating, hot camera, filter, ventilator schoonmaken, te warm",
  "steps": [
   "Switch the camera off and take off the MON./3G-SDI cover.",
   "Hold the top and bottom of the middle opening of the fan cover and take it off. Take out the filter.",
   "Wash it in water or with a mild detergent and let it dry completely.",
   "Put the filter back. Hook the cover behind the lower tabs first, then behind the upper tabs."
  ],
  "c": [
   "sdiscrew",
   "sdicover",
   "fan"
  ],
  "p": [
   197
  ]
 },
 {
  "n": "Make the fan quieter while recording",
  "say": "fan noise, silent, ventilator geluid, stil",
  "steps": [
   "In Other Functions, set Fan to Automatic. That is the setting from the factory.",
   "While you record, the fan stops when the camera is cool enough. In 4K or 2K it can start again after about 10 minutes at 25 °C."
  ],
  "c": [
   "fanblock"
  ],
  "go": "other|Fan",
  "p": [
   59
  ]
 },
 {
  "n": "Lower or raise the ISO or gain",
  "say": "less gain, more gain, iso, brighter, darker, noise, gain omlaag, minder gain, meer gain",
  "steps": [
   "In Camera Setup, choose ISO or Gain at ISO/Gain, Select.",
   "Press FUNC. until the ISO speed or gain is marked in orange.",
   "Push the joystick up or down, or turn the SELECT dial, and press SET. For Canon Log the manual advises ISO 850."
  ],
  "c": [
   "func",
   "joy",
   "select"
  ],
  "go": "camera|ISO/Gain: Select",
  "p": [
   66,
   70
  ]
 },
 {
  "n": "Open or close the aperture",
  "say": "iris, exposure, f-stop, diafragma, belichting",
  "steps": [
   "On the C500, turn the control dial. From the factory it changes the aperture.",
   "On the C500 PL you change the aperture on the lens."
  ],
  "c": [
   "cdial"
  ],
  "go": "other|Custom Function: Control Dial",
  "p": [
   74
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
   73
  ]
 },
 {
  "n": "Set the white balance with a white or gray card",
  "say": "white card, grey card, custom white balance, calibrate, witbalans",
  "steps": [
   "Press FUNC. until the white balance is marked. Choose A or B with the joystick or SELECT dial and press SET.",
   "Fill the whole screen with a gray card or white object, in the light you will use.",
   "Press the white balance button (INDEX) and wait until the icon stops flashing."
  ],
  "c": [
   "func",
   "wbset",
   "joy",
   "select"
  ],
  "p": [
   76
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
   76,
   77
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
   67,
   68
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
   66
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
   83
  ]
 },
 {
  "n": "Record with Canon Log",
  "say": "flat picture, cinema locked, log, grading, dynamic range, kleurcorrectie",
  "steps": [
   "The 3G-SDI terminals always give Canon Log. For the CF card, CP CINEMA Locked in Camera Setup is On from the factory. The screen shows CP LOCKED.",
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
  "n": "Film in slow or fast motion",
  "say": "high frame rate, slowmotion, vertraagd, versneld, 60 fps, 120 fps",
  "steps": [
   "Choose a frame rate that ends in P.",
   "At S&F Frame Rate, choose the shooting frame rate. Higher than the frame rate gives slow motion, lower gives fast motion.",
   "Set Special Rec to Slow & Fast Motion and press START/STOP. No sound is recorded. In the 4K and 2K modes nothing goes to the CF card."
  ],
  "c": [
   "menu",
   "rrec"
  ],
  "go": "fmt|Special Rec",
  "p": [
   108,
   109
  ]
 },
 {
  "n": "Start recording 3 seconds before you press",
  "say": "pre-record, missed the moment, buffer, vooropname",
  "steps": [
   "Set System Priority to MXF. It does not work in the 4K and 2K modes.",
   "Set Special Rec to Pre Rec.",
   "Press START/STOP. The clip starts about 3 seconds before that moment."
  ],
  "c": [
   "rrec"
  ],
  "go": "fmt|Special Rec",
  "p": [
   110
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
   92,
   93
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
   94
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
  "go": "fmt|Set CF Card Slot: Double Slot Rec",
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
  "go": "fmt|Set CF Card Slot: Relay Rec",
  "p": [
   46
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
   88
  ]
 },
 {
  "n": "Take in time code from another device",
  "say": "ltc, timecode, sync audio, tijdcode",
  "steps": [
   "In TC/UB Setup, set the time code Run to Free Run and TC In/Out to In. Both are factory settings.",
   "Connect the device to TIME CODE. EXT-LOCK shows on the rear panel when the camera follows it."
  ],
  "c": [
   "timecode",
   "panel"
  ],
  "go": "tc|Time Code: TC In/Out",
  "p": [
   84,
   89
  ]
 },
 {
  "n": "Watch a clip again",
  "say": "playback, review, play, terugkijken, afspelen",
  "steps": [
   "For the last clip on the CF card, press the review button while you are in CAMERA mode.",
   "For other clips, set the POWER switch to MEDIA and choose the clip with the joystick.",
   "Press the play button to play and pause. The stop button goes back to the index."
  ],
  "c": [
   "review",
   "power",
   "m11",
   "m14"
  ],
  "p": [
   104,
   127,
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
  "n": "Turn the picture on the screen the right way up",
  "say": "mirror, upside down, shoulder, beeld omgekeerd, spiegelen",
  "steps": [
   "Press MIRROR on the monitor unit until the picture is right."
  ],
  "c": [
   "mirror"
  ],
  "p": [
   37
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
   111,
   112
  ]
 }
],
 controls:window.C500_CONTROLS,
 menus:menus("menu.html","c500"),
 gaps:[
 "The outside follows the drawings in the manual (p. 14-20, 32, 41 and 197), its sizes (p. 204) and product photos of a dealer. Judged by eye: the depth of the fan block, its fins and its terminals, how far the lens mount and its handles stand out, the inside of the card slots and battery compartment, the pins of the round connectors, the depth of the monitor unit, how its cables run and how far the viewfinder pulls out.",
 "The photos show two small holes on the fan block, a pin in the EF mount and a small window on the shoulder. The manual does not name them, so they are in the model without a name.",
 "Not in the 3D model: the eye cup, the viewfinder cap, the shoulder strap, the 1/4-inch tripod base, the bracket for a wireless transmitter and the fan filters by themselves. A grip is not supplied. The camera takes the grip of a C300, C300 PL or C100, and the model does not show it.",
 "The maker’s name is left off the model.",
 "The model does not show the monitor unit and its screen turning.",
 "The manual pictures the recording screen, the rear panel, the index screen, playback and most status pages. Those are copied. It lists the menu settings but does not picture each menu page, so those are a plain list. The clip menu and the choice of index screens are plain buttons.",
 "The page numbers on the pictures of the status pages count 15 pages, while the manual describes 14. The practice copy counts its own pages. The Wi-Fi pages and the app Wi-Fi Remote for a phone, tablet or computer are not copied. They need an optional transmitter.",
 "The manual does not say for which terminals the LUT button switches the look on and off.",
 "The manual gives two levels for the sound limiter: -4 dB on page 94 and -6 dB on page 95.",
 "Focal length, minutes left on the card and battery time depend on the lens, card and battery. The practice screen shows --- for them. The same goes for the aperture and the date.",
 "The manual does not say how the sound switches and dials stand in a new camera, which white balance is chosen first, or which ISO speed or shutter speed it starts with. Those starting positions are our choice. The factory frequency depends on the region. The practice copy starts at 59.94 Hz.",
 "The picture in the practice screen is our own test picture. Effects on the picture, such as gain, color or View Assist., are not imitated. The waveform monitor, vectorscope and edge monitor are not drawn."
],
 modelNote:"The camera is built from the drawings and sizes in the manual: 160 mm wide, 179 mm high and 171 mm deep, or 177 mm deep for the PL version. Buttons, labels and connectors were compared with product photos.",
 build:window.C500_BUILD
});}

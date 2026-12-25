/* Canon EOS C100 guide. Controls: controls.js. Settings: menus.js, practice screen: menu.html and lcd.js. Model: model.js. */
{const UM="https://gdlp01.c-wss.com/gds/0/0300029270/02/eosc100-im9-en.pdf";
Guide({title:"Canon EOS C100",maker:"Canon",example:"record on two cards at once",
 intro:"A small cinema camera with a Super 35 mm sensor and an EF lens mount that records Full HD on two SD cards. It comes with a handle and a grip. Turn the model, tap a button, lamp or connector to read what it does, and try its screen and menus.",
 manual:{url:UM,name:"EOS C100 Instruction Manual (PDF)",page:p=>UM+"#page="+p},
 sources:[{n:"Canon brochure of the EOS C100 (PDF), used only for the shape and colors",url:"https://downloads.canon.com/cinemaeos/eos-c100-brochure.pdf"}],
 dist:31,center:[0,3.1,1],floor:-4.6,
 views:{front:{n:"Front",az:38,el:14},left:{n:"Button side",az:90,el:3},rear:{n:"Rear",az:180,el:6},right:{n:"Grip side",az:-90,el:5},top:{n:"Top",az:180,el:84},under:{n:"Underside",az:0,el:-80}},
 groups:[{id:"side",n:"Button side",zoom:7},{id:"front",n:"Front and lens mount",zoom:8},{id:"rear",n:"Rear and viewfinder",zoom:7},{id:"lcd",n:"LCD panel",zoom:8},{id:"card",n:"Cards and battery",zoom:7},{id:"term",n:"Connectors",zoom:7},{id:"grip",n:"Grip and grip side",zoom:8},{id:"top",n:"Top",zoom:8},{id:"under",n:"Underside",zoom:9},{id:"handle",n:"Handle",zoom:8},{id:"snd",n:"Handle: sound controls",zoom:6}],
 extras:[{id:"kit",n:"Handle",on:true},{id:"grip",n:"Grip",slot:"grip",on:true},{id:"solo",n:"Grip taken off",slot:"grip"},{id:"ros",n:"Without thumb rest"},{id:"lcdup",n:"LCD panel raised and turned",slot:"lcd"},{id:"lcdshut",n:"LCD panel closed",slot:"lcd"},{id:"open",n:"Open terminal covers"},{id:"cards",n:"Open card cover"},{id:"empty",n:"Without battery"},{id:"cap",n:"Body cap"}],
 tasks:[
 {
  "n": "Lower or raise the ISO or gain",
  "say": "less gain, more gain, iso, brighter, darker, noise, gain omlaag, minder gain, meer gain",
  "steps": [
   "In Camera Setup, choose ISO or Gain at ISO/Gain, Select.",
   "Press ISO/GAIN (button 13). The value turns orange.",
   "Push the joystick up or down and press it."
  ],
  "c": [
   "b13",
   "gjoy"
  ],
  "go": "camera|ISO/Gain: Select",
  "p": [
   53,
   57,
   58
  ]
 },
 {
  "n": "Open or close the aperture",
  "say": "iris, exposure, f-stop, diafragma, belichting",
  "steps": [
   "In Camera Setup, the iris Mode is Manual from the factory.",
   "Turn the control dial on the grip.",
   "To let the camera do it for a moment, hold PUSH AUTO IRIS (button 12)."
  ],
  "c": [
   "gdial",
   "b12"
  ],
  "go": "camera|Iris: Mode",
  "p": [
   60,
   61
  ]
 },
 {
  "n": "Film in bright sun with an open aperture",
  "say": "nd filter, too bright, overexposed, te licht, zon, grijsfilter",
  "steps": [
   "Turn the ND FILTER dial until the picture is dark enough. The steps are 2, 4 and 6 stops.",
   "If the color changed, measure the white balance again."
  ],
  "c": [
   "nd"
  ],
  "p": [
   59
  ]
 },
 {
  "n": "Set the white balance with a white or grey card",
  "say": "white card, custom white balance, calibrate, witbalans",
  "steps": [
   "Press WB. Choose A or B with the joystick and press it.",
   "Fill the whole screen with a grey card or white object, in the light you will use.",
   "Press the white balance adjustment button and wait until the icon stops flashing quickly."
  ],
  "c": [
   "wb",
   "gjoy",
   "wbset"
  ],
  "p": [
   63,
   64
  ]
 },
 {
  "n": "Set a color temperature in kelvin",
  "say": "kelvin, 5600, 3200, daylight, kleurtemperatuur, witbalans",
  "steps": [
   "Press WB and choose the K sign with the joystick.",
   "Press the white balance adjustment button.",
   "Choose a value from 2,000 to 15,000 K with the joystick and press it."
  ],
  "c": [
   "wb",
   "wbset",
   "gjoy"
  ],
  "p": [
   63,
   64
  ]
 },
 {
  "n": "Set the shutter speed or angle",
  "say": "shutter, motion blur, sluitertijd, sluiterhoek, flicker",
  "steps": [
   "In Camera Setup, choose Speed or Angle at the shutter Mode.",
   "Press SHUTTER (button 14). The value turns orange.",
   "Push the joystick up or down and press it."
  ],
  "c": [
   "b14",
   "gjoy"
  ],
  "go": "camera|Shutter: Mode",
  "p": [
   53,
   54,
   55
  ]
 },
 {
  "n": "Change the main settings quickly with the joystick",
  "say": "direct setting, quick settings, snel instellen",
  "steps": [
   "Press the joystick while you film. The white balance turns orange.",
   "Push it left or right for ISO speed or gain and for the shutter.",
   "Push it up or down to change the value, and press it when you are done."
  ],
  "c": [
   "gjoy"
  ],
  "p": [
   53
  ]
 },
 {
  "n": "Let the camera focus by itself",
  "say": "autofocus, af, one shot, automatic focus, scherpstellen",
  "steps": [
   "Set the focus switch of the lens to AF.",
   "Hold ONE-SHOT AF (button 15) until the frame on the screen turns green.",
   "For focus all the time, set AF Mode to Continu. It works only with a lens that supports it."
  ],
  "c": [
   "oneshot"
  ],
  "go": "camera|AF Mode",
  "p": [
   66,
   167
  ]
 },
 {
  "n": "Check whether the picture is sharp",
  "say": "focus, peaking, magnify, blurry, onscherp",
  "steps": [
   "Press PEAKING (button 9) to mark the sharp outlines.",
   "Press MAGN. (button 8 or 7) to enlarge the picture. With the lens on MF, move the part you see with the joystick.",
   "Press the same buttons again to switch both off."
  ],
  "c": [
   "b9",
   "b8",
   "g7"
  ],
  "go": "lcd|Peaking",
  "p": [
   67
  ]
 },
 {
  "n": "See which parts are too bright",
  "say": "zebra, overexposed, blown highlights, overbelicht, te licht",
  "steps": [
   "Press ZEBRA (button 10).",
   "In LCD/VF Setup, choose Zebra 1, Zebra 2 or both at Zebra, Select, and set the level."
  ],
  "c": [
   "b10"
  ],
  "go": "lcd|Zebra: Select",
  "p": [
   71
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
   50
  ]
 },
 {
  "n": "Choose the quality and frame rate",
  "say": "25p, 50i, 24p, bit rate, format, beeldsnelheid, kwaliteit",
  "steps": [
   "In Other Functions, choose 59.94 Hz or 50.00 Hz at System Frequency. The camera restarts.",
   "Choose the quality at Bit Rate. 24 Mbps LPCM and 24 Mbps are the highest.",
   "Choose the rate at Frame Rate."
  ],
  "c": [
   "menu"
  ],
  "go": "other|Bit Rate",
  "p": [
   51,
   52
  ]
 },
 {
  "n": "Start recording 3 seconds before you press",
  "say": "pre-record, missed the moment, buffer, vooropname",
  "steps": [
   "Set Pre Rec to On in Other Functions.",
   "Press START/STOP. The clip starts about 3 seconds before that moment."
  ],
  "c": [
   "frec",
   "grec"
  ],
  "go": "other|Pre Rec",
  "p": [
   86
  ]
 },
 {
  "n": "Record all the time and mark only the good shots",
  "say": "continuous recording, long event, shots, doorlopend opnemen",
  "steps": [
   "Set Continuous Rec, Mode to On in Other Functions.",
   "Press START/STOP. The recording begins, and so does the first shot.",
   "Press it again to mark the end and start of each shot.",
   "To stop, set Continuous Rec, Start/Stop to Stop."
  ],
  "c": [
   "frec",
   "grec"
  ],
  "go": "other|Continuous Rec: Mode",
  "p": [
   87,
   88
  ]
 },
 {
  "n": "Connect a microphone with 48 V phantom power",
  "say": "xlr, condenser mic, 48v, no sound, microfoon, fantoomvoeding",
  "steps": [
   "Attach the handle and connect its cable to EXT.",
   "Set the AUDIO IN switch of the channel to EXT and the XLR switch to MIC.",
   "Connect the microphone to CH1 or CH2, then set the XLR switch to MIC+48V.",
   "For one microphone on both channels, use CH1 and set XLR Rec Channel to CH1/CH2."
  ],
  "c": [
   "xlr1",
   "ai1",
   "in1",
   "xlr2",
   "ai2",
   "in2",
   "mcable"
  ],
  "go": "audio|Audio Input: XLR Rec Channel",
  "p": [
   76,
   79
  ]
 },
 {
  "n": "Set the sound level by hand",
  "say": "audio level, volume, too loud, too soft, geluid, niveau",
  "steps": [
   "Open the protective cover on the handle.",
   "Set the audio level switch of the channel to M.",
   "Turn its AUDIO dial. 5 is 0 dB.",
   "The meter should pass the 18 dB mark only now and then."
  ],
  "c": [
   "hcover",
   "ch1am",
   "dial1",
   "ch2am",
   "dial2"
  ],
  "p": [
   80
  ]
 },
 {
  "n": "Start with a new card",
  "say": "format card, initialize, sd, geheugenkaart, formatteren",
  "steps": [
   "Switch the camera off, lift the LCD panel, open the card cover and put the card in.",
   "Switch the camera on. In Other Functions, choose Initialize Media.",
   "Choose card A or B, then Complete or Quick, and then OK. Everything on it is erased."
  ],
  "c": [
   "sdcover",
   "sda",
   "sdb"
  ],
  "go": "other|Initialize Media: SD Card A",
  "p": [
   39,
   40
  ]
 },
 {
  "n": "Record on two cards at once",
  "say": "backup, double slot recording, twee kaarten, reservekopie",
  "steps": [
   "Put an SD card in both slots.",
   "Set Double Slot Rec to On. The same clip goes to both cards."
  ],
  "c": [
   "sda",
   "sdb"
  ],
  "go": "other|Double Slot Rec",
  "p": [
   41
  ]
 },
 {
  "n": "Go on with the second card when the first is full",
  "say": "relay recording, card full, kaart vol, doorgaan",
  "steps": [
   "Put an SD card in both slots.",
   "Relay Rec is on from the factory. If you switched it off, set it to On."
  ],
  "c": [
   "sda",
   "sdb"
  ],
  "go": "other|Relay Rec",
  "p": [
   41
  ]
 },
 {
  "n": "Get a picture on an external monitor",
  "say": "hdmi, no picture, geen beeld, uitgang",
  "steps": [
   "Connect the monitor to HDMI OUT, or to AV OUT with the optional cable. AV OUT gives no picture while HDMI is in use.",
   "To see the information of the screen there too, set Character Display to Ext. Out and HD Onscreen Disp. to On."
  ],
  "c": [
   "hdmi",
   "avout"
  ],
  "go": "video|HD Onscreen Disp.",
  "p": [
   119,
   120,
   122
  ]
 },
 {
  "n": "Record on an external recorder over HDMI",
  "say": "hdmi recorder, time code, rec command, externe recorder",
  "steps": [
   "Connect the recorder to HDMI OUT.",
   "Set HDMI, Time Code to On, then HDMI, Rec Command to On.",
   "START/STOP on the camera now also starts and stops a recorder that supports this."
  ],
  "c": [
   "hdmi"
  ],
  "go": "other|HDMI: Rec Command",
  "p": [
   75,
   142
  ]
 },
 {
  "n": "Watch a clip again",
  "say": "playback, review, play, terugkijken, afspelen",
  "steps": [
   "For the last clip, press the review button while you are in CAMERA mode.",
   "For other clips, set the POWER switch to MEDIA and choose the clip with the joystick.",
   "Press button 2 to play and pause. Button 5 goes back to the index."
  ],
  "c": [
   "review",
   "power",
   "b2",
   "b5",
   "gjoy"
  ],
  "p": [
   85,
   107,
   109
  ]
 },
 {
  "n": "Copy clips to a computer",
  "say": "usb, save, pc, mac, import, opslaan, kopieren",
  "steps": [
   "Connect the power adapter and set the POWER switch to MEDIA.",
   "Connect the USB terminal to the computer with the optional cable.",
   "Save the clips with the program Data Import Utility."
  ],
  "c": [
   "usb",
   "dcin",
   "power"
  ],
  "p": [
   125
  ]
 },
 {
  "n": "Adjust the black balance",
  "say": "abb, black level, zwartbalans, noise in black",
  "steps": [
   "Put on the body cap.",
   "Open Camera Setup and choose ABB, then OK."
  ],
  "c": [
   "bodycap"
  ],
  "go": "camera|ABB",
  "p": [
   43
  ]
 },
 {
  "n": "Turn the screen for another angle",
  "say": "lcd panel, low angle, high angle, scherm draaien",
  "steps": [
   "Pull the LCD panel up 90 degrees.",
   "Turn it 180 degrees to the left.",
   "Push it down to the angle you like."
  ],
  "c": [
   "panelb",
   "hinge"
  ],
  "p": [
   33
  ]
 },
 {
  "n": "Use a normal 1/4-inch tripod",
  "say": "tripod, plate, statief, schroef",
  "steps": [
   "Take out the four screws and take off the TB-1 base.",
   "Screw on the supplied 1/4-inch base.",
   "Attach the tripod."
  ],
  "c": [
   "tb1",
   "tbscrew",
   "tripod"
  ],
  "p": [
   34
  ]
 },
 {
  "n": "Film without the grip",
  "say": "remove grip, minimal, small, handgreep eraf",
  "steps": [
   "Switch the camera off, loosen the lock screw of the grip and take it off gently.",
   "Unplug its cable and screw on the thumb rest.",
   "You have no joystick now. Give its functions to assignable buttons first."
  ],
  "c": [
   "gscrew",
   "gplug",
   "thumb"
  ],
  "go": "other|Assign Button: 1",
  "p": [
   19,
   35
  ]
 },
 {
  "n": "Change what a button does",
  "say": "assign button, custom key, knop toewijzen, functieknop",
  "steps": [
   "Press MENU and go to Assign Button in Other Functions.",
   "Choose the button, press the joystick, choose the function and press the joystick again.",
   "In MEDIA mode you can do this only for buttons 7 to 15."
  ],
  "c": [
   "menu",
   "b1",
   "gjoy"
  ],
  "go": "other|Assign Button: 1",
  "p": [
   91,
   92
  ]
 }
],
 controls:window.C100_CONTROLS,
 menus:{frame:"menu.html",title:"Practice screen and menus",intro:"This copy follows the pictures and menu tables in the manual: the same menus, names and order. Use the buttons under the screen like those on the camera, or tap the 3D model. Settings start at the factory values that the manual marks.",
  tabs:window.C100_MENUS.map(t=>({...t,items:t.items.map(x=>({...x,opts:x.dyn=="fn"?"one of the assignable functions on pages 92 and 93":x.opts}))}))},
 gaps:[
 "The outside follows the drawings in the manual (p. 14-20 and 32-47), its sizes (p. 165) and the photos in Canon's own brochure. The manual has no straight side drawing of the handle, so its curves are judged from slanted drawings and a photo. Also judged by eye: the depth behind the covers, the inside of the card slots and battery compartment, the pins of the round connectors, the curves of the grip and thumb rest and how the cable of the handle runs.",
 "The color of the START/STOP button on the handle is not clearly visible in the pictures. It is black in the model.",
 "A few small holes and ovals can be seen in the drawings. The manual does not name them, so they are in the model without a name.",
 "Not in the 3D model: the eye cup, the shoulder strap, the 1/4-inch tripod base and the tripod adapter TA-100.",
 "The maker’s name is left off the model.",
 "The manual pictures the recording screen, the index screen, playback and the status pages. Those are copied. It lists the menu settings but does not picture each menu page, so those are a plain list. The clip menu, the choice of index screens and the battery screen are only described in words.",
 "Focal length, minutes left on the card and battery time depend on the lens, card and battery. The practice screen shows --- for them. The same goes for the aperture and the date.",
 "The manual does not say how the switches and dials stand in a new camera, which white balance is chosen first, which ISO speed or shutter speed it starts with, or which custom picture file is chosen. Those starting positions are our choice. The system frequency of a new camera is also our choice: the practice copy uses 59.94 Hz.",
 "The picture in the practice screen is our own test picture. Effects on the picture, such as gain, color or View Assist., are not imitated. The waveform monitor and edge monitor are not drawn."
],
 modelNote:"The camera is built from the drawings and sizes in the manual: 135 mm wide, 170 mm high and 129 mm deep with the thumb rest. Buttons, labels and connectors were compared with the photos in Canon's brochure.",
 build:window.C100_BUILD
});}

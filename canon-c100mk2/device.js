/* Canon EOS C100 Mark II guide. Controls: controls.js. Settings: menus.js, practice screen: menu.html and lcd.js. Model: model.js. */
{const UM="https://gdlp01.c-wss.com/gds/5/0300027955/03/eosc100-mk2-im8-en.pdf";
Guide({title:"Canon EOS C100 Mark II",maker:"Canon",example:"film in slow motion",
 intro:"A small cinema camera with a Super 35 mm sensor and an EF lens mount that records Full HD in AVCHD or MP4 on two SD cards. It has a turning OLED panel, a tilting viewfinder and Wi-Fi, and comes with a handle and a grip. Turn the model, tap a button, lamp or connector to read what it does, and try its screen and menus.",
 manual:{url:UM,name:"EOS C100 Mark II Instruction Manual (PDF)",page:p=>UM+"#page="+p},
 sources:[{n:"Canon product page of the EOS C100 Mark II, used only for the shape and colors",url:"https://asia.canon/en/business/eos-c100-mark-ii/main/product"}],
 dist:33,center:[0,3.1,1],floor:-4.6,
 views:{front:{n:"Front",az:38,el:14},left:{n:"Button side",az:90,el:3},rear:{n:"Rear",az:180,el:6},right:{n:"Grip side",az:-90,el:5},top:{n:"Top",az:180,el:84},under:{n:"Underside",az:0,el:-80}},
 groups:[{id:"side",n:"Button side",zoom:7},{id:"front",n:"Front and lens mount",zoom:8},{id:"rear",n:"Rear and viewfinder",zoom:7},{id:"lcd",n:"OLED panel",zoom:7},{id:"card",n:"Cards and battery",zoom:7},{id:"term",n:"Connectors",zoom:7},{id:"grip",n:"Grip and grip side",zoom:8},{id:"top",n:"Top",zoom:8},{id:"under",n:"Underside",zoom:9},{id:"handle",n:"Handle",zoom:8},{id:"snd",n:"Handle: sound controls",zoom:6}],
 extras:[{id:"kit",n:"Handle",on:true},{id:"grip",n:"Grip",slot:"grip",on:true},{id:"solo",n:"Grip taken off",slot:"grip"},{id:"ros",n:"Without thumb rest"},{id:"eyecup",n:"Eye cup",on:true},{id:"vfup",n:"Viewfinder tilted up"},{id:"lcdshut",n:"OLED panel closed",slot:"lcd"},{id:"lcdside",n:"OLED panel against the side",slot:"lcd"},{id:"open",n:"Open terminal covers"},{id:"cards",n:"Open card cover"},{id:"empty",n:"Without battery"},{id:"cap",n:"Body cap"}],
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
   "ljoy",
   "gjoy"
  ],
  "go": "camera|ISO/Gain: Select",
  "p": [
   56,
   60,
   61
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
   63,
   65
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
   62
  ]
 },
 {
  "n": "Set the white balance with a white or gray card",
  "say": "white card, grey card, custom white balance, calibrate, witbalans",
  "steps": [
   "Press WB. Choose A or B with the joystick and press it.",
   "Fill the whole screen with a gray card or white object, in the light you will use.",
   "Press the white balance adjustment button and wait until the icon stops flashing quickly."
  ],
  "c": [
   "wb",
   "ljoy",
   "wbset"
  ],
  "p": [
   68,
   69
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
   "ljoy"
  ],
  "p": [
   68,
   69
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
   "ljoy"
  ],
  "go": "camera|Shutter: Mode",
  "p": [
   56,
   57,
   58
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
   "ljoy",
   "gjoy"
  ],
  "p": [
   56
  ]
 },
 {
  "n": "Let the camera focus by itself all the time",
  "say": "autofocus, af, continuous, automatic focus, scherpstellen, automatisch",
  "steps": [
   "Set the focus switch of the lens to AF.",
   "In Camera Setup, set AF: Mode to Continuous. A white frame shows in the middle of the screen.",
   "To hold the focus, press AF LOCK (button 11). The frame turns gray. Press again to go on."
  ],
  "c": [
   "b11"
  ],
  "go": "camera|AF: Mode",
  "p": [
   71,
   74,
   75
  ]
 },
 {
  "n": "Focus once with one press",
  "say": "one shot af, autofocus, scherpstellen",
  "steps": [
   "Set the focus switch of the lens to AF. AF: Mode is One Shot from the factory.",
   "Hold ONE-SHOT AF (button 15) until the frame turns green. Red means that the camera cannot focus."
  ],
  "c": [
   "oneshot"
  ],
  "go": "camera|AF: Mode",
  "p": [
   74
  ]
 },
 {
  "n": "Let the camera follow a face",
  "say": "face af, face detection, gezicht volgen, gezichtsherkenning",
  "steps": [
   "Use a lens that supports it and set its focus switch to AF.",
   "In Camera Setup, set AF: Face AF to Face Priority or Face Only.",
   "With more than one face, push the joystick left or right to choose the main one."
  ],
  "c": [
   "ljoy",
   "gjoy"
  ],
  "go": "camera|AF: Face AF",
  "p": [
   76,
   77
  ]
 },
 {
  "n": "Check whether the picture is sharp",
  "say": "focus, peaking, magnify, blurry, onscherp",
  "steps": [
   "Press PEAKING (button 9) to mark the sharp outlines.",
   "Press MAGN. (button 8 or 7) to enlarge the picture. Move the part you see with the joystick.",
   "Press the same buttons again to switch both off."
  ],
  "c": [
   "b9",
   "b8",
   "g7",
   "ljoy"
  ],
  "go": "lcd|Peaking: Setting",
  "p": [
   73
  ]
 },
 {
  "n": "See which parts are too bright",
  "say": "zebra, overexposed, blown highlights, overbelicht, te licht",
  "steps": [
   "Press ZEBRA (button 10).",
   "In OLED/VF Setup, choose Zebra 1, Zebra 2 or both at Zebra, Select, and set the level."
  ],
  "c": [
   "b10"
  ],
  "go": "lcd|Zebra: Select",
  "p": [
   80
  ]
 },
 {
  "n": "Show a waveform monitor or vectorscope",
  "say": "scopes, wfm, golfvorm, exposure check, vectorscoop",
  "steps": [
   "Press WFM (button 16) at the rear. The waveform monitor shows on the OLED screen.",
   "Press again for the vectorscope, the edge monitor and off.",
   "Choose its type and gain at WFM (OLED) in Other Functions."
  ],
  "c": [
   "b16"
  ],
  "go": "other|WFM (OLED): Setting",
  "p": [
   93,
   94
  ]
 },
 {
  "n": "Record with Canon Log",
  "say": "flat picture, cinema locked, log, grading, dynamic range, kleurcorrectie",
  "steps": [
   "In Camera Setup, set CP CINEMA Locked to On. The screen shows CP LOCKED.",
   "For a better look on the screen while you film, set View Assist. to On in OLED/VF Setup.",
   "For a better look on an HDMI monitor, set HDMI: LUT Setting to On in Video Setup."
  ],
  "c": [
   "menu",
   "hdmi"
  ],
  "go": "camera|CP CINEMA Locked",
  "p": [
   53,
   138
  ]
 },
 {
  "n": "Choose AVCHD or MP4, quality and frame rate",
  "say": "25p, 50p, 60p, 24p, mp4, bit rate, format, beeldsnelheid, kwaliteit",
  "steps": [
   "In Other Functions, choose 59.94 Hz or 50.00 Hz at System Frequency. The camera restarts.",
   "Choose AVCHD or MP4 at Movie Format.",
   "Choose the Bit Rate and Frame Rate under AVCHD or MP4. At 28 Mbps (AVCHD) and 35 Mbps (MP4) the rate is always 59.94P or 50.00P."
  ],
  "c": [
   "menu"
  ],
  "go": "other|Movie Format",
  "p": [
   54,
   55
  ]
 },
 {
  "n": "Film in slow motion or fast motion",
  "say": "slow motion, time lapse, s&f, vertraagd, versneld, slowmotion",
  "steps": [
   "Set Movie Format to MP4 and choose 35, 24 or 17 Mbps.",
   "In Other Functions, open Special Recording, Slow & Fast Motion, and choose the shooting frame rate. For 50.00 Hz, choose On.",
   "A higher shooting rate than the frame rate of the clip gives slow motion, a lower one fast motion.",
   "Press START/STOP. No sound is recorded."
  ],
  "c": [
   "menu",
   "frec",
   "grec"
  ],
  "go": "other|Special Recording: Slow & Fast Motion",
  "p": [
   97,
   98
  ]
 },
 {
  "n": "Start recording 3 seconds before you press",
  "say": "pre-record, missed the moment, buffer, vooropname",
  "steps": [
   "In Other Functions, open Special Recording and set Pre-recording to On.",
   "Press START/STOP. The clip starts about 3 seconds before that moment."
  ],
  "c": [
   "frec",
   "grec"
  ],
  "go": "other|Special Recording: Pre-recording",
  "p": [
   97
  ]
 },
 {
  "n": "Record all the time and mark only the good shots",
  "say": "continuous recording, long event, shots, doorlopend opnemen",
  "steps": [
   "Set Movie Format to AVCHD, and Continuous Rec, Mode to On in Other Functions.",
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
   99,
   100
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
   86,
   89
  ]
 },
 {
  "n": "Set the sound level by hand",
  "say": "audio level, volume, too loud, too soft, geluid, niveau",
  "steps": [
   "Open the protective cover on the handle.",
   "Set the audio level switch of the channel to M.",
   "Turn its AUDIO dial. 5 is 0 dB.",
   "The meter should pass the -18 dB mark only now and then."
  ],
  "c": [
   "hcover",
   "ch1am",
   "dial1",
   "ch2am",
   "dial2"
  ],
  "p": [
   87,
   90
  ]
 },
 {
  "n": "Record sound without the handle",
  "say": "no handle, mono mic, scratch sound, zonder handgreep, geluid",
  "steps": [
   "Take the handle off. The small microphone above the lens mount can now record.",
   "Check that Monaural Mic is On in Audio Setup. The sound is mono.",
   "For better sound, connect a microphone with its own power to MIC and set its level at MIC Mode and MIC Level."
  ],
  "c": [
   "mono",
   "mic1"
  ],
  "go": "audio|Audio Input: Monaural Mic",
  "p": [
   85,
   87
  ]
 },
 {
  "n": "Start with a new card",
  "say": "format card, initialize, sd, geheugenkaart, formatteren",
  "steps": [
   "Switch the camera off, open the OLED panel and the card cover, and put the card in.",
   "Switch the camera on. In Other Functions, choose Initialize Media.",
   "Choose card A or B, then Complete or Quick, and then OK. Everything on it is erased."
  ],
  "c": [
   "sdcover",
   "sda",
   "sdb",
   "panelb"
  ],
  "go": "other|Initialize Media: SD Card A",
  "p": [
   41,
   42
  ]
 },
 {
  "n": "Record on two cards at once",
  "say": "backup, proxy, double slot recording, twee kaarten, reservekopie",
  "steps": [
   "Put an SD card in both slots.",
   "Set Double Slot Recording to On for the same clip on both cards.",
   "For a small MP4 copy on the second card, choose MP4 (4 Mbps) or MP4 (3 Mbps). That does not work with AVCHD at 28 Mbps or MP4 at 35 Mbps."
  ],
  "c": [
   "sda",
   "sdb"
  ],
  "go": "other|Double Slot Recording",
  "p": [
   43
  ]
 },
 {
  "n": "Go on with the second card when the first is full",
  "say": "relay recording, card full, kaart vol, doorgaan",
  "steps": [
   "Put an SD card in both slots.",
   "Relay Recording is on from the factory. If you switched it off, set it to On."
  ],
  "c": [
   "sda",
   "sdb"
  ],
  "go": "other|Relay Recording",
  "p": [
   43
  ]
 },
 {
  "n": "Get a picture on an external monitor",
  "say": "hdmi, no picture, geen beeld, uitgang",
  "steps": [
   "Connect the monitor to HDMI OUT or AV OUT.",
   "To see the information of the screen there too, set HD Onscreen Displays or SD Onscreen Displays to On in Video Setup."
  ],
  "c": [
   "hdmi",
   "avout"
  ],
  "go": "video|HD Onscreen Displays",
  "p": [
   137,
   138,
   139
  ]
 },
 {
  "n": "Record on an external recorder over HDMI",
  "say": "hdmi recorder, time code, rec command, externe recorder",
  "steps": [
   "Connect the recorder to HDMI OUT.",
   "In Video Setup, set HDMI: Time Code and HDMI: Rec Command to On.",
   "START/STOP on the camera now also starts and stops a recorder that supports this."
  ],
  "c": [
   "hdmi"
  ],
  "go": "video|HDMI: Rec Command",
  "p": [
   48,
   170
  ]
 },
 {
  "n": "Control the camera from a phone or tablet",
  "say": "wifi, wi-fi, browser remote, app, telefoon, afstandsbediening, draadloos",
  "steps": [
   "In Other Functions, open Network Settings, Connection Settings, Set Up New, choose Camera Access Point and follow the screen.",
   "Set Browser Remote to On. Wait until AP and Remote are white on the screen.",
   "Connect the phone or tablet to the network of the camera.",
   "Press STATUS and find the IP Address on page Network Settings 4/9. Type it in the browser, with http:// in front."
  ],
  "c": [
   "wifi",
   "status"
  ],
  "go": "other|Browser Remote",
  "p": [
   149,
   151,
   153,
   154
  ]
 },
 {
  "n": "Send clips to a server over Wi-Fi",
  "say": "ftp, upload, wireless transfer, versturen, uploaden",
  "steps": [
   "Set up a Wi-Fi connection at Network Settings, and fill in the details of the server at FTP Server Settings.",
   "Set the POWER switch to MEDIA.",
   "In Other Functions, open Clips and choose FTP Transfer."
  ],
  "c": [
   "wifi",
   "power"
  ],
  "go": "other|Clips: FTP Transfer",
  "p": [
   146,
   158
  ]
 },
 {
  "n": "Make a small MP4 of a clip",
  "say": "convert, mp4, share, small file, omzetten, delen",
  "steps": [
   "Put a second card in the other slot and set the POWER switch to MEDIA.",
   "Choose the clip, press the joystick and choose Convert to MP4, then OK.",
   "The copy on the other card is 640x360 at 3 Mbps."
  ],
  "c": [
   "power",
   "ljoy",
   "sdb"
  ],
  "go": "other|Clips: Convert to MP4",
  "p": [
   133
  ]
 },
 {
  "n": "Watch a clip again",
  "say": "playback, review, play, terugkijken, afspelen",
  "steps": [
   "For the last clip, press the review button while you are in CAMERA mode.",
   "For other clips, set the POWER switch to MEDIA and choose the clip with the joystick. INDEX opens the other index screens.",
   "Press button 2 to play and pause. Button 5 goes back to the index."
  ],
  "c": [
   "review",
   "power",
   "b2",
   "b5",
   "ljoy"
  ],
  "p": [
   95,
   125,
   126,
   127
  ]
 },
 {
  "n": "Copy clips to a computer",
  "say": "usb, save, pc, mac, import, opslaan, kopieren",
  "steps": [
   "Connect the power adapter and set the POWER switch to MEDIA.",
   "Connect the USB terminal to the computer with the optional cable IFC-400PCU.",
   "Save the clips with the program Data Import Utility."
  ],
  "c": [
   "usb",
   "dcin",
   "power"
  ],
  "p": [
   143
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
   45
  ]
 },
 {
  "n": "Turn the screen for another angle",
  "say": "lcd panel, oled, low angle, high angle, selfie, scherm draaien",
  "steps": [
   "Pull the OLED panel 180 degrees to the left. It goes on to 270 degrees, against the side of the camera.",
   "Tilt it up or down."
  ],
  "c": [
   "panelb",
   "hinge"
  ],
  "p": [
   37
  ]
 },
 {
  "n": "Set up the viewfinder",
  "say": "evf, eyepiece, tilt, diopter, zoeker, bril, scherpte",
  "steps": [
   "Tilt the viewfinder to the angle you like, up to 68 degrees.",
   "If it is dark, press the VIEWFINDER button.",
   "Move the dioptric adjustment lever until the picture is sharp.",
   "For your left eye, put the eye cup on the other way round."
  ],
  "c": [
   "vf",
   "vfjoint",
   "vfb",
   "dioptre",
   "eyecup"
  ],
  "go": "lcd|Viewfinder Setup: Brightness",
  "p": [
   36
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
   38
  ]
 },
 {
  "n": "Film without the grip",
  "say": "remove grip, minimal, small, handgreep eraf",
  "steps": [
   "Switch the camera off, loosen the lock screw of the grip and take it off gently.",
   "Unplug its cable and screw on the thumb rest.",
   "You have no control dial and no button 7 now. The joystick on the OLED panel still works."
  ],
  "c": [
   "gscrew",
   "gplug",
   "thumb",
   "ljoy"
  ],
  "p": [
   35
  ]
 },
 {
  "n": "Change what a button does",
  "say": "assign button, custom key, knop toewijzen, functieknop",
  "steps": [
   "Press MENU and go to Assignable Buttons in Other Functions.",
   "Choose the button, press the joystick, choose the function and press the joystick again.",
   "In MEDIA mode you can do this only for buttons 7 to 17."
  ],
  "c": [
   "menu",
   "b1",
   "ljoy"
  ],
  "go": "other|Assignable Buttons: 1",
  "p": [
   107,
   108,
   109
  ]
 }
],
 controls:window.C1M2_CONTROLS,
 menus:{frame:"menu.html",title:"Practice screen and menus",intro:"This copy follows the pictures and menu tables in the manual: the same menus, names and order. Use the buttons under the screen like those on the camera, or tap the 3D model. Settings start at the factory values that the manual marks.",
  tabs:window.C1M2_MENUS.map(t=>({...t,items:t.items.map(x=>({...x,opts:x.dyn=="fn"?"one of the assignable functions on pages 108 and 109":x.opts}))}))},
 gaps:[
 "The outside follows the drawings in the manual (p. 16-21 and 24-49), its sizes (p. 204) and the photos on Canon's own product page. The manual has no straight side drawing of the handle, so its curves are judged from slanted drawings and a photo. Also judged by eye: the joint of the viewfinder and the shape of the eye cup, the depth behind the covers, the inside of the card slots and battery compartment, the pins of the round connectors, the curves of the grip and thumb rest and how the cable of the handle runs.",
 "A few small holes, screws and ovals can be seen in the drawings. The manual does not name them, so they are in the model without a name.",
 "Not in the 3D model: the shoulder strap, the 1/4-inch tripod base, the tripod adapter TA-100, the remote control RC-V100 and the GPS receiver GP-E2.",
 "The maker's name is left off the model.",
 "The manual pictures the recording screen, the index screens, playback and the status pages. Those are copied. It lists the menu settings but does not picture each menu page, so those are a plain list. The clip menu, the choice of index screens and the pages for setting up Wi-Fi are only described in words. The pages of Browser Remote on a phone or computer are pictured in the manual (p. 154-157), but not copied here.",
 "Focal length, minutes left on the card and battery time depend on the lens, card and battery. The practice screen shows --- for them. The same goes for the aperture, the date, the file numbers and the network.",
 "The manual does not say how the switches and dials stand in a new camera, which white balance is chosen first, which ISO speed or shutter speed it starts with, or which custom picture file is chosen. Those starting positions are our choice. The system frequency of a new camera depends on the country; the practice copy starts with 59.94 Hz. The manual also does not say if the frame rate of the small second MP4 clip follows the first, so the copy leaves it empty.",
 "The picture in the practice screen is our own test picture. Effects on the picture, such as gain, color, View Assist. or the EF-S setting, are not imitated. The waveform monitor, vectorscope and edge monitor are not drawn."
],
 modelNote:"The camera is built from the drawings and sizes in the manual: 147 mm wide, 174 mm high and 169 mm deep with the thumb rest. Buttons, labels and connectors were compared with the photos on Canon's product page.",
 build:window.C1M2_BUILD
});}

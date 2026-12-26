/* Lumens OIP-D40D. Facts: the maker's user manual of 2023. p = printed page, PDF page = p + 1. */
{
const T = (n, say, steps, x) => ({ n, say, steps, ...x });
Guide({
 title: 'Lumens OIP-D40D', maker: 'Lumens', example: 'channel, no picture, video wall',
 intro: "A 1080p decoder that shows the picture of a Lumens OIP-D40E encoder on a screen, through a normal network. Turn the 3D model, tap a part to read what it does, or practise with the copy of its WebGUI.",
 manual: { url: LUMURL, name: 'Lumens OIP-D40E and OIP-D40D User Manual, English, December 2023 (PDF)', offset: 1, note: 'One manual for the encoder and the decoder. Page numbers are the ones printed in the manual. The link opens the PDF one page further, on the same page.' },
 sources: [{ n: 'Lumens, product page of the OIP-D40D (photos)', url: 'https://www.mylumens.com/en/Products_detail/1061/x' }, { n: "Lumens OIP-D40E and OIP-D40D data sheet, August 2021 (size, photos), copy at Cloudinary", url: 'https://res.cloudinary.com/iwh/image/upload/q_auto,g_center/assets/1/26/LumensOIP-D40D-DataSheet.pdf' }],
 dist: 15, center: [0, 0, 0], floor: -.78,
 views: { main: { n: 'Front and top', az: -22, el: 36, d: 13.5 }, front: { n: 'Front', az: 0, el: 4, d: 11 }, rear: { n: 'Rear', az: 180, el: 4, d: 11 }, side: { n: 'Side', az: 70, el: 18, d: 12 }, top: { n: 'Top', az: 0, el: 89, d: 14 } },
 groups: [{ id: 'front', n: 'Front', zoom: 6 }, { id: 'rear', n: 'Rear', zoom: 6 }, { id: 'case', n: 'Case', zoom: 8 }],
 controls: [
  {"id": "power", "n": "Power light", "label": "POWER", "g": "front", "what": "Blinks while the decoder starts and stays on when it is ready.", "p": [5, 6], "k": "led"},
  {"id": "link", "n": "Connection light", "label": "LINK", "g": "front", "what": "Off: no network. Blinks: connecting. On: the connection is good.", "p": [5, 6], "k": "led network"},
  {"id": "reset", "n": "Reset button", "label": "RESET", "g": "front", "what": "A button in a small hole that restarts the decoder. All settings stay.", "p": 5, "k": "reboot pin"},
  {"id": "isp", "n": "ISP button", "label": "ISP", "g": "front", "what": "Only for the manufacturer.", "p": 5},
  {"id": "sel", "n": "ISP SEL switch", "label": "ISP SEL", "g": "front", "what": "Only for the manufacturer. Leave it on OFF.", "p": 5},
  {"id": "chm", "n": "Channel down and link button", "label": "LINK / CH -", "g": "front", "what": "Short press: the previous encoder. Hold 3 seconds: stops or starts the picture. When it is stopped, the screen shows the IP address and firmware version.", "p": [5, 9], "go": "web:n1", "k": "ip address source"},
  {"id": "chp", "n": "Channel up and mode button", "label": "MODE / CH +", "g": "front", "what": "The next encoder, or Graphic mode for still pictures or Video mode for moving pictures. The manual does not say how long to press for each.", "p": 5, "go": "web:n1", "warn": "Held while you connect the power, it erases your settings.", "k": "source graphic video lag"},
  {"id": "lan", "n": "OIP network port", "label": "OIP LAN", "g": "rear", "what": "To the network switch of the encoders. Also for the WebGUI and Telnet.", "p": [6, 9], "go": "web:n1", "k": "ethernet rj45"},
  {"id": "rs", "n": "RS-232 port", "label": "RS-232", "g": "rear", "what": "Carries serial commands to the other side. A 3.5 mm plug with an adapter cable to a 9-pin connector fits here. With multicast the encoder sends to all decoders.", "p": [6, 6], "spec": [["Factory setting", "115200 baud, 8 data bits, no parity, 1 stop bit"]], "k": "serial rs232 com", "go": "web:r1"},
  {"id": "irin", "n": "IR input", "label": "IR IN", "g": "rear", "what": "For an IR extender that you aim the remote control at.", "p": [6, 6], "spec": [["Tip", "IR"], ["Ring", "Power"], ["Sleeve", "Ground"]], "k": "infrared extender remote"},
  {"id": "irout", "n": "IR output", "label": "IR OUT", "g": "rear", "what": "For an IR emitter that you aim at the device you want to control.", "p": [6, 6], "spec": [["Tip", "Power"], ["Ring", "IR"], ["Sleeve", "Not connected"]], "k": "infrared emitter blaster"},
  {"id": "hdmi", "n": "HDMI output", "label": "HDMI OUT", "g": "rear", "what": "Picture and sound for a screen or amplifier.", "p": 6, "go": "web:v6", "spec": [["Highest format", "1920 x 1080 or 1920 x 1200 at 60 Hz (data sheet)"]], "k": "display monitor"},
  {"id": "lock", "n": "Threaded post above HDMI", "label": "No label", "g": "rear", "what": "A small post with a nut above the HDMI socket. The manual shows it, but does not explain it.", "p": 5, "k": "cable lock screw"},
  {"id": "dc", "n": "Power input", "label": "DC 5V", "g": "rear", "what": "For the power adapter. You can screw the plug tight.", "p": [6, 17], "spec": [["Power", "5 V DC, 2.6 A"], ["Use", "4.2 W"]], "k": "adapter"},
  {"id": "vents", "n": "Air holes", "label": "No label", "g": "case", "what": "Small holes on the side let the warm air out. Keep them free.", "p": 20, "k": "cooling heat ventilation"},
  {"id": "mount", "n": "Mounting edges", "label": "No label", "g": "case", "what": "Edges with two holes, to screw the box down.", "p": 20, "k": "bracket wall rack screw"}
 ],
 tasks: [
  T("Connect the encoder and decoder", "install setup first time", ["Connect the source to HDMI IN of the encoder.", "Connect the screen to HDMI OUT of the decoder.", "Connect OIP LAN of both to the network switch.", "Connect the power."], {"p": 8, "part": "hdmi"}),
  T("Find the IP address", "ip address web page", ["Hold LINK on the decoder for 3 seconds.", "Read the address on the screen. Local is the decoder, remote is the encoder.", "Hold LINK for 3 seconds again to get the picture back."], {"p": 9, "part": "chm"}),
  T("Open the WebGUI", "web page browser login", ["Type the IP address of the decoder in a browser.", "Or use the WebGUI of an OIP-D50C controller for all devices together."], {"p": 9, "go": "web:s1"}),
  T("Show another source", "channel switch route encoder", ["Press CH + or CH -.", "Or open Network and choose the channel of that encoder."], {"p": [5, 14], "go": "web:n1", "part": "chp"}),
  T("Control a device with RS-232", "serial control", ["Connect the computer to the encoder and the device to the decoder.", "Give both the same serial settings at Functions, Serial over IP."], {"p": [8, 16], "part": "rs", "go": "web:r1"}),
  T("Use a remote control from far away", "ir infrared extend", ["Connect the IR extender to IR IN on the side where you are.", "Connect the IR emitter to IR OUT at the device and aim it at that device."], {"p": [8, 6], "part": "irin"}),
  T("Change the output format", "resolution scaling 1080p", ["Open Functions.", "Choose the format at Scaler Output Mode. Native fits the screen."], {"p": 16, "go": "web:v6"}),
  T("Lock the buttons on the front", "lock channel", ["Open Functions.", "Press Lock at Video Channel Lock for Device Button."], {"p": 16, "go": "web:v8"}),
  T("Make the screen black without a source", "link lost standby", ["Open Functions.", "Choose the time and switch on Turn off screen on video lost.", "Press Apply."], {"p": 16, "go": "web:v4"}),
  T("Build a video wall", "videowall screens bezel", ["Use multicast.", "Open Video Wall. Type the sizes of the screens and the number of screens.", "Give each decoder its row and column, and press Apply."], {"p": [12, 13], "go": "web:b7"}),
  T("Choose multicast or unicast", "casting mode many screens", ["Open Network.", "Choose Multicast for many screens, or Unicast for one to one.", "Choose the same on the encoder and the decoder."], {"p": 14, "go": "web:n9"}),
  T("Give it a fixed IP address", "static dhcp", ["Open Network and choose Static.", "Type the address and press Apply, then restart."], {"p": 14, "go": "web:n4"}),
  T("Find this box in the rack", "blink identify show me", ["Open Network.", "Press Show Me. The lights on the front blink."], {"p": 14, "go": "web:n7"}),
  T("No picture on the screen", "black screen no video geen beeld", ["The casting mode must be Multicast on both the encoder and the decoder."], {"p": 19, "go": "web:n9"}),
  T("The picture is late", "delay latency lag", ["Open System, Utilities. Send GET_JUMBO_MTU.", "If the answer is that it is off, send SET_JUMBO_MTU 1 and restart."], {"p": 19, "go": "web:s8"}),
  T("The picture is broken or black", "artifacts blocks switch", ["Set Jumbo Frame on the switch to 8000 or more.", "Switch IGMP Snooping on, with its settings for port, VLAN, Fast Leave and Querier."], {"p": [9, 19], "part": "lan"}),
  T("Update the firmware", "upgrade software", ["Open System, Update Firmware.", "Choose the .bin file and press Upload."], {"p": 10, "go": "web:s3"}),
  T("Reset to factory settings", "default erase fabrieksinstellingen", ["Take the power off.", "Hold MODE / CH + and connect the power.", "Let go when POWER and LINK blink together, after 15 to 30 seconds. Then restart.", "Or press Factory Default at System, Utilities."], {"p": [5, 11], "part": "chp", "go": "web:s5", "warn": "You lose your own settings."})
 ],
 menus: { title: 'Practice WebGUI', intro: 'A working copy of the WebGUI. The box has no other menu.', frame: 'menu.html', tabs: [WEBUI.tab(LUMWEB[0])] },
 modelNote: 'Built from the photos in the maker’s data sheet and the size in it, 128 x 25 x 108 mm with the mounting edges, and checked with the drawings in the manual.',
 unsure: ["The number and place of the air holes: they are too small in the photos to count.", "The pages System, Video Wall and Network are pictured only for the encoder. The manual says that they are the same, except for the EDID choice.", "The resolution list has more choices. The manual shows only one format besides Pass-Through and Native."],
 gaps: ["The underside is not in any picture, so it is plain on the model.", "The logos on the lid are left out of the model.", "The manual does not show the page About.", "The table with specifications says that RS-232 is a 9-pin connector. The box has a 3.5 mm socket for an adapter cable."],
 build: k => LumensDBox(k, 'D40D')
});
}

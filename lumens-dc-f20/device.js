/* Lumens DC-F20. Facts: the maker's manual. p = printed page. Made by lumens-tools/mkdoc.py. */
{
const T = (n, say, steps, x) => ({ n, say, steps, ...x });
Guide({
 title: "Lumens DC-F20", maker: 'Lumens', example: "make the picture sharp",
 intro: "A folding document camera that gets its power over USB. Turn the 3D model and tap a part to read what it does.",
 manual: { url: DOCURL, name: "Lumens DC-F20 User Manual, English (PDF)", offset: 1, note: 'Page numbers are the ones printed in the manual. The link opens the PDF one page further, on the same page.' },
 sources: [{ n: 'Lumens, product page of the DC-F20 (photos and sizes)', url: 'https://www.mylumens.com/en/Products_detail/1079/x' }],
 dist: 21, center: [0, 0, 1.2], floor: -5,
 views: { main: { n: 'Overview', az: 40, el: 14, d: 21 }, front: { n: 'Front', az: 0, el: 4, d: 21 }, side: { n: 'USB side', az: 90, el: 2, d: 21 }, left: { n: 'Lock side', az: -90, el: 2, d: 21 }, rear: { n: 'Back', az: 180, el: 4, d: 21 }, top: { n: 'Head from above', az: 20, el: 55, d: 7, t: [0, 5, 1.4] }, under: { n: 'Head from below', az: 20, el: -35, d: 5.5, t: [0, 4.7, 1.6] }, foot: { n: 'Foot', az: 45, el: 30, d: 9, t: [0, -4.4, .8] } },
 groups: [{"id": "head", "n": "Camera head", "zoom": 5}, {"id": "arm", "n": "Arms", "zoom": 9}, {"id": "base", "n": "Sockets and foot", "zoom": 6}],
 controls: [
  {"id": "lampkey", "n": "Lamp button", "label": "No label", "g": "head", "what": "Changes the brightness of the lamp: High, Intermediate, Low or Off.", "p": 3, "k": "light brightness led on off"},
  {"id": "auto", "n": "AUTO button (Auto Tune and Rotate)", "label": "AUTO", "g": "head", "what": "Short press: sets the best brightness and focus. Hold for 2 seconds: turns the picture by 180 degrees.", "p": [3, 6], "k": "focus sharp rotate upside down exposure autofocus"},
  {"id": "led", "n": "Status light", "label": "No label", "g": "head", "what": "Blue: the camera sends a picture. Off: no picture.", "p": 3, "k": "blue indicator power"},
  {"id": "mic", "n": "Microphone", "label": "No label", "g": "head", "what": "Built-in microphone.", "p": 3, "k": "sound audio"},
  {"id": "lamp", "n": "Lamp", "label": "No label", "g": "head", "what": "Lights the document. You set it with the lamp button on top.", "p": 3, "k": "light led"},
  {"id": "lens", "n": "Lens", "label": "No label", "g": "head", "what": "The camera lens. It covers up to 420 x 297 mm (A3).", "p": [3, 6], "k": "camera size coverage a3"},
  {"id": "head", "n": "Camera head", "label": "No label", "g": "arm", "what": "Turns 180 degrees on the arm.", "p": 4, "k": "tilt angle", "warn": "Only turn the arms within the angles in the drawing. The manual warns that wrong use can damage the camera."},
  {"id": "upper", "n": "Upper arm", "label": "No label", "g": "arm", "what": "Turns on the middle joint: 180 degrees to one side and 170 degrees to the other. It folds into the lower arm.", "p": 4, "k": "height fold angle"},
  {"id": "lower", "n": "Lower arm", "label": "No label", "g": "arm", "what": "Stands on the foot. Folded, the head and the upper arm lie in its opening.", "p": 4, "k": "stand fold", "spec": [["Folded", "265 x 65 x 24 mm"], ["Open", "150 x 65 x 404.75 mm"], ["Weight", "310 g"]]},
  {"id": "usb", "n": "USB Type-C port", "label": "USB", "g": "base", "what": "Connects to a USB port of the computer. Gives power and carries the picture, up to 2592 x 1944 at 30 frames.", "p": [3, 5], "k": "power computer cable connect usb-c"},
  {"id": "lock", "n": "Kensington lock hole", "label": "No label", "g": "base", "what": "For a safety lock.", "p": 3, "k": "theft security"},
  {"id": "hinge", "n": "Foot hinge", "label": "No label", "g": "base", "what": "Joins the arm and the foot.", "p": 4, "k": "fold"},
  {"id": "foot", "n": "Foot", "label": "No label", "g": "base", "what": "Metal plate that the camera stands on.", "p": 3, "k": "base stand"},
  {"id": "screw", "n": "Fixed lock holes", "label": "No label", "g": "base", "what": "Two holes to screw the camera to a platform.", "p": 3, "k": "mount fix table"}
 ],
 tasks: [
  T("Connect the camera to a computer", "usb cable install power", ["Connect the USB Type-C port to a USB port of the computer. The camera then has power.", "Install the Ladibug software of Lumens.", "Is the light still off? Switch the picture on in the software. The light turns blue."], {"p": 5, "part": "usb"}),
  T("Make the picture sharp and bright", "focus blurry exposure auto tune", ["Press AUTO briefly."], {"p": [3, 6], "part": "auto"}),
  T("Turn the picture upside down", "rotate 180 degrees flip", ["Hold AUTO for 2 seconds."], {"p": 3, "part": "auto"}),
  T("Set the lamp", "light brighter darker off", ["Press the lamp button to go through High, Intermediate, Low and Off."], {"p": 3, "part": "lampkey"}),
  T("Place the document", "paper position a3 area", ["Put it under the lens. The camera covers up to 420 x 297 mm.", "Set the arm and the head.", "Press AUTO."], {"p": 6, "part": "lens"}),
  T("Set the arm", "height angle fold open", ["Turn the head by up to 180 degrees.", "Turn the middle joint by up to 180 degrees to one side or 170 degrees to the other."], {"p": 4, "part": "upper"}),
  T("Set 50 or 60 Hz at the first start", "power frequency flicker configure", ["Start Ladibug for the first time. The window Configure opens.", "Choose the frequency of your country, 60Hz or 50Hz.", "Press Save."], {"p": 6}),
  T("Use it in Skype, Zoom or Teams", "meeting video call webcam", ["In Skype, open Setting, Audio & Video.", "Choose Lumens DC-F20 as camera.", "Choose Lumens DC-F20 Audio as microphone.", "Zoom, Teams and Google Meet work too."], {"p": 7, "part": "usb"}),
  T("Use it with an interactive whiteboard", "iwb projector", ["Connect the camera to the computer with USB.", "Connect the computer to the projector with HDMI and to the whiteboard with USB."], {"p": 5, "part": "usb"}),
  T("Fix the camera to a table", "mount screw platform", ["Put screws through the two holes in the foot and tighten them."], {"p": 3, "part": "screw"}),
  T("Lock it against theft", "kensington security", ["Use the lock hole on the side of the arm."], {"p": 3, "part": "lock"}),
  T("The light stays off", "no power led no picture", ["Check the USB cable.", "Switch the picture on in the software. The light turns blue."], {"p": 8, "part": "led"}),
  T("No picture in Ladibug", "black screen not working", ["Try another USB cable.", "Try a USB port on the back of the computer, or another one.", "Close other programs that use the camera."], {"p": 8, "part": "usb"}),
  T("The picture does not get sharp", "cannot focus blurry", ["Make the distance between the lens and the document larger.", "Press AUTO."], {"p": 8, "part": "auto"}),
  T("The picture flickers", "50 hz 60 hz light", ["Open the Camera Settings of Ladibug and set the power frequency to 50 Hz, if your country uses that."], {"p": 8}),
  T("The camera does not work well", "weak usb power hub", ["The USB port on the front of the computer may give too little power. Use one on the back, or a USB hub with its own power adapter."], {"p": 8, "part": "usb"})
 ],
 modelNote: "Built from the size drawings and the numbered pictures in the manual (p. 3 and 4) and the maker’s product photos. It stands as in the size drawing, 404.75 mm high.",
 unsure: ["The exact shape of the joints between the arms and the head.", "The thickness of the foot plate."],
 gaps: ["The camera has no menu of its own. The program Ladibug has its own manual and is not copied here.", "The product page gives other sizes when open (65 x 175.1 x 392.5 mm) and 0.36 kg. The guide uses the sizes of the manual."],
 build: k => LumensDCF20(k)
});
}

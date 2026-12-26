/* Lumens DC136. Facts: the maker's manual. p = printed page. Made by lumens-tools/mkdoc.py. */
{
const T = (n, say, steps, x) => ({ n, say, steps, ...x });
Guide({
 title: "Lumens DC136", maker: 'Lumens', example: "hold the picture",
 intro: "A red document camera on a gooseneck that gets its power over USB. Turn the 3D model and tap a part to read what it does.",
 manual: { url: DOCURL, name: "Lumens DC136 User Manual, English (PDF)", offset: 1, note: 'Page numbers are the ones printed in the manual. The link opens the PDF one page further, on the same page.' },
 sources: [{ n: 'Lumens, product page of the DC136 (photos and sizes)', url: 'https://www.mylumens.com/en/Products_detail/1063/x' }],
 dist: 22, center: [0, 0, 2.4], floor: -4.7,
 views: { main: { n: 'Overview', az: 38, el: 20, d: 23 }, front: { n: 'Front', az: 0, el: 12, d: 23 }, side: { n: 'Side', az: 90, el: 3, d: 23 }, rear: { n: 'Rear', az: 180, el: 6, d: 7, t: [0, -3.9, -1.4] }, panel: { n: 'Buttons', az: 0, el: 52, d: 8, t: [0, -3.6, .8] }, head: { n: 'Head from above', az: 25, el: 45, d: 8, t: [0, .9, 5.6] }, under: { n: 'Head from below', az: 20, el: -50, d: 7, t: [0, .9, 5.6] }, bottom: { n: 'Underside', az: 0, el: -80, d: 10, t: [0, -4.6, 0] } },
 groups: [{"id": "panel", "n": "Control panel", "zoom": 5}, {"id": "head", "n": "Camera head", "zoom": 6}, {"id": "base", "n": "Base and gooseneck", "zoom": 8}],
 controls: [
  {"id": "lampkey", "n": "LAMP button", "label": "LAMP", "g": "panel", "what": "Switches the lamp on or off.", "p": 8, "k": "light led on off"},
  {"id": "freeze", "n": "FREEZE button", "label": "FREEZE", "g": "panel", "what": "Holds the picture on the screen. Press again to go on.", "p": 8, "k": "pause still hold"},
  {"id": "capture", "n": "CAPTURE button", "label": "CAPTURE", "g": "panel", "what": "Saves the picture to the computer.", "p": 8, "k": "photo snapshot save picture"},
  {"id": "auto", "n": "AUTO TUNE button", "label": "AUTO TUNE", "g": "panel", "what": "Sets the best brightness and focus.", "p": 8, "k": "sharp focus exposure autofocus"},
  {"id": "panel", "n": "Control panel", "label": "No label", "g": "panel", "what": "The four buttons on the base.", "p": [3, 8], "k": "buttons"},
  {"id": "led", "n": "Status light", "label": "No label", "g": "head", "what": "On: the camera sends a picture. Off: no picture.", "p": 3, "k": "power indicator"},
  {"id": "mic", "n": "Microphone", "label": "No label", "g": "head", "what": "Built-in microphone.", "p": 3, "k": "sound audio"},
  {"id": "af", "n": "AF buttons", "label": "FOCUS", "g": "head", "what": "One on each side of the head. Focuses the picture. Page 10 calls it FOCUS.", "p": [3, 10], "k": "focus sharp autofocus"},
  {"id": "lens", "n": "Lens", "label": "No label", "g": "head", "what": "The camera lens.", "p": 3, "k": "camera"},
  {"id": "lamp", "n": "Lamp", "label": "No label", "g": "head", "what": "Lights the document. Switch it with LAMP on the base.", "p": 8, "k": "light led"},
  {"id": "head", "n": "Camera head", "label": "No label", "g": "head", "what": "Holds the lens, the lamp and the microphone.", "p": 3, "k": "camera"},
  {"id": "neck", "n": "Gooseneck", "label": "No label", "g": "base", "what": "Bend it so that the head hangs in front of the base. The manual marks a head behind the base as incorrect use.", "p": [3, 4], "k": "arm height position bend"},
  {"id": "usb", "n": "USB port", "label": "USB", "g": "base", "what": "Connects to a USB port of the computer. Gives power and carries the picture. No power supply is needed.", "p": [3, 5], "k": "computer cable power connect", "spec": [["Type", "USB 3.0"]]},
  {"id": "base", "n": "Base", "label": "No label", "g": "base", "what": "Carries the gooseneck and the control panel.", "p": 3, "k": "foot stand"},
  {"id": "vesa", "n": "Screw holes for a VESA mount", "label": "No label", "g": "base", "what": "Under the base, 75 x 75 mm, for M4 screws. Screw length: 5 mm plus the thickness of the mount.", "p": 5, "k": "mount wall arm fix"},
  {"id": "lock", "n": "Anti-theft lock slot", "label": "Lock", "g": "base", "what": "For a lock against theft.", "p": 3, "k": "theft security kensington"},
  {"id": "reset", "n": "Reset button", "label": "No label", "g": "base", "what": "The manual names it, but does not say what it resets.", "p": 3, "k": "restart"}
 ],
 tasks: [
  T("Connect the camera to a computer", "usb cable install power", ["Connect the USB port to a USB port of the computer.", "Install the Ladibug software of Lumens and start it."], {"p": [5, 7], "part": "usb"}),
  T("Make the picture sharp and bright", "focus blurry exposure auto tune", ["Press AUTO TUNE on the base. An AF button on the head also focuses."], {"p": [7, 8], "part": "auto"}),
  T("Switch the lamp on or off", "light brighter dark", ["Press LAMP."], {"p": 8, "part": "lampkey"}),
  T("Hold the picture", "freeze pause still", ["Press FREEZE. Press it again to go on."], {"p": 8, "part": "freeze"}),
  T("Save a picture", "photo snapshot capture", ["Press CAPTURE. The picture goes to the computer."], {"p": 8, "part": "capture"}),
  T("Set the head the right way", "position gooseneck upside down", ["Bend the gooseneck so that the head hangs in front of the base.", "Put the document under the head."], {"p": 4, "part": "neck"}),
  T("Set the power frequency at the first start", "50 60 hz flicker", ["Start Ladibug for the first time.", "Set the power frequency in the window that opens."], {"p": 7}),
  T("Use it in Skype, Zoom or Teams", "meeting video call webcam", ["In Skype, open Setting, Audio & Video.", "Choose Lumens DC136 Video Camera as camera.", "Choose Lumens DC136 Audio as microphone.", "Zoom, Teams and Google Meet work too."], {"p": 9, "part": "usb"}),
  T("The picture is mirrored in a video program", "mirror flipped rotate", ["Turn the picture with the Ladibug software."], {"p": 9}),
  T("Use it with an interactive whiteboard", "iwb projector", ["Connect the camera to the computer with USB.", "Connect the computer to the projector and to the whiteboard."], {"p": 5, "part": "usb"}),
  T("Use it on a microscope", "eyepiece adapter 28 mm", ["Put the optional adapter on the microscope. It fits eyepieces of 28 mm.", "Put the lens on the adapter.", "Not sharp? Press FOCUS on the side of the head."], {"p": 10, "part": "af"}),
  T("Mount it on a wall or arm", "vesa screws 75", ["Use a VESA mount of 75 x 75 mm.", "Use M4 screws, 5 mm longer than the mount is thick."], {"p": 5, "part": "vesa"}),
  T("The camera gets no power", "no light dead", ["Check that the USB cable is connected."], {"p": 11, "part": "usb"}),
  T("The picture does not get sharp", "cannot focus blurry", ["Move the document away from the lens.", "Press an AF button on the side of the head."], {"p": 11, "part": "af"}),
  T("The camera does not work well", "weak usb power hub", ["The USB port on the front of the computer may give too little power. Use one on the back, or a USB hub with its own power adapter."], {"p": 11, "part": "usb"}),
  T("The picture flickers", "50 hz 60 hz light", ["Ladibug starts at 60 Hz. Set the power frequency to 50 Hz if your country uses that."], {"p": 11}),
  T("Time Lapse stops the picture", "freeze hub bandwidth", ["Connect the camera straight to the computer, without a USB hub."], {"p": 11, "part": "usb"}),
  T("No picture in Ladibug", "black screen not working", ["Try another USB cable.", "Try a USB port on the back of the computer, or another one.", "Close other programs that use the camera."], {"p": 11, "part": "usb"})
 ],
 modelNote: "Built from the maker’s product photos, the drawings in the manual (p. 3) and the size on the product page, 350 x 106 x 380 mm when open. The height of the gooseneck depends on how you bend it.",
 unsure: ["Where the screw holes and rubber feet under the base sit. The model follows the drawing of the DC172, which has the same body.", "The exact shape of the head and the base. The manual has no size drawing."],
 gaps: ["The program Ladibug has its own manual and is not copied here.", "The manual does not explain the reset button."],
 build: k => LumensLadybug(k, { usb3: 1, reset: 1 })
});
}

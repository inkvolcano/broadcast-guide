/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "three",
  "n": "Unstable with 3 or more motors on an ALEXA Mini",
  "who": "maker",
  "now": "open",
  "ver": "Known issue, notes of Apr 2026",
  "what": "This can happen in radio host mode, when the extra LBUS cable for lens data is connected too.",
  "fix": "Do not connect that extra LBUS cable.",
  "src": [
   [
    "ARRI, Hi-5 SUP 3.4.2 release notes, Apr 2026",
    "https://www.arri.com/resource/blob/403582/c3bd6c0c11c8e6290e654107471cba71/hi-5-hi-5-sx-sup-3-4-2-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "zoom",
  "n": "Zoom does not respond after an update",
  "who": "maker",
  "now": "open",
  "ver": "Known issue, notes of Apr 2026",
  "what": "",
  "fix": "Turn the motor off and on.",
  "src": [
   [
    "ARRI, Hi-5 SUP 3.4.2 release notes, Apr 2026",
    "https://www.arri.com/resource/blob/403582/c3bd6c0c11c8e6290e654107471cba71/hi-5-hi-5-sx-sup-3-4-2-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "dir",
  "n": "Motor direction changes to left",
  "who": "maker",
  "now": "open",
  "ver": "Known issue, notes of Apr 2026",
  "what": "This can happen when you connect an ALEXA camera.",
  "fix": "Check the direction after you connect the camera.",
  "src": [
   [
    "ARRI, Hi-5 SUP 3.4.2 release notes, Apr 2026",
    "https://www.arri.com/resource/blob/403582/c3bd6c0c11c8e6290e654107471cba71/hi-5-hi-5-sx-sup-3-4-2-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "lbus",
  "n": "No camera control over LBUS",
  "who": "maker",
  "now": "design",
  "ver": "Notes of Apr 2026",
  "what": "Camera control and playback do not work that way.",
  "fix": "Use the CAM connector.",
  "src": [
   [
    "ARRI, Hi-5 SUP 3.4.2 release notes, Apr 2026",
    "https://www.arri.com/resource/blob/403582/c3bd6c0c11c8e6290e654107471cba71/hi-5-hi-5-sx-sup-3-4-2-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "cal",
  "n": "Scales gray after a manual calibration",
  "who": "maker",
  "now": "open",
  "ver": "Known issue, notes of Apr 2026",
  "what": "It can happen with the Hi-5. The motor itself still works.",
  "fix": "Calibrate again or restart the system.",
  "src": [
   [
    "ARRI, Hi-5 SUP 3.4.2 release notes, Apr 2026",
    "https://www.arri.com/resource/blob/403582/c3bd6c0c11c8e6290e654107471cba71/hi-5-hi-5-sx-sup-3-4-2-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "fail",
  "n": "Camera reports a failed update",
  "who": "maker",
  "now": "open",
  "ver": "Known issue, notes of Apr 2026",
  "what": "This can show when you update over LBUS with an ALEXA camera. The update usually did work.",
  "fix": "Check the firmware version, or update with a Hi-5.",
  "src": [
   [
    "ARRI, Hi-5 SUP 3.4.2 release notes, Apr 2026",
    "https://www.arri.com/resource/blob/403582/c3bd6c0c11c8e6290e654107471cba71/hi-5-hi-5-sx-sup-3-4-2-release-notes-data.pdf"
   ]
  ]
 }
]});

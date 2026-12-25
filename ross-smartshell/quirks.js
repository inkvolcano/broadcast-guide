/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "pre",
  "n": "Pedestal preset cannot be cued again",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in version 8.0c",
  "what": "This can happen after you move another axis than XY.",
  "fix": "Move the XY axis a little first.",
  "src": [
   [
    "Ross, Robotics software release notes 8.0c",
    "https://documentation.rossvideo.com/files/Manuals/Camera%20Motion%20Systems/SmartShell/Robotics_Software_Release_Notes_v8.0c_(5100DR-308-8.0C).pdf"
   ]
  ]
 },
 {
  "id": "stop",
  "n": "Progress bar runs on after Stop All",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in version 8.0c",
  "what": "The pedestal does stop.",
  "src": [
   [
    "Ross, Robotics software release notes 8.0c",
    "https://documentation.rossvideo.com/files/Manuals/Camera%20Motion%20Systems/SmartShell/Robotics_Software_Release_Notes_v8.0c_(5100DR-308-8.0C).pdf"
   ]
  ]
 },
 {
  "id": "inst",
  "n": "Update of Robotics Server fails",
  "who": "maker",
  "now": "open",
  "ver": "Known issue when going from 8.0a to 8.0b",
  "what": "",
  "fix": "Remove the 8.0a server completely, then install 8.0b.",
  "src": [
   [
    "Ross, Robotics software release notes 8.0c",
    "https://documentation.rossvideo.com/files/Manuals/Camera%20Motion%20Systems/SmartShell/Robotics_Software_Release_Notes_v8.0c_(5100DR-308-8.0C).pdf"
   ]
  ]
 },
 {
  "id": "ptz",
  "n": "No connection to PTZ cameras after a reboot",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 8.0c",
  "what": "This was with Robotics Server and DashBoard on one computer.",
  "fix": "Update to version 8.0c or later.",
  "src": [
   [
    "Ross, Robotics software release notes 8.0c",
    "https://documentation.rossvideo.com/files/Manuals/Camera%20Motion%20Systems/SmartShell/Robotics_Software_Release_Notes_v8.0c_(5100DR-308-8.0C).pdf"
   ]
  ]
 },
 {
  "id": "route",
  "n": "Router requests time out",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 7.3b",
  "what": "This was with Probel SW-P-08, when a route already existed.",
  "fix": "Update to version 7.3b or later.",
  "src": [
   [
    "Ross, Robotics software release notes 8.0c",
    "https://documentation.rossvideo.com/files/Manuals/Camera%20Motion%20Systems/SmartShell/Robotics_Software_Release_Notes_v8.0c_(5100DR-308-8.0C).pdf"
   ]
  ]
 },
 {
  "id": "tally",
  "n": "Tally on the wrong button of the CX-3R",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 7.3b",
  "what": "This was with empty places in a camera group.",
  "fix": "Update to version 7.3b or later.",
  "src": [
   [
    "Ross, Robotics software release notes 8.0c",
    "https://documentation.rossvideo.com/files/Manuals/Camera%20Motion%20Systems/SmartShell/Robotics_Software_Release_Notes_v8.0c_(5100DR-308-8.0C).pdf"
   ]
  ]
 },
 {
  "id": "warn",
  "n": "Camera buttons flash an amber WARNING",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 7.0b (Jun 2024)",
  "what": "",
  "fix": "Update to version 7.0b (Jun 2024) or later.",
  "src": [
   [
    "Ross, Robotics firmware release notes 7.2e, Feb 2026",
    "https://documentation.rossvideo.com/files/Manuals/Camera%20Motion%20Systems/SmartShell/Robotics_Firmware_Release_Notes_v7.2e_(5100DR-308-7.2E).pdf"
   ]
  ]
 }
]});

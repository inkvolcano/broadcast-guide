/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "grip",
  "n": "Hand grip does not start the recording",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v01.05.0300 (7 Dec 2022)",
  "what": "This was with the camera connected to a DJI RS 3 Pro over Bluetooth.",
  "fix": "Update to v01.05.0300 (7 Dec 2022) or later.",
  "src": [
   [
    "DJI, Transmission release notes, Apr 2024 (copy at xcopter.com)",
    "https://xcopter.com/download/DJI_Transmission_Release_Notes_en_20240409.pdf"
   ]
  ]
 },
 {
  "id": "rate",
  "n": "Output frame rate does not follow the input",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v01.05.0300 (7 Dec 2022)",
  "what": "This was for HDMI and SDI.",
  "fix": "Update to v01.05.0300 (7 Dec 2022) or later.",
  "src": [
   [
    "DJI, Transmission release notes, Apr 2024 (copy at xcopter.com)",
    "https://xcopter.com/download/DJI_Transmission_Release_Notes_en_20240409.pdf"
   ]
  ]
 },
 {
  "id": "web",
  "n": "No video output in Webcam mode",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v01.05.0300 (7 Dec 2022)",
  "what": "This is a setting of the USB-C port. DJI calls it rare.",
  "fix": "Update to v01.05.0300 (7 Dec 2022) or later.",
  "src": [
   [
    "DJI, Transmission release notes, Apr 2024 (copy at xcopter.com)",
    "https://xcopter.com/download/DJI_Transmission_Release_Notes_en_20240409.pdf"
   ]
  ]
 },
 {
  "id": "fan",
  "n": "Loud fan",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v01.05.0300 (7 Dec 2022)",
  "what": "DJI made the fan quieter and added fan modes.",
  "fix": "Update to v01.05.0300 (7 Dec 2022) or later.",
  "src": [
   [
    "DJI, Transmission release notes, Apr 2024 (copy at xcopter.com)",
    "https://xcopter.com/download/DJI_Transmission_Release_Notes_en_20240409.pdf"
   ]
  ]
 },
 {
  "id": "bat",
  "n": "Linking fails with other makers' batteries",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V01.05.0500 (9 Aug 2023)",
  "what": "DJI calls it rare.",
  "fix": "Update to V01.05.0500 (9 Aug 2023) or later.",
  "src": [
   [
    "DJI, Transmission release notes, Apr 2024 (copy at xcopter.com)",
    "https://xcopter.com/download/DJI_Transmission_Release_Notes_en_20240409.pdf"
   ]
  ]
 },
 {
  "id": "ver",
  "n": "Devices need the same generation of firmware",
  "who": "maker",
  "now": "design",
  "ver": "All versions",
  "what": "With older firmware on one device, the transmission may not work normally.",
  "fix": "Update all the transmission devices together, with the hand grips on the monitor.",
  "src": [
   [
    "DJI, Transmission release notes, Apr 2024 (copy at xcopter.com)",
    "https://xcopter.com/download/DJI_Transmission_Release_Notes_en_20240409.pdf"
   ]
  ]
 }
]});

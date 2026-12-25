/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "rate",
  "n": "Frame rate does not follow the input",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v01.05.0300 (7 Dec 2022)",
  "what": "The HDMI/SDI frame rate could not be set by itself to that of the input from the transmitter.",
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
  "fix": "Update all the transmission devices that you use together.",
  "src": [
   [
    "DJI, Transmission release notes, Apr 2024 (copy at xcopter.com)",
    "https://xcopter.com/download/DJI_Transmission_Release_Notes_en_20240409.pdf"
   ]
  ]
 }
]});

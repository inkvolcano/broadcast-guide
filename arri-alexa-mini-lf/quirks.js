/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "black",
  "n": "Viewfinder stays black after start",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 7.3.2",
  "what": "In rare cases the MVF-2 viewfinder shows nothing after the camera starts.",
  "fix": "Unplug the viewfinder and plug it in again.",
  "src": [
   [
    "ARRI, SUP 7.3.2 release notes, June 2025",
    "https://www.arri.com/resource/blob/396568/09cce9b014bacd931994c2c11f65a52f/alexa-mini-lf-sup-7-3-2-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "flicker",
  "n": "Slight flicker in the viewfinder",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 7.3.2",
  "what": "The upper part of the picture in the eyepiece can flicker slightly. The fold-out monitor does not show it.",
  "src": [
   [
    "ARRI, SUP 7.3.2 release notes, June 2025",
    "https://www.arri.com/resource/blob/396568/09cce9b014bacd931994c2c11f65a52f/alexa-mini-lf-sup-7-3-2-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "artifacts",
  "n": "SDI picture disturbed by the exposure tool",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 7.3.2",
  "what": "With REC 2020 as color space, turning the MVF-2 exposure tool on or off can disturb the SDI picture. ARRI calls this critical if that output is recorded or on air.",
  "src": [
   [
    "ARRI, SUP 7.3.2 release notes, June 2025",
    "https://www.arri.com/resource/blob/396568/09cce9b014bacd931994c2c11f65a52f/alexa-mini-lf-sup-7-3-2-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "magenta",
  "n": "Magenta tint after a change of recording mode",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 7.3.2",
  "what": "The SDI picture can be magenta for up to 5 seconds.",
  "src": [
   [
    "ARRI, SUP 7.3.2 release notes, June 2025",
    "https://www.arri.com/resource/blob/396568/09cce9b014bacd931994c2c11f65a52f/alexa-mini-lf-sup-7-3-2-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "zoom",
  "n": "Magnification stops before 200%",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 7.3.2",
  "what": "This depends on the recording format. The menu shows a higher number, but the picture does not get larger.",
  "src": [
   [
    "ARRI, SUP 7.3.2 release notes, June 2025",
    "https://www.arri.com/resource/blob/396568/09cce9b014bacd931994c2c11f65a52f/alexa-mini-lf-sup-7-3-2-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "alura",
  "n": "ALURA extenders are not recognized",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 7.3.2",
  "what": "Lens data in the menu, on SDI and on the WCU-4 ignores the 1.4x and 2.0x extenders.",
  "src": [
   [
    "ARRI, SUP 7.3.2 release notes, June 2025",
    "https://www.arri.com/resource/blob/396568/09cce9b014bacd931994c2c11f65a52f/alexa-mini-lf-sup-7-3-2-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "sync",
  "n": "Restart loop with EXT Sync",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 7.3.2",
  "what": "Changing the recording codec on the host camera makes the client cameras restart over and over.",
  "fix": "Set the codec before you set up EXT Sync.",
  "src": [
   [
    "ARRI, SUP 7.3.2 release notes, June 2025",
    "https://www.arri.com/resource/blob/396568/09cce9b014bacd931994c2c11f65a52f/alexa-mini-lf-sup-7-3-2-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "tc",
  "n": "Timecode off by one frame",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 7.3.2",
  "what": "This can happen when you leave playback with the REC button.",
  "fix": "Leave playback with the playback button on the viewfinder, or with the close button in the menu.",
  "src": [
   [
    "ARRI, SUP 7.3.2 release notes, June 2025",
    "https://www.arri.com/resource/blob/396568/09cce9b014bacd931994c2c11f65a52f/alexa-mini-lf-sup-7-3-2-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "wifi",
  "n": "Does not reconnect to WiFi",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 7.3.2",
  "what": "In rare cases a camera in client mode does not reconnect after a restart or a change of resolution.",
  "fix": "Restart the camera.",
  "src": [
   [
    "ARRI, SUP 7.3.2 release notes, June 2025",
    "https://www.arri.com/resource/blob/396568/09cce9b014bacd931994c2c11f65a52f/alexa-mini-lf-sup-7-3-2-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "newmvf",
  "n": "Newer viewfinder is slow with older software",
  "who": "maker",
  "now": "fixed",
  "ver": "SUP 7.1.1 or older",
  "what": "MVF-2 viewfinders with serial number 6850 and up can react very slowly.",
  "fix": "Update to SUP 7.1.2 or later.",
  "src": [
   [
    "ARRI, SUP 7.1.2 release notes",
    "https://www.arri.com:443/resource/blob/296440/21de57106f354a0fad9dfd9b6de85a6f/alexa-mini-lf-sup-7-1-2-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "drive",
  "n": "Newer 2 TB drives need newer software",
  "who": "maker",
  "now": "fixed",
  "ver": "SUP 7.1.1 or older",
  "what": "Compact Drive 2TB units with a serial number starting with 273 do not work with older software.",
  "fix": "Update to SUP 7.1.2 or later.",
  "src": [
   [
    "ARRI, SUP 7.1.2 release notes",
    "https://www.arri.com:443/resource/blob/296440/21de57106f354a0fad9dfd9b6de85a6f/alexa-mini-lf-sup-7-1-2-release-notes-data.pdf"
   ]
  ]
 }
]});

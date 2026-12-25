/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "ptz",
  "n": "Panasonic cameras drift",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 15.0a",
  "what": "The switcher did not always send the stop command for pan and tilt.",
  "fix": "Update to version 15.0a or later.",
  "src": [
   [
    "Ross, Acuity release notes 15.0a",
    "https://documentation.rossvideo.com/files/Release%20Notes%20(ARCHIVED%20DO%20NOT%20USE)/Acuity/Acuity%20Release%20Notes.pdf"
   ]
  ]
 },
 {
  "id": "ptzn",
  "n": "Panasonic camera control fails",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 15.0a",
  "what": "This happened when too many cameras were connected.",
  "fix": "Update to version 15.0a or later.",
  "src": [
   [
    "Ross, Acuity release notes 15.0a",
    "https://documentation.rossvideo.com/files/Release%20Notes%20(ARCHIVED%20DO%20NOT%20USE)/Acuity/Acuity%20Release%20Notes.pdf"
   ]
  ]
 },
 {
  "id": "msg",
  "n": "Panel messages lost",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 15.0a",
  "what": "Messages between frame and panel were rarely dropped or damaged.",
  "fix": "Update to version 15.0a or later.",
  "src": [
   [
    "Ross, Acuity release notes 15.0a",
    "https://documentation.rossvideo.com/files/Release%20Notes%20(ARCHIVED%20DO%20NOT%20USE)/Acuity/Acuity%20Release%20Notes.pdf"
   ]
  ]
 },
 {
  "id": "pers",
  "n": "Personality changes not saved",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 15.0a",
  "what": "Changes were lost unless you left the menu before storing.",
  "fix": "Update to version 15.0a or later.",
  "src": [
   [
    "Ross, Acuity release notes 15.0a",
    "https://documentation.rossvideo.com/files/Release%20Notes%20(ARCHIVED%20DO%20NOT%20USE)/Acuity/Acuity%20Release%20Notes.pdf"
   ]
  ]
 },
 {
  "id": "reset",
  "n": "Panel resets by itself",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 9.2p",
  "what": "This happened now and then.",
  "fix": "Update to version 9.2p or later.",
  "src": [
   [
    "Ross, Acuity release notes 15.0a",
    "https://documentation.rossvideo.com/files/Release%20Notes%20(ARCHIVED%20DO%20NOT%20USE)/Acuity/Acuity%20Release%20Notes.pdf"
   ]
  ]
 },
 {
  "id": "cc",
  "n": "Panel freezes with large custom controls",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 9.2p",
  "what": "It happened while you edited them.",
  "fix": "Update to version 9.2p or later.",
  "src": [
   [
    "Ross, Acuity release notes 15.0a",
    "https://documentation.rossvideo.com/files/Release%20Notes%20(ARCHIVED%20DO%20NOT%20USE)/Acuity/Acuity%20Release%20Notes.pdf"
   ]
  ]
 },
 {
  "id": "3d",
  "n": "3D sequences drop to 2D",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 9.2n",
  "what": "This came from loading several at the same time.",
  "fix": "Update to version 9.2n or later.",
  "src": [
   [
    "Ross, Acuity release notes 15.0a",
    "https://documentation.rossvideo.com/files/Release%20Notes%20(ARCHIVED%20DO%20NOT%20USE)/Acuity/Acuity%20Release%20Notes.pdf"
   ]
  ]
 },
 {
  "id": "frame",
  "n": "8RU frame starts as a 4RU frame",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 9.2d",
  "what": "Now and then the boards were assigned wrongly at power-up.",
  "fix": "Update to version 9.2d or later.",
  "src": [
   [
    "Ross, Acuity release notes 15.0a",
    "https://documentation.rossvideo.com/files/Release%20Notes%20(ARCHIVED%20DO%20NOT%20USE)/Acuity/Acuity%20Release%20Notes.pdf"
   ]
  ]
 }
]});

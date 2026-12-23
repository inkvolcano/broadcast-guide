/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "battery",
  "n": "Backup battery shows LOW without reason",
  "who": "maker",
  "now": "fixed",
  "ver": "V1.34",
  "what": "The console could report a low battery while there was enough power.",
  "fix": "Update to V1.35.",
  "src": [
   [
    "Yamaha, LS9 firmware V1.35 notes",
    "https://usa.yamaha.com/support/updates/ls9-firm.html"
   ]
  ]
 },
 {
  "id": "ha",
  "n": "\"No Response from External HA\"",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.33",
  "what": "Remote control of an external preamp could stop. V1.30 and V1.33 made it more stable; Yamaha says that this removes the problem or makes it rarer.",
  "fix": "Update to V1.33 or later.",
  "src": [
   [
    "Yamaha, LS9 firmware V1.33 notes",
    "https://usa.yamaha.com/support/updates/57591-en.html"
   ],
   [
    "Yamaha, LS9 firmware V1.30 notes",
    "https://usa.yamaha.com/support/updates/51378-en.html"
   ]
  ]
 },
 {
  "id": "geq",
  "n": "Flex15GEQ paste not taken over correctly",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.33",
  "what": "This happened when a copy with other bands was pasted or recalled.",
  "fix": "Update to V1.33 or later.",
  "src": [
   [
    "Yamaha, LS9 firmware V1.33 notes",
    "https://usa.yamaha.com/support/updates/57591-en.html"
   ]
  ]
 },
 {
  "id": "insert",
  "n": "LS9-32: moving a channel deletes an insert",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.30",
  "what": "Moving an input channel with an inserted GEQ to channels 33 to 64 could delete output insert data of the target.",
  "fix": "Update to V1.30 or later.",
  "src": [
   [
    "Yamaha, LS9 firmware V1.30 notes",
    "https://usa.yamaha.com/support/updates/51378-en.html"
   ]
  ]
 },
 {
  "id": "matrix",
  "n": "Insert of a STEREO bus not sent to MATRIX",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.34",
  "what": "The Post On insert setting did not always reach MATRIX sends 2 to 8.",
  "fix": "Update to V1.34 or later.",
  "src": [
   [
    "Yamaha, LS9 firmware V1.34 notes",
    "https://usa.yamaha.com/support/updates/61543-en.html"
   ]
  ]
 }
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "geq",
  "n": "Console freezes with a GEQ in racks 5 to 8",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V3.55",
  "what": "With V3.54 the console could freeze when a GEQ was placed in Virtual Rack 5 to 8, or changed by a scene recall.",
  "fix": "Update to V3.55 or later.",
  "src": [
   [
    "Yamaha, M7CL firmware V3.55 notes",
    "https://usa.yamaha.com/support/updates/52660-en.html"
   ]
  ]
 },
 {
  "id": "stin",
  "n": "ST IN works as pan, not balance",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V3.56",
  "what": "This happened now and then.",
  "fix": "Update to V3.56 or later.",
  "src": [
   [
    "Yamaha, M7CL firmware V3.56 notes",
    "https://usa.yamaha.com/support/updates/m7clv3-firm.html"
   ]
  ]
 },
 {
  "id": "matrix",
  "n": "Insert of a STEREO bus not sent to MATRIX",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V3.56",
  "what": "The Post On insert setting did not always reach MATRIX sends 2 to 8.",
  "fix": "Update to V3.56 or later.",
  "src": [
   [
    "Yamaha, M7CL firmware V3.56 notes",
    "https://usa.yamaha.com/support/updates/m7clv3-firm.html"
   ]
  ]
 },
 {
  "id": "ha",
  "n": "Remote control of external preamps unstable",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V3.54",
  "what": "The connection could stop, or the real gain could differ from the display. Yamaha says that the update removes this or makes it rarer.",
  "fix": "Update to V3.54 or later.",
  "src": [
   [
    "Yamaha, M7CL firmware V3.54 notes",
    "https://usa.yamaha.com/support/updates/52613-en.html"
   ]
  ]
 },
 {
  "id": "net",
  "n": "Console freezes on network data",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V3.51",
  "what": "In rare cases unexpected data on the Ethernet port, for instance with StageMix, froze the console.",
  "fix": "Update to V3.51 or later.",
  "src": [
   [
    "Yamaha, M7CL firmware V3.51 notes",
    "https://usa.yamaha.com/support/updates/46750-en.html"
   ]
  ]
 },
 {
  "id": "safe",
  "n": "Recall Safe skips external preamps",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V3.51",
  "what": "Recall Safe did not protect the settings of preamps connected through a card slot.",
  "fix": "Update to V3.51 or later.",
  "src": [
   [
    "Yamaha, M7CL firmware V3.51 notes",
    "https://usa.yamaha.com/support/updates/46750-en.html"
   ]
  ]
 }
]});

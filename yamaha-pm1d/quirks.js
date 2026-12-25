/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "ev",
  "n": "Console may hang on an empty scene",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in V2.08",
  "what": "This can happen when you assign an empty scene to Event 000 on the TC EVENT page.",
  "fix": "Assign a stored scene to Event 000.",
  "src": [
   [
    "Yamaha, PM1D V2.08 update page",
    "https://usa.yamaha.com/support/updates/46982_en.html"
   ]
  ]
 },
 {
  "id": "02r",
  "n": "No remote control from an 02R96 V2",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in V2.08",
  "what": "This is when PM1D Manager V2 runs on Windows 7.",
  "src": [
   [
    "Yamaha, PM1D V2.08 update page",
    "https://usa.yamaha.com/support/updates/46982_en.html"
   ]
  ]
 },
 {
  "id": "tc",
  "n": "Scene not recalled in EVENT TRIGGER",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V2.08",
  "what": "This happened when INC or DEC was run by timecode after an INTERVAL or MANUAL event.",
  "fix": "Update to V2.08 or later.",
  "src": [
   [
    "Yamaha, PM1D V2.08 update page",
    "https://usa.yamaha.com/support/updates/46982_en.html"
   ]
  ]
 },
 {
  "id": "prev",
  "n": "Cannot leave PREVIEW mode",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V2.08",
  "what": "This happened sometimes with two consoles.",
  "fix": "Update to V2.08 or later.",
  "src": [
   [
    "Yamaha, PM1D V2.08 update page",
    "https://usa.yamaha.com/support/updates/46982_en.html"
   ]
  ]
 },
 {
  "id": "last",
  "n": "Wrong scene after the last event",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.85",
  "what": "Console and engine could recall different scenes after the last event in the TC EVENT list.",
  "fix": "Update to V1.85 or later.",
  "src": [
   [
    "Yamaha, PM1D V1.85 update page",
    "https://usa.yamaha.com/support/updates/49205_en.html"
   ]
  ]
 },
 {
  "id": "back",
  "n": "No way back to version 1",
  "who": "maker",
  "now": "design",
  "ver": "CS1D with system software V2",
  "what": "You cannot return from version 2 to version 1.",
  "src": [
   [
    "Yamaha, PM1D V2.08 update page",
    "https://usa.yamaha.com/support/updates/46982_en.html"
   ]
  ]
 }
]});

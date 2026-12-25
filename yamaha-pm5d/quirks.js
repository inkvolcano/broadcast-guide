/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "scene",
  "n": "Scene number entry is cleared",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V2.26",
  "what": "This happened on an external keyboard when the number began like the current scene.",
  "fix": "Update to V2.26 or later.",
  "src": [
   [
    "Yamaha, PM5D firmware V2.26 notes",
    "https://usa.yamaha.com/support/updates/51216-en.html"
   ]
  ]
 },
 {
  "id": "v1",
  "n": "Old V1 data loads wrongly",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V2.22",
  "what": "Some settings, such as the input and output patch, did not match the screen.",
  "fix": "Update to V2.22 or later.",
  "src": [
   [
    "Yamaha, PM5D firmware V2.22 notes",
    "https://usa.yamaha.com/support/updates/46802-en.html"
   ]
  ]
 },
 {
  "id": "fader",
  "n": "Wrong levels on the FADER ASSIGN screen",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V2.20",
  "what": "The shown fader levels sometimes differed from the real ones.",
  "fix": "Update to V2.20 or later.",
  "src": [
   [
    "Yamaha, PM5D firmware V2.20 notes",
    "https://usa.yamaha.com/support/updates/46801-en.html"
   ]
  ]
 },
 {
  "id": "geq",
  "n": "Old effect stays after a scene recall",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V2.20",
  "what": "This happened when the scene changed an internal effect to a GEQ.",
  "fix": "Update to V2.20 or later.",
  "src": [
   [
    "Yamaha, PM5D firmware V2.20 notes",
    "https://usa.yamaha.com/support/updates/46801-en.html"
   ]
  ]
 },
 {
  "id": "skip",
  "n": "Scene skipped in the event list",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in V2.20, with a DSP5D",
  "what": "A scene with an INTERVAL trigger is now and then not recalled.",
  "fix": "Use TIME CODE as the trigger.",
  "src": [
   [
    "Yamaha, PM5D firmware V2.20 notes",
    "https://usa.yamaha.com/support/updates/46801-en.html"
   ]
  ]
 },
 {
  "id": "down",
  "n": "Newer consoles cannot go back",
  "who": "maker",
  "now": "design",
  "ver": "Consoles shipped with V2.27",
  "what": "They must run on V2.27 or later. An older version can stop the console from working.",
  "fix": "Install V2.27 again.",
  "src": [
   [
    "Yamaha, PM5D firmware V2.27 notes",
    "https://usa.yamaha.com/support/updates/pm5d-firm.html"
   ]
  ]
 }
]});

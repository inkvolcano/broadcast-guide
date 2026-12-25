/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "rev2",
  "n": "Picture only found at the start",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 10.6.5 (29 Dec 2025)",
  "what": "Units with revision 2 video cards may only detect video that is plugged in when they boot, or show no preview.",
  "fix": "Update to version 10.6.5 (29 Dec 2025) or later.",
  "src": [
   [
    "LiveU, Solo PRO release notes 10.6.5",
    "https://solohelp.liveu.tv/hc/en-us/articles/44897116956827"
   ]
  ]
 },
 {
  "id": "com",
  "n": "No contact with LiveU after an upgrade",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 10.6.5 (29 Dec 2025)",
  "what": "This happened sometimes.",
  "fix": "Update to version 10.6.5 (29 Dec 2025) or later.",
  "src": [
   [
    "LiveU, Solo PRO release notes 10.6.5",
    "https://solohelp.liveu.tv/hc/en-us/articles/44897116956827"
   ]
  ]
 },
 {
  "id": "hda",
  "n": "No usable HDMI sound",
  "m": [
   "hdmi"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 10.6.4 (6 May 2025)",
  "what": "Earlier 10.6 versions detected the wrong sample rate.",
  "fix": "Update to version 10.6.4 (6 May 2025) or later.",
  "src": [
   [
    "LiveU, Solo PRO release notes 10.6.4",
    "https://solohelp.liveu.tv/hc/en-us/articles/36671010212123"
   ]
  ]
 },
 {
  "id": "modem",
  "n": "Modem carries no data after a USB error",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 10.6.4 (6 May 2025)",
  "what": "",
  "fix": "Update to version 10.6.4 (6 May 2025) or later.",
  "src": [
   [
    "LiveU, Solo PRO release notes 10.6.4",
    "https://solohelp.liveu.tv/hc/en-us/articles/36671010212123"
   ]
  ]
 },
 {
  "id": "avm",
  "n": "No sound from AVMatrix switchers",
  "m": [
   "sdi"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 10.6.3",
  "what": "This was over SDI Level A.",
  "fix": "Update to version 10.6.3 or later.",
  "src": [
   [
    "LiveU, Solo PRO release notes 10.6.3",
    "https://solohelp.liveu.tv/hc/en-us/articles/35659901856795"
   ]
  ]
 },
 {
  "id": "mac",
  "n": "Two addresses on the network port",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 10.6.2",
  "what": "The Ethernet port sent out two MAC addresses.",
  "fix": "Update to version 10.6.2 or later.",
  "src": [
   [
    "LiveU, Solo PRO release notes 10.6.2",
    "https://solohelp.liveu.tv/hc/en-us/articles/32457312127771"
   ]
  ]
 },
 {
  "id": "lvlb",
  "n": "Sound missing or distorted on SDI Level B",
  "m": [
   "sdi"
  ],
  "who": "maker",
  "now": "part",
  "ver": "Version 10.6.0 (31 May 2024)",
  "what": "LiveU says that some devices still have it, including some Sony cameras.",
  "fix": "Update, then test the sound of your camera.",
  "src": [
   [
    "LiveU, Solo PRO release notes 10.6.0",
    "https://solohelp.liveu.tv/hc/en-us/articles/25455898637083"
   ]
  ]
 },
 {
  "id": "atem",
  "n": "ATEM Constellation loses its lock",
  "m": [
   "sdi"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 9.7.3",
  "what": "Other SDI Level B devices had it too. An early build of 9.7.3 (C2708) lacks this fix.",
  "fix": "Update to version 9.7.3 or later.",
  "src": [
   [
    "LiveU, Solo PRO release notes 9.7.3",
    "https://solohelp.liveu.tv/hc/en-us/articles/17028407605531"
   ]
  ]
 }
]});

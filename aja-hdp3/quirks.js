/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "lock",
  "n": "Slow or no lock after a signal change",
  "who": "maker",
  "now": "fixed",
  "ver": "Before Mini-Config 2.23.3 (2019)",
  "what": "AJA improved how the converter finds the signal again after a format change, a lost signal or a restart.",
  "fix": "Update with Mini-Config 2.23.3 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.23.3 release notes",
    "https://www.aja.com/pdf/2019/AJA_Mini-Config%E2%80%93Release%20Notes_v2.23.3.pdf"
   ]
  ]
 },
 {
  "id": "lockup",
  "n": "Could lock up on a format change",
  "who": "maker",
  "now": "fixed",
  "ver": "Before Mini-Config 2.15.1 (2016)",
  "what": "The converter could stop working when the format of the input changed.",
  "fix": "Update with Mini-Config 2.15.1 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.15.1 release notes",
    "https://www.aja.com/pdf/2016/AJA_MiniConfig_ReleaseNotes_v2.15.1.pdf"
   ]
  ]
 },
 {
  "id": "sdaudio",
  "n": "Distorted sound with SD video",
  "who": "maker",
  "now": "fixed",
  "ver": "Before Mini-Config 2.15.1 (2016)",
  "what": "This happened with 525i and 625i signals.",
  "fix": "Update with Mini-Config 2.15.1 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.15.1 release notes",
    "https://www.aja.com/pdf/2016/AJA_MiniConfig_ReleaseNotes_v2.15.1.pdf"
   ]
  ]
 }
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "svideo",
  "n": "Started in composite instead of S-Video",
  "who": "maker",
  "now": "fixed",
  "ver": "Before Mini-Config 2.26.13 (2025), firmware 2.7",
  "what": "This happened now and then at power-on. In local mode, switch SW-3 did not set the input to S-Video.",
  "fix": "Update with Mini-Config 2.26.13 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.26.13 release notes",
    "https://www.aja.com/pdf/2025/AJA_Mini-Config_v2.26.13_Release_Notes.pdf"
   ]
  ]
 },
 {
  "id": "colors",
  "n": "Blue and red color channels swapped",
  "who": "maker",
  "now": "fixed",
  "ver": "Before Mini-Config 2.26.10 (2024), firmware 2.6",
  "what": "This happened when the analog signal went off and on, or changed format.",
  "fix": "Update with Mini-Config 2.26.10 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.26.10 release notes",
    "https://www.aja.com/pdf/2024/AJA_Mini-Config_Release_Notes_v2.26.10.pdf"
   ]
  ]
 },
 {
  "id": "shift",
  "n": "Picture shifted by six pixels",
  "who": "maker",
  "now": "fixed",
  "ver": "Firmware 2.1",
  "what": "This fault came in with firmware 2.1.",
  "fix": "Update with Mini-Config 2.21.1 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.21.1 release notes",
    "https://www.aja.com/pdf/2017/AJA_MiniConfig_ReleaseNotes_v2.21.1.pdf"
   ]
  ]
 }
]});

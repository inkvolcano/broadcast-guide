/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "crc",
  "n": "Errors and picture noise after a frame restart",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v1.1",
  "what": "After the openGear frame was powered off and on, the card sometimes gave SDI with CRC errors and picture noise.",
  "fix": "Update to v1.1 or later.",
  "src": [
   [
    "AJA, OG-12GDA-2x4 release notes v1.1",
    "https://www.aja.com/pdf/2024/AJA_OG-12GDA-2x4_ReleaseNotes_v1.1.pdf"
   ]
  ]
 },
 {
  "id": "change",
  "n": "Errors and picture noise after an input change",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v1.1",
  "what": "When the input signal changed, the card sometimes gave SDI with CRC errors and picture noise.",
  "fix": "Update to v1.1 or later.",
  "src": [
   [
    "AJA, OG-12GDA-2x4 release notes v1.1",
    "https://www.aja.com/pdf/2024/AJA_OG-12GDA-2x4_ReleaseNotes_v1.1.pdf"
   ]
  ]
 }
]});

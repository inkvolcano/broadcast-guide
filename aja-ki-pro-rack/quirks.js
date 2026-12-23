/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "preset",
  "n": "Presets cannot be imported after a restart",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v6.9",
  "what": "A single preset could only be imported after it had been exported first.",
  "fix": "Update to v6.9 or later.",
  "src": [
   [
    "AJA, Ki Pro Rack v6.9 release notes",
    "https://www.aja.com/pdf/2023/AJA_Ki_Pro_Rack_Release_Notes_v6.9.pdf"
   ]
  ]
 },
 {
  "id": "space",
  "n": "Clips with a space in the name",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v6.9",
  "what": "A recording with a space in its file name could not be exported from the Ki Pro Rack.",
  "fix": "Update to v6.9 or later.",
  "src": [
   [
    "AJA, Ki Pro Rack v6.9 release notes",
    "https://www.aja.com/pdf/2023/AJA_Ki_Pro_Rack_Release_Notes_v6.9.pdf"
   ]
  ]
 },
 {
  "id": "vantage",
  "n": "Some Telestream clips are not recognized",
  "who": "maker",
  "now": "design",
  "ver": "v6.9",
  "what": "Clips made by the Flip 64 processor of Telestream Vantage are not recognized.",
  "fix": "AJA advises the Flip processor of Vantage instead.",
  "src": [
   [
    "AJA, Ki Pro Rack v6.9 release notes",
    "https://www.aja.com/pdf/2023/AJA_Ki_Pro_Rack_Release_Notes_v6.9.pdf"
   ]
  ]
 },
 {
  "id": "cc",
  "n": "Closed captions have limits",
  "who": "maker",
  "now": "design",
  "ver": "v6.0",
  "what": "Recording and playing captions does not work with DNxHD, nor with ProRes at PAL frame rates.",
  "src": [
   [
    "AJA, Ki Pro Rack v6.0 release notes",
    "https://www.aja.com/pdf/2016/AJA_Ki_Pro_Rack_ReleaseNotes_v6.0.pdf"
   ]
  ]
 }
]});

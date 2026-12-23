/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "fw",
  "n": "Bolero needs a recent version",
  "who": "maker",
  "now": "design",
  "ver": "With Bolero 3.3.1",
  "what": "Riedel asks for firmware 1.2.0 or later on a G1 unit and 2.0.9 or later on a G2 unit.",
  "fix": "Update the NSA-002A together with the Bolero system.",
  "src": [
   [
    "Riedel, Bolero 3.3.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Bolero_Release_Notes_3_3_1_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "event",
  "n": "No message when the unit drops out",
  "who": "maker",
  "now": "fixed",
  "ver": "Bolero before 3.3.0",
  "what": "With the network cable pulled out, the event \"IO Device Disconnected\" sometimes did not appear.",
  "fix": "Update Bolero to 3.3.0 or later.",
  "src": [
   [
    "Riedel, Bolero 3.3.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Bolero_Release_Notes_3_3_1_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "two",
  "n": "No more than two per Bolero antenna",
  "who": "maker",
  "now": "design",
  "what": "Up to two IO devices can connect to each antenna. A PunQtum speaker station counts as one too.",
  "src": [
   [
    "Riedel, Bolero 3.3.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Bolero_Release_Notes_3_3_1_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "gain",
  "n": "More output gain with newer Bolero firmware",
  "who": "maker",
  "now": "design",
  "ver": "Bolero 3.3.1",
  "what": "From this version, the output gain runs from -60 to +12 dB.",
  "src": [
   [
    "Riedel, Bolero 3.3.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Bolero_Release_Notes_3_3_1_JP_HIC.pdf"
   ]
  ]
 }
]});

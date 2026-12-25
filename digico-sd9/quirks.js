/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "bcast",
  "n": "Extra sound in the monitors",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1528",
  "what": "On the SD9 Broadcast, more than the chosen monitor source was sent to the monitors after a session load.",
  "fix": "Update to V1528 or later.",
  "src": [
   [
    "DiGiCo, V1528 release notes",
    "https://digico.biz/wp-content/uploads/2022/02/SD-and-Quantum-V1528-Release-Notes.pdf"
   ]
  ]
 },
 {
  "id": "snap",
  "n": "Snapshot times wrong",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1528",
  "what": "The duration was not correct when the timecode rate was not 25 fps.",
  "fix": "Update to V1528 or later.",
  "src": [
   [
    "DiGiCo, V1528 release notes",
    "https://digico.biz/wp-content/uploads/2022/02/SD-and-Quantum-V1528-Release-Notes.pdf"
   ]
  ]
 },
 {
  "id": "templ",
  "n": "Crash after a partial load",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1528",
  "what": "Loading a template session right after a partial load could cause an Access Violation error.",
  "fix": "Update to V1528 or later.",
  "src": [
   [
    "DiGiCo, V1528 release notes",
    "https://digico.biz/wp-content/uploads/2022/02/SD-and-Quantum-V1528-Release-Notes.pdf"
   ]
  ]
 },
 {
  "id": "ipad",
  "n": "Solo from the iPad covers one side only",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1528",
  "what": "Soloing a stereo output bus from the iPad app only soloed the left leg.",
  "fix": "Update to V1528 or later.",
  "src": [
   [
    "DiGiCo, V1528 release notes",
    "https://digico.biz/wp-content/uploads/2022/02/SD-and-Quantum-V1528-Release-Notes.pdf"
   ]
  ]
 },
 {
  "id": "klang",
  "n": "Work surface freezes with KLANG",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1528",
  "what": "This could happen when you opened a channel's expanded aux panel while KLANG was active.",
  "fix": "Update to V1528 or later.",
  "src": [
   [
    "DiGiCo, V1528 release notes",
    "https://digico.biz/wp-content/uploads/2022/02/SD-and-Quantum-V1528-Release-Notes.pdf"
   ]
  ]
 },
 {
  "id": "meter",
  "n": "Meters in empty channels",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1528",
  "what": "A change between layers with different meter bridge settings could show meters of another layer.",
  "fix": "Update to V1528 or later.",
  "src": [
   [
    "DiGiCo, V1528 release notes",
    "https://digico.biz/wp-content/uploads/2022/02/SD-and-Quantum-V1528-Release-Notes.pdf"
   ]
  ]
 }
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'24 Dec 2026',items:[
 {
  "id": "stop",
  "n": "Sometimes keeps moving after Stop",
  "who": "maker",
  "now": "fixed",
  "ver": "Before the firmware of 12 January 2026",
  "what": "The camera now and then ignored the command to stop pan and tilt.",
  "fix": "Update to the firmware of 12 January 2026 or later.",
  "src": [
   [
    "PTZOptics, Move 4K firmware changelog",
    "https://docs.ptzoptics.com/docs/cameras/move-4k/firmware/move-4k-firmware-changelog"
   ]
  ]
 },
 {
  "id": "cve",
  "n": "Anyone on the network can load firmware",
  "who": "maker",
  "now": "fixed",
  "ver": "12X up to 0.0.90, 20X up to 0.1.25, 30X up to 2.1.08",
  "what": "PTZOptics lists this security hole as CVE-2026-75969.",
  "fix": "Update to 0.0.98 (12X), 0.1.33 (20X) or 2.1.17 (30X).",
  "src": [
   [
    "PTZOptics, known vulnerabilities and fixes",
    "https://www.ptzoptics.com/known-vulnerabilities-and-fixes/"
   ]
  ]
 },
 {
  "id": "drift",
  "n": "Overshoots with Motion Sync",
  "who": "maker",
  "now": "open",
  "ver": "Firmware of 12 January 2026",
  "what": "The camera can go past the position for a moment and then drift back.",
  "src": [
   [
    "PTZOptics, Move 4K firmware changelog",
    "https://docs.ptzoptics.com/docs/cameras/move-4k/firmware/move-4k-firmware-changelog"
   ]
  ]
 },
 {
  "id": "multi",
  "n": "Tracking numbers change person",
  "who": "maker",
  "now": "open",
  "ver": "Firmware of 12 January 2026",
  "what": "With several people in view, Multi-Target Select may not keep the numbers on the same person.",
  "src": [
   [
    "PTZOptics, Move 4K firmware changelog",
    "https://docs.ptzoptics.com/docs/cameras/move-4k/firmware/move-4k-firmware-changelog"
   ]
  ]
 },
 {
  "id": "ndi",
  "n": "NDI freezes with USB video connected",
  "who": "maker",
  "now": "open",
  "ver": "Firmware of 27 February 2025",
  "what": "The NDI picture may freeze when USB also carries video.",
  "src": [
   [
    "PTZOptics, Move 4K firmware changelog",
    "https://docs.ptzoptics.com/docs/cameras/move-4k/firmware/move-4k-firmware-changelog"
   ]
  ]
 }
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'31 Dec 2026',items:[
 {
  "id": "alarm",
  "n": "An Alarms tab that does nothing",
  "who": "maker",
  "now": "fixed",
  "ver": "Release 2.072",
  "what": "The tab appears in DashBoard, but its settings have no effect and it does not give the expected results. The maker says not to use it.",
  "fix": "Update to release 2.082 or later.",
  "src": [
   [
    "Cobalt Digital, 9501-9502 release notes 2.101",
    "https://cobaltdigital.com/wp-content/uploads/2025/08/9501-9502_Release_Notes_rev_2.101.pdf"
   ]
  ]
 },
 {
  "id": "tcp",
  "n": "Timecode packets with a parity error",
  "who": "maker",
  "now": "fixed",
  "ver": "Before release 2.101",
  "what": "Two data words of the ATC timecode packets were wrong.",
  "fix": "Update to release 2.101 or later.",
  "src": [
   [
    "Cobalt Digital, 9501-9502 release notes 2.101",
    "https://cobaltdigital.com/wp-content/uploads/2025/08/9501-9502_Release_Notes_rev_2.101.pdf"
   ]
  ]
 },
 {
  "id": "cctab",
  "n": "No Closed Captioning tab",
  "who": "maker",
  "now": "fixed",
  "ver": "Before release 1.228",
  "what": "On cards without option +FS the tab was missing. The card did convert the captions, but you could not reach the settings.",
  "fix": "Update to release 1.228 or later.",
  "src": [
   [
    "Cobalt Digital, 9501-9502 release notes 2.101",
    "https://cobaltdigital.com/wp-content/uploads/2025/08/9501-9502_Release_Notes_rev_2.101.pdf"
   ]
  ]
 },
 {
  "id": "vtype",
  "n": "Video Type does not show the format",
  "who": "maker",
  "now": "fixed",
  "ver": "Before release 1.203",
  "what": "The Character Burner did not write the format of the input when Display Format was on Video Type.",
  "fix": "Update to release 1.203 or later.",
  "src": [
   [
    "Cobalt Digital, 9501-9502 release notes 2.101",
    "https://cobaltdigital.com/wp-content/uploads/2025/08/9501-9502_Release_Notes_rev_2.101.pdf"
   ]
  ]
 },
 {
  "id": "ltc",
  "n": "Timecode choices that the card does not have",
  "who": "maker",
  "now": "open",
  "ver": "Seen in release 1.228, with option +LTC",
  "what": "The LTC input list also has sources from outside, which these cards do not support. The choices have no effect on the rest.",
  "src": [
   [
    "Cobalt Digital, 9501-9502 release notes 2.101",
    "https://cobaltdigital.com/wp-content/uploads/2025/08/9501-9502_Release_Notes_rev_2.101.pdf"
   ]
  ]
 },
 {
  "id": "ret",
  "n": "Safe area lines on the analog output too",
  "who": "maker",
  "now": "fixed",
  "ver": "Releases 1.107 and 1.112",
  "what": "Turning the markers on for SDI also put them on the CVBS outputs.",
  "fix": "Update to release 1.198 or later.",
  "src": [
   [
    "Cobalt Digital, 9501-9502 release notes 2.101",
    "https://cobaltdigital.com/wp-content/uploads/2025/08/9501-9502_Release_Notes_rev_2.101.pdf"
   ]
  ]
 },
 {
  "id": "can",
  "n": "Card disappears from DashBoard",
  "who": "maker",
  "now": "fixed",
  "ver": "Before release 1.107",
  "what": "After many errors on the control bus of the frame, the card stopped sending until it was restarted.",
  "fix": "Update to release 1.107 or later.",
  "src": [
   [
    "Cobalt Digital, 9501-9502 release notes 2.101",
    "https://cobaltdigital.com/wp-content/uploads/2025/08/9501-9502_Release_Notes_rev_2.101.pdf"
   ]
  ]
 },
 {
  "id": "preg",
  "n": "Saved presets missing after a restart",
  "who": "maker",
  "now": "fixed",
  "ver": "Release 1.43",
  "what": "The list Select Preset could be empty after the card was restarted.",
  "fix": "Press Refresh at the bottom of the DashBoard page, or update to release 1.58 or later.",
  "src": [
   [
    "Cobalt Digital, 9501-9502 release notes 2.101",
    "https://cobaltdigital.com/wp-content/uploads/2025/08/9501-9502_Release_Notes_rev_2.101.pdf"
   ]
  ]
 }
]});

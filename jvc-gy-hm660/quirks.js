/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "fcp-tc",
  "n": "Final Cut Pro did not read AVCHD timecode",
  "who": "maker",
  "now": "fixed",
  "ver": "HM620 before V0110, HM660 before V0106",
  "what": "The timecode in AVCHD clips could not be imported properly.",
  "fix": "Update the firmware.",
  "src": [
   [
    "JVC, GY-HM620E firmware V0110 page",
    "https://de.jvc.com/pro/support/firmware/gyhm620e/"
   ]
  ]
 },
 {
  "id": "sdi-tc",
  "n": "Errors in the timecode on SDI",
  "m": [
   "620"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "HM620 before V0110 (August 2017)",
  "what": "The timecode in the SDI output could have errors.",
  "fix": "Update to V0110.",
  "src": [
   [
    "JVC, GY-HM620E firmware V0110 page",
    "https://de.jvc.com/pro/support/firmware/gyhm620e/"
   ]
  ]
 },
 {
  "id": "reset-after",
  "n": "Reset the system after an update",
  "m": [
   "620"
  ],
  "who": "maker",
  "now": "design",
  "ver": "Update to V0110",
  "what": "JVC says a system reset in the System menu is needed for a proper update.",
  "src": [
   [
    "JVC, GY-HM620E firmware V0110 page",
    "https://de.jvc.com/pro/support/firmware/gyhm620e/"
   ]
  ]
 }
]});

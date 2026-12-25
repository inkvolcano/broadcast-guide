/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "bat",
  "n": "Battery warning at shutdown",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.8.7 (13 Dec 2023)",
  "what": "Shure changed how the receiver warns and shuts down on a low battery.",
  "fix": "Update to firmware 1.8.7 (13 Dec 2023) or later.",
  "src": [
   [
    "Shure, P10R release notes",
    "https://www.shure.com/americas/support/downloads/release-notes/p10r-portable-receiver"
   ]
  ]
 },
 {
  "id": "bal",
  "n": "BAL presets not applied by IR sync",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.7.6",
  "what": "The BAL ST and BAL MX presets were left out.",
  "fix": "Update to firmware 1.7.6 or later.",
  "src": [
   [
    "Shure, P10R release notes",
    "https://www.shure.com/americas/support/downloads/release-notes/p10r-portable-receiver"
   ]
  ]
 },
 {
  "id": "save",
  "n": "IR sync mismatch",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.7.6",
  "what": "The state of POWER SAVE MODE could cause it.",
  "fix": "Update to firmware 1.7.6 or later.",
  "src": [
   [
    "Shure, P10R release notes",
    "https://www.shure.com/americas/support/downloads/release-notes/p10r-portable-receiver"
   ]
  ]
 },
 {
  "id": "scan",
  "n": "Home screen does not update",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.7.6",
  "what": "This happened after a scan was cancelled.",
  "fix": "Update to firmware 1.7.6 or later.",
  "src": [
   [
    "Shure, P10R release notes",
    "https://www.shure.com/americas/support/downloads/release-notes/p10r-portable-receiver"
   ]
  ]
 }
]});

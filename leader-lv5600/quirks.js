/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "str",
  "n": "Only 16 streams shown per port",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 7.5",
  "what": "Since then each port can show 32. This is for the SER05 and SER06 options.",
  "fix": "Update to version 7.5 or later.",
  "src": [
   [
    "Leader, LV5600 release notes 8.3",
    "https://www.leader.co.jp/uploads/2026/01/rn_lv5600_5350_5300a_7600_7300_e_v83.pdf"
   ]
  ]
 },
 {
  "id": "pre",
  "n": "Path delay alarm not in the presets",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 7.5",
  "what": "The ST 2022-7 warning settings could not be recalled with a preset.",
  "fix": "Update to version 7.5 or later.",
  "src": [
   [
    "Leader, LV5600 release notes 8.3",
    "https://www.leader.co.jp/uploads/2026/01/rn_lv5600_5350_5300a_7600_7300_e_v83.pdf"
   ]
  ]
 },
 {
  "id": "snmp",
  "n": "Payload ID missing in SNMP",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 7.3",
  "what": "This was for SMPTE ST 2110-40.",
  "fix": "Update to version 7.3 or later.",
  "src": [
   [
    "Leader, LV5600 release notes 8.3",
    "https://www.leader.co.jp/uploads/2026/01/rn_lv5600_5350_5300a_7600_7300_e_v83.pdf"
   ]
  ]
 }
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "sfp",
  "n": "Second SFP freezes when the first is unstable",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.21",
  "what": "This happened with two ST 2110 paths.",
  "fix": "Update to version 1.21 or later.",
  "src": [
   [
    "Panasonic, firmware page, version 1.21, May 2026",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ubx100/0121_ubx100.htm"
   ]
  ]
 },
 {
  "id": "mask",
  "n": "No network with some subnet masks",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.21",
  "what": "LAN communication did not work with a certain subnet mask.",
  "fix": "Update to version 1.21 or later.",
  "src": [
   [
    "Panasonic, firmware page, version 1.21, May 2026",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ubx100/0121_ubx100.htm"
   ]
  ]
 },
 {
  "id": "standby",
  "n": "Standby works only from a computer",
  "who": "maker",
  "now": "design",
  "ver": "Version 1.21",
  "what": "Standby commands from AK-HRP and AW-RP controllers are not supported.",
  "src": [
   [
    "Panasonic, firmware page, version 1.21, May 2026",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ubx100/0121_ubx100.htm"
   ]
  ]
 },
 {
  "id": "time",
  "n": "An update can take two hours",
  "who": "maker",
  "now": "design",
  "what": "Panasonic gives 120 minutes as the longest time.",
  "fix": "Plan the update outside a production.",
  "src": [
   [
    "Panasonic, firmware page, version 1.24, June 2026",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ubx100/0124_ubx100.htm"
   ]
  ]
 }
]});

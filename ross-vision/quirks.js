/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "mem",
  "n": "Update clears the switcher",
  "who": "maker",
  "now": "design",
  "ver": "Upgrade notes 18.1W",
  "what": "The upgrade sets everything to the defaults.",
  "fix": "Back up all registers first.",
  "src": [
   [
    "Ross, Vision upgrade notes 18.1W",
    "https://documentation.rossvideo.com/files/Manuals/Production%20Switchers/Vision/Vision-Upgrade-Notes(4800DR-500).pdf"
   ]
  ]
 },
 {
  "id": "flash",
  "n": "Not enough space for the update",
  "who": "maker",
  "now": "open",
  "ver": "Upgrade notes 18.1W",
  "what": "This is with less than 2M of free flash space.",
  "fix": "Remove FlexDevice drivers for a while.",
  "src": [
   [
    "Ross, Vision upgrade notes 18.1W",
    "https://documentation.rossvideo.com/files/Manuals/Production%20Switchers/Vision/Vision-Upgrade-Notes(4800DR-500).pdf"
   ]
  ]
 },
 {
  "id": "gpi",
  "n": "GPI outputs may trigger at a reboot",
  "who": "maker",
  "now": "open",
  "ver": "Upgrade notes 18.1W",
  "what": "",
  "src": [
   [
    "Ross, Vision upgrade notes 18.1W",
    "https://documentation.rossvideo.com/files/Manuals/Production%20Switchers/Vision/Vision-Upgrade-Notes(4800DR-500).pdf"
   ]
  ]
 },
 {
  "id": "gs",
  "n": "Global-Store capture stops",
  "who": "maker",
  "now": "open",
  "ver": "Upgrade notes 18.1W",
  "what": "",
  "fix": "Restart the switcher.",
  "src": [
   [
    "Ross, Vision upgrade notes 18.1W",
    "https://documentation.rossvideo.com/files/Manuals/Production%20Switchers/Vision/Vision-Upgrade-Notes(4800DR-500).pdf"
   ]
  ]
 },
 {
  "id": "line",
  "n": "Black line in key trails",
  "who": "maker",
  "now": "open",
  "ver": "Upgrade notes 18.1W",
  "what": "This can show with trails on shaped flying keys.",
  "src": [
   [
    "Ross, Vision upgrade notes 18.1W",
    "https://documentation.rossvideo.com/files/Manuals/Production%20Switchers/Vision/Vision-Upgrade-Notes(4800DR-500).pdf"
   ]
  ]
 },
 {
  "id": "back",
  "n": "No way back below 14.0a",
  "who": "maker",
  "now": "design",
  "ver": "Frame CPU boards 4800AR-002 and 003",
  "what": "",
  "src": [
   [
    "Ross, Vision upgrade notes 18.1W",
    "https://documentation.rossvideo.com/files/Manuals/Production%20Switchers/Vision/Vision-Upgrade-Notes(4800DR-500).pdf"
   ]
  ]
 },
 {
  "id": "psu",
  "n": "Do not mix 500 W and 700 W power supplies",
  "who": "maker",
  "now": "design",
  "ver": "Upgrade notes 18.1W",
  "what": "Ross says that they must not share a frame.",
  "src": [
   [
    "Ross, Vision upgrade notes 18.1W",
    "https://documentation.rossvideo.com/files/Manuals/Production%20Switchers/Vision/Vision-Upgrade-Notes(4800DR-500).pdf"
   ]
  ]
 }
]});

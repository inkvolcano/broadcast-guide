/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "lut",
  "n": "Recording cannot be stopped",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 2.03 (5 Mar 2015)",
  "what": "This happened when you started recording while a LUT or CDL was being sent.",
  "fix": "Update to firmware 2.03 (5 Mar 2015) or later.",
  "src": [
   [
    "Panasonic, VariCam firmware 2.03, 5 Mar 2015",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/varicam/20309varicam.htm"
   ]
  ]
 },
 {
  "id": "card",
  "n": "Recording can fail on a C Series card",
  "who": "maker",
  "now": "open",
  "ver": "expressP2 card of the C Series",
  "what": "The card has to be formatted in a VariCam 35, HS or LT.",
  "fix": "Format the card in the camera.",
  "src": [
   [
    "Panasonic, VariCam note on C Series cards, 7 May 2020",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/v35lt/3464vlt.htm"
   ]
  ]
 },
 {
  "id": "vfr",
  "n": "No sound after a change to 4K444",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 2.03 (5 Mar 2015)",
  "what": "Variable frame rate stayed on, which blocked the sound recording.",
  "fix": "Update to firmware 2.03 (5 Mar 2015) or later.",
  "src": [
   [
    "Panasonic, VariCam firmware 2.03, 5 Mar 2015",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/varicam/20309varicam.htm"
   ]
  ]
 },
 {
  "id": "lt",
  "n": "Compression faults in fine patterns",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 2.03 (30 Mar 2015)",
  "what": "This was in 4K-LT recordings.",
  "fix": "Update to firmware 2.03 (30 Mar 2015) or later.",
  "src": [
   [
    "Panasonic, VariCam firmware 2.03, 30 Mar 2015",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/varicam/20311varicam.htm"
   ]
  ]
 },
 {
  "id": "mon",
  "n": "MON OUT has another timecode",
  "who": "maker",
  "now": "design",
  "ver": "Firmware 4.50",
  "what": "Panasonic warns that the timecode differs from the main recording.",
  "fix": "Do not use the MON OUT timecode.",
  "src": [
   [
    "Panasonic, VariCam firmware 4.50, 3 Aug 2015",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/varicam/45004varicam.htm"
   ]
  ]
 },
 {
  "id": "raw",
  "n": "No sound in Codex V-RAW",
  "who": "maker",
  "now": "design",
  "ver": "Firmware 4.50",
  "what": "",
  "src": [
   [
    "Panasonic, VariCam firmware 4.50, 3 Aug 2015",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/varicam/45004varicam.htm"
   ]
  ]
 }
]});

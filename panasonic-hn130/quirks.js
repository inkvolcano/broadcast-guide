/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "drop",
  "n": "Dropped frames in NDI|HX",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 2.31 (21 Jun 2018)",
  "what": "The NDI|HX driver from NewTek needs an update too.",
  "fix": "Update to firmware 2.31 (21 Jun 2018) or later.",
  "src": [
   [
    "Panasonic, AW-HN130 firmware 2.31, 21 Jun 2018",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/hn130/0231hn130.htm"
   ]
  ]
 },
 {
  "id": "cplx",
  "n": "Stream stops with very detailed pictures",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 2.36 (13 Mar 2019)",
  "what": "This was in NDI|HX mode. Panasonic says that such pictures are rare.",
  "fix": "Update to firmware 2.36 (13 Mar 2019) or later.",
  "src": [
   [
    "Panasonic, AW-HN130 firmware 2.36, 13 Mar 2019",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/hn130/0236hn130.htm"
   ]
  ]
 },
 {
  "id": "jpeg",
  "n": "JPEG viewing beside NDI|HX drops frames",
  "who": "maker",
  "now": "design",
  "ver": "Firmware 2.31",
  "what": "",
  "fix": "Do not connect apps or devices that use JPEG transmission.",
  "src": [
   [
    "Panasonic, AW-HN130 firmware 2.31, 21 Jun 2018",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/hn130/0231hn130.htm"
   ]
  ]
 }
]});

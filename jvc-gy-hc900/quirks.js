/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "srt-zixi",
  "n": "SRT and Zixi cannot be used together",
  "who": "maker",
  "now": "design",
  "ver": "0410 (April 2021)",
  "what": "The camera uses one of the two protocols, and Zixi is the default. SRT needs a separate protocol update first.",
  "fix": "Install the SRT protocol update.",
  "src": [
   [
    "JVC, GY-HC900 firmware 0410 information",
    "https://www.jvc.com/ca/pro/professional-video/documents/manuals/hc900-v0410-information"
   ]
  ]
 },
 {
  "id": "pcr-fast",
  "n": "PCR fast mode loads the network more",
  "who": "maker",
  "now": "design",
  "ver": "0410 (April 2021)",
  "what": "In this mode the camera sends large amounts of data in a shorter time.",
  "fix": "JVC recommends a stable network without packet loss.",
  "src": [
   [
    "JVC, GY-HC900 firmware 0410 information",
    "https://www.jvc.com/ca/pro/professional-video/documents/manuals/hc900-v0410-information"
   ]
  ]
 }
]});

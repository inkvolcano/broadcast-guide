/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "big-card",
  "n": "Clips on 1 TB or 2 TB cards could be damaged",
  "who": "maker",
  "now": "fixed",
  "ver": "P2 recording, before 6.15 (October 2025)",
  "what": "Recorded clips could become abnormal. Panasonic fixed this, but says that SD cards above 256 GB are still outside the specification.",
  "fix": "Update to 6.15, or use smaller cards.",
  "src": [
   [
    "Panasonic, AJ-CX4000 firmware 6.15 page",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/cx4000/0615cx4000.htm"
   ]
  ]
 },
 {
  "id": "ds-gain",
  "n": "Lines and swapped frames in interlaced video",
  "who": "maker",
  "now": "fixed",
  "ver": "5.01 (May 2021), with DS.GAIN on",
  "what": "The outputs showed horizontal noise and recorded frames changed places. You could not see it in the viewfinder or on the LCD.",
  "fix": "Update to 5.02 or later.",
  "src": [
   [
    "Panasonic, AJ-CX4000 firmware 5.02 page",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/cx4000/0502cx4000.htm"
   ]
  ]
 },
 {
  "id": "wb-jump",
  "n": "White balance could change a lot",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 6.13 (August 2024)",
  "what": "The white balance gain could jump when you switched the color temperature in the menu.",
  "fix": "Update to 6.13 or later.",
  "src": [
   [
    "Panasonic, AJ-CX4000 firmware 6.13 page",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/cx4000/0613cx4000.htm"
   ]
  ]
 },
 {
  "id": "lan-double",
  "n": "Connection trouble after the network cable was out",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 6.12 (March 2023)",
  "what": "Taking the network cable out and putting it back with the power on could make a double connection to a server.",
  "fix": "Update to 6.12 or later.",
  "src": [
   [
    "Panasonic, AJ-CX4000 firmware 6.12 page",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/cx4000/0612cx4000.htm"
   ]
  ]
 },
 {
  "id": "nlteck",
  "n": "Clips did not load in NLTeck software",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 4.01 (April 2021)",
  "what": "The sound file of AVC-Intra clips had no timecode, so this ingest program could not import them.",
  "fix": "Update to 4.01 or later.",
  "src": [
   [
    "Panasonic, AJ-CX4000 firmware 4.01 page",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/cx4000/0401cx4000.htm"
   ]
  ]
 }
]});

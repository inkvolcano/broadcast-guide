/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "ntfs",
  "n": "NTFS sticks do not work for an update",
  "who": "maker",
  "now": "design",
  "what": "The controller does not read USB memory in NTFS format.",
  "fix": "Format the stick in another way first.",
  "src": [
   [
    "Panasonic, AW-RP200 update guide",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/rp200/rp200_update_e.pdf"
   ]
  ]
 },
 {
  "id": "power",
  "n": "Losing power during an update can erase data",
  "who": "maker",
  "now": "design",
  "what": "The update takes about 10 minutes. Panasonic warns that the controller may not start again.",
  "fix": "Keep the power on and the stick in. If it does not start, contact Panasonic.",
  "src": [
   [
    "Panasonic, AW-RP200 update guide",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/rp200/rp200_update_e.pdf"
   ]
  ]
 },
 {
  "id": "match",
  "n": "Some devices need newer firmware",
  "who": "maker",
  "now": "design",
  "ver": "Version 1.26",
  "what": "The AW-UB10 and AW-UB50 need version 2.0 or later. The AK-UBX100 needs 1.21 or later.",
  "fix": "Update those devices too.",
  "src": [
   [
    "Panasonic, firmware page, version 1.26, July 2026",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/rp200/1260_rp200.htm"
   ]
  ]
 },
 {
  "id": "group",
  "n": "Slow change of camera group",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.26",
  "what": "Panasonic shortened the time that a change of group takes.",
  "fix": "Update to version 1.26.",
  "src": [
   [
    "Panasonic, firmware page, version 1.26, July 2026",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/rp200/1260_rp200.htm"
   ]
  ]
 }
]});

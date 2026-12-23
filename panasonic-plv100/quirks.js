/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "no-downgrade",
  "n": "No way back after the ST 2110 update",
  "who": "maker",
  "now": "design",
  "ver": "0A.53 / 0B.3F (February 2025)",
  "what": "After this update you cannot go back to older firmware. The update takes two steps.",
  "src": [
   [
    "Panasonic, AK-PLV100 firmware 0A.53",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/plv100/0a53plv100.htm"
   ]
  ]
 },
 {
  "id": "port80",
  "n": "Setup software showed the wrong port",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 0A.53 (February 2025)",
  "what": "Network search tools such as ROP Setup could not find the right port and showed port 80.",
  "fix": "Update to 0A.53.",
  "src": [
   [
    "Panasonic, AK-PLV100 firmware 0A.53",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/plv100/0a53plv100.htm"
   ]
  ]
 },
 {
  "id": "sdi1-2398",
  "n": "Unstable SDI 1 picture at 2160/23.98p",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 08.84 (June 2024), with the AK-UCU600",
  "what": "The picture on SDI1 OUT could be unstable with the format on 2160/23.98p.",
  "fix": "Update to 08.84 or later.",
  "src": [
   [
    "Panasonic, AK-PLV100 firmware 08.84",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/plv100/0884plv100.htm"
   ]
  ]
 },
 {
  "id": "hd-trunk",
  "n": "Black line on the HD TRUNK output",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 08.72 (March 2024), with the AK-UCU600",
  "what": "A black line could appear in the HD TRUNK picture.",
  "fix": "Update to 08.72 or later.",
  "src": [
   [
    "Panasonic, AK-PLV100 firmware 08.72",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/plv100/0872plv100.htm"
   ]
  ]
 }
]});

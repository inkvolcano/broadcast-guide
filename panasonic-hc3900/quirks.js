/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "steps",
  "n": "Update to 0A.B9 takes two steps",
  "who": "maker",
  "now": "design",
  "ver": "Firmware 0A.B9, October 2023",
  "what": "Panasonic asks for a first step before the firmware update itself.",
  "fix": "Follow the update guide for this version.",
  "src": [
   [
    "Panasonic, firmware page, version 0A.B9, October 2023",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/hc3900/0ab9hc3900.htm"
   ],
   [
    "Panasonic, update guide 0A.B9",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/hc3900/hc3900verup_0AB9_e.pdf"
   ]
  ]
 },
 {
  "id": "opt",
  "n": "Do not connect a CCU with this setting",
  "who": "maker",
  "now": "design",
  "ver": "Firmware 0A.B9",
  "what": "With OPT CONNECTION on ENABLE, Panasonic says not to connect the optical cable of the camera to a CCU.",
  "src": [
   [
    "Panasonic, firmware page, version 0A.B9, October 2023",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/hc3900/0ab9hc3900.htm"
   ]
  ]
 },
 {
  "id": "ip",
  "n": "IP address updated at the wrong moment",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 08.D1",
  "what": "Panasonic names this as one of the rare faults that it solved.",
  "fix": "Update to firmware 08.D1 or later.",
  "src": [
   [
    "Panasonic, firmware page, version 08.D1, March 2023",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/hc3900/08d1hc3900.htm"
   ]
  ]
 },
 {
  "id": "audio",
  "n": "Sound drops out on the intercom",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 08.66",
  "what": "Sound from the intercom or camera monitor could be interrupted.",
  "fix": "Update to firmware 08.66 or later.",
  "src": [
   [
    "Panasonic, firmware page, version 08.66, October 2021",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/hc3900/0866hc3900.htm"
   ]
  ]
 },
 {
  "id": "rop",
  "n": "ROP shows old status after a cable change",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 08.66",
  "what": "This could happen after the LAN cable of the ROP was unplugged and plugged in again. Control still worked.",
  "fix": "Update to firmware 08.66 or later.",
  "src": [
   [
    "Panasonic, firmware page, version 08.66, October 2021",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/hc3900/0866hc3900.htm"
   ]
  ]
 },
 {
  "id": "iris",
  "n": "Iris value reaches the ROP slowly",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 08.C1",
  "what": "Panasonic made the value on the ROP follow the iris faster.",
  "fix": "Update to firmware 08.C1 or later.",
  "src": [
   [
    "Panasonic, firmware page, version 08.C1, March 2022",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/hc3900/08c1hc3900.htm"
   ]
  ]
 }
]});

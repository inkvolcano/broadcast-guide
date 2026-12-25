/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "hx2",
  "n": "NDI HX2 stream stops after a long time",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.35 (22 Dec 2025)",
  "what": "This was over UDP multicast.",
  "fix": "Update to firmware 1.35 (22 Dec 2025) or later.",
  "src": [
   [
    "Panasonic, AW-UR100 firmware 1.35, 22 Dec 2025",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ur100/0135_ur100.htm"
   ]
  ]
 },
 {
  "id": "hb",
  "n": "High Bandwidth NDI stream stops",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.22 (11 Apr 2024)",
  "what": "Panasonic says that this has improved.",
  "fix": "Update to firmware 1.22 (11 Apr 2024) or later.",
  "src": [
   [
    "Panasonic, AW-UR100 firmware 1.22, 11 Apr 2024",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ur100/0122_ur100.htm"
   ]
  ]
 },
 {
  "id": "atw",
  "n": "ATW white balance goes wrong",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.28 (6 Mar 2025)",
  "what": "This happened in some places.",
  "fix": "Update to firmware 1.28 (6 Mar 2025) or later.",
  "src": [
   [
    "Panasonic, AW-UR100 firmware 1.28, 6 Mar 2025",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ur100/0128_ur100.htm"
   ]
  ]
 },
 {
  "id": "dhcp",
  "n": "Shows the default IP address with DHCP",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.28 (6 Mar 2025)",
  "what": "",
  "fix": "Update to firmware 1.28 (6 Mar 2025) or later.",
  "src": [
   [
    "Panasonic, AW-UR100 firmware 1.28, 6 Mar 2025",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ur100/0128_ur100.htm"
   ]
  ]
 },
 {
  "id": "drs",
  "n": "DRS does not work after standby",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.25 (1 Aug 2024)",
  "what": "The menu still showed Low, Mid or High.",
  "fix": "Update to firmware 1.25 (1 Aug 2024) or later.",
  "src": [
   [
    "Panasonic, AW-UR100 firmware 1.25, 1 Aug 2024",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ur100/0125_ur100.htm"
   ]
  ]
 },
 {
  "id": "iris",
  "n": "Iris stays closed at a preset",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.22 (11 Apr 2024)",
  "what": "This was with Preset Scope Mode C and Standby as power-on position.",
  "fix": "Update to firmware 1.22 (11 Apr 2024) or later.",
  "src": [
   [
    "Panasonic, AW-UR100 firmware 1.22, 11 Apr 2024",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ur100/0122_ur100.htm"
   ]
  ]
 },
 {
  "id": "foc",
  "n": "Zoom loses focus after a long rest",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.05 (24 Oct 2023)",
  "what": "",
  "fix": "Update to firmware 1.05 (24 Oct 2023) or later.",
  "src": [
   [
    "Panasonic, AW-UR100 firmware 1.05, 24 Oct 2023",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ur100/0105_ur100.htm"
   ]
  ]
 },
 {
  "id": "tsl",
  "n": "Tally index 20 and 21 cannot be set",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.35 (22 Dec 2025)",
  "what": "This was with TSL 5.0.",
  "fix": "Update to firmware 1.35 (22 Dec 2025) or later.",
  "src": [
   [
    "Panasonic, AW-UR100 firmware 1.35, 22 Dec 2025",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ur100/0135_ur100.htm"
   ]
  ]
 },
 {
  "id": "pts",
  "n": "Slower pan and tilt at long zoom",
  "who": "maker",
  "now": "design",
  "ver": "From firmware 1.40 (12 Mar 2026)",
  "what": "The speeds of the PTS command changed.",
  "fix": "Check systems that replay stored moves.",
  "src": [
   [
    "Panasonic, AW-UR100 firmware 1.40, 12 Mar 2026",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ur100/0140_ur100.htm"
   ]
  ]
 }
]});

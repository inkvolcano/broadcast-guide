/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "tsl",
  "n": "Tally index 20 and 21 cannot be set",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.33",
  "what": "With the TSL 5.0 tally protocol, the index number could not be set to 20 or 21.",
  "fix": "Update to version 1.33 or later.",
  "src": [
   [
    "Panasonic, AW-HE145 firmware 1.33, February 2026",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/he145/0133_he145.htm"
   ]
  ]
 },
 {
  "id": "ndistop",
  "n": "NDI|HX2 stream stops after a long time",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.29",
  "what": "This could happen when streaming over UDP or multicast for a long time. The stream could stop or become unstable.",
  "fix": "Update to version 1.29 or later.",
  "src": [
   [
    "Panasonic, AW-HE145 firmware 1.29, June 2025",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/he145/0129_he145.htm"
   ]
  ]
 },
 {
  "id": "dhcp",
  "n": "Address still shows 192.168.0.10 with DHCP",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.28",
  "what": "After an address was assigned by DHCP, the display could stay at the default address.",
  "fix": "Update to version 1.28 or later.",
  "c": "lan",
  "src": [
   [
    "Panasonic, AW-HE145 firmware 1.28, March 2025",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/he145/0128_he145.htm"
   ]
  ]
 },
 {
  "id": "modec",
  "n": "Iris stays closed when a preset starts",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.27",
  "what": "This could happen with Preset Scope on Mode C and Power ON Position on Standby.",
  "fix": "Update to version 1.27 or later.",
  "src": [
   [
    "Panasonic, AW-HE145 firmware 1.27, December 2024",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/he145/0127_he145.htm"
   ]
  ]
 },
 {
  "id": "drs",
  "n": "DRS does not work after standby",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.27",
  "what": "After standby or a power cut, DRS did not work, even when the menu said Low, Mid or High.",
  "fix": "Update to version 1.27 or later.",
  "src": [
   [
    "Panasonic, AW-HE145 firmware 1.27, December 2024",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/he145/0127_he145.htm"
   ]
  ]
 },
 {
  "id": "digest",
  "n": "Wait time with a remote panel",
  "who": "maker",
  "now": "design",
  "ver": "Version 1.25 and later",
  "what": "With digest authentication, the camera uses a wait time before a new entry. The start setting, Mode1, puts security first.",
  "fix": "With an AW-RP150 or AW-RP60 panel, Panasonic says to set Wait time mode to Mode2.",
  "src": [
   [
    "Panasonic, AW-HE145 firmware 1.25, November 2023",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/he145/0125_he145.htm"
   ]
  ]
 },
 {
  "id": "wide",
  "n": "Web zoom bar does not reach full wide",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.25",
  "what": "With the slide bar on the web screen, the zoom could stop before the wide end.",
  "fix": "Update to version 1.25 or later.",
  "src": [
   [
    "Panasonic, AW-HE145 firmware 1.25, November 2023",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/he145/0125_he145.htm"
   ]
  ]
 },
 {
  "id": "irisstart",
  "n": "Iris in the wrong place after the start",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.22",
  "what": "The iris position could be wrong when the camera started.",
  "fix": "Update to version 1.22 or later.",
  "src": [
   [
    "Panasonic, AW-HE145 firmware 1.22, January 2023",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/he145/0122_he145.htm"
   ]
  ]
 },
 {
  "id": "freeze",
  "n": "Picture stays frozen after a preset",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.22",
  "what": "With Freeze During Preset on, the picture could stay frozen after the preset was complete.",
  "fix": "Update to version 1.22 or later.",
  "src": [
   [
    "Panasonic, AW-HE145 firmware 1.22, January 2023",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/he145/0122_he145.htm"
   ]
  ]
 },
 {
  "id": "srt",
  "n": "Trouble with long SRT streams",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.15",
  "what": "Panasonic improved a problem where recording could stop when SRT was streamed for a long time.",
  "fix": "Update to version 1.15 or later.",
  "src": [
   [
    "Panasonic, AW-HE145 firmware 1.15, August 2022",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/he145/0115_he145.htm"
   ]
  ]
 }
]});

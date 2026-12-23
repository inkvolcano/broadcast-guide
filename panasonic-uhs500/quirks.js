/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "no-response",
  "n": "Screen may not respond, in rare cases",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 1.20",
  "what": "In rare cases the operation screen does not react.",
  "fix": "Install 1.20 or later, and check that both the system version and the system core version changed.",
  "src": [
   [
    "Panasonic, notes for the AV-UHS500, April 2021",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/faq/EN/faq_uhs500.htm"
   ]
  ]
 },
 {
  "id": "lawo-3min",
  "n": "Lawo panel stops after 3 minutes",
  "who": "maker",
  "now": "open",
  "ver": "April 2021, Lawo LBP panels",
  "what": "An external panel can stop controlling the switcher after 3 minutes.",
  "fix": "Start the panel again.",
  "src": [
   [
    "Panasonic, notes for the AV-UHS500, April 2021",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/faq/EN/faq_uhs500.htm"
   ]
  ]
 },
 {
  "id": "two-panels",
  "n": "Two or more external panels can act wrongly",
  "who": "maker",
  "now": "open",
  "ver": "April 2021, bus and source IDs 810 to 833",
  "what": "Panels with different settings can disturb each other.",
  "fix": "Make the setup for all panels in one \".snap\" file with the same parameters.",
  "src": [
   [
    "Panasonic, notes for the AV-UHS500, April 2021",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/faq/EN/faq_uhs500.htm"
   ]
  ]
 },
 {
  "id": "dsk-aux",
  "n": "CLN could not be chosen with DSK on AUX",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 1.71 (December 2025)",
  "what": "With DSK set for the AUX bus, you could not choose CLN as background.",
  "fix": "Update to 1.71.",
  "src": [
   [
    "Panasonic, AV-UHS500 firmware 1.71 page",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/uhs500/0171uhs500.htm"
   ]
  ]
 },
 {
  "id": "hdmi21",
  "n": "Slow connection with HDMI 2.1 devices",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 1.71 (December 2025)",
  "what": "It could take long before the connection worked.",
  "fix": "Update to 1.71.",
  "src": [
   [
    "Panasonic, AV-UHS500 firmware 1.71 page",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/uhs500/0171uhs500.htm"
   ]
  ]
 },
 {
  "id": "update-fail",
  "n": "Firmware update sometimes did not finish",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 1.71; other files on the card before 1.22",
  "what": "Under certain conditions the update was not completed. Before 1.22, unrelated files in the same folder could stop it.",
  "fix": "Use a card with only the update files.",
  "src": [
   [
    "Panasonic, AV-UHS500 firmware 1.71 page",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/uhs500/0171uhs500.htm"
   ],
   [
    "Panasonic, AV-UHS500 firmware 1.22 page",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/uhs500/0122uhs500.htm"
   ]
  ]
 },
 {
  "id": "link-led",
  "n": "LINK light stayed off with an AW-RP controller",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 1.22 (July 2021)",
  "what": "The light on the main unit could stay off although the controller was connected.",
  "fix": "Update to 1.22 or later.",
  "src": [
   [
    "Panasonic, AV-UHS500 firmware 1.22 page",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/uhs500/0122uhs500.htm"
   ]
  ]
 }
]});

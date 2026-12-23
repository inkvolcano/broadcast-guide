/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "buffer",
  "n": "Recording stops with a buffer message",
  "who": "several",
  "now": "open",
  "ver": "Firmware 1.0.0 and 1.0.2.1, 2023 and 2024",
  "what": "One owner had random stops with several fast V90 cards. Canon told this owner that it knew of no such fault and offered an inspection. Another owner saw a buffer error for card B, a fan error and freezes.",
  "fix": "The second owner had no more trouble in a short test after a firmware update.",
  "src": [
   [
    "Canon community, November 2023",
    "https://community.usa.canon.com/t5/Professional-Video/Xf605-Recording-stopping-Buffering-problem/m-p/444881"
   ],
   [
    "Canon community, September 2024",
    "https://community.usa.canon.com/t5/Professional-Video/XF605-freezes/m-p/501480"
   ]
  ]
 },
 {
  "id": "cont-rec",
  "n": "Camera could stop working normally in Continuous Recording",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 1.0.1.1, rare",
  "what": "In rare cases the camera could not be used normally with REC in Continuous Recording mode.",
  "fix": "Update the firmware.",
  "src": [
   [
    "Canon, XF605 firmware 1.0.9.1 page",
    "https://asia.canon/en/support/0401158502"
   ]
  ]
 },
 {
  "id": "update-reset",
  "n": "An update resets the menus",
  "who": "maker",
  "now": "design",
  "ver": "Update to 1.0.9.1",
  "what": "Menu and Custom Picture settings go back to default, and you cannot return to older firmware.",
  "fix": "Save the settings to another SD card first.",
  "src": [
   [
    "Canon, XF605 firmware 1.0.9.1 page",
    "https://asia.canon/en/support/0401158502"
   ]
  ]
 },
 {
  "id": "rec-command",
  "n": "Rec Command is off by default",
  "who": "maker",
  "now": "design",
  "ver": "From 1.0.2.1",
  "what": "Canon changed the default of this setting from On to Off.",
  "fix": "Turn it on if you need it.",
  "src": [
   [
    "Canon, XF605 firmware 1.0.9.1 page",
    "https://asia.canon/en/support/0401158502"
   ]
  ]
 },
 {
  "id": "network",
  "n": "Only FTP and FTPS over IPv4 worked, and 5 GHz Wi-Fi was hard to find",
  "who": "single",
  "now": "open",
  "ver": "December 2024, firmware not given",
  "what": "One owner could not use SFTP or IPv6, and the camera often did not see a 5 GHz network. The owner was told that this is normal.",
  "fix": "The owner uses 2.4 GHz Wi-Fi.",
  "src": [
   [
    "Canon community, December 2024",
    "https://community.usa.canon.com/t5/Camcorders/XF605-Firmware-fixes-needed/m-p/516985"
   ]
  ]
 }
]});

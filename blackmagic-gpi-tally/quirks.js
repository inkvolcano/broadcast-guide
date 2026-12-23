/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "update-fails",
  "n": "Firmware update fails with newer ATEM software",
  "who": "several",
  "now": "part",
  "ver": "ATEM software 9.x, 2023 to 2025",
  "what": "Two users could not update the unit. One of them succeeded over USB with older ATEM software and then moved to 9.7.",
  "fix": "That user names ATEM software 7.0.3, 8.0 and 8.6.5 for the update over USB. Another user suggests not using a USB 3 port.",
  "src": [
   [
    "Blackmagic forum, topic of April 2023 to June 2025",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=1147449"
   ]
  ]
 },
 {
  "id": "usb-settings",
  "n": "Settings still need the USB cable",
  "who": "single",
  "now": "open",
  "ver": "ATEM software 9.7, May 2025",
  "what": "One user can open the settings over Ethernet, but is asked to connect USB to change anything.",
  "fix": "Connect the USB cable to change settings.",
  "src": [
   [
    "Blackmagic forum, topic of April 2023 to June 2025",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=1147449"
   ]
  ]
 },
 {
  "id": "stops",
  "n": "Tally lights stopped after a few minutes",
  "who": "single",
  "now": "open",
  "ver": "Software 3.3, August 2012",
  "what": "One user saw the tally lights stop after a few minutes. Blackmagic answered that it could not reproduce this.",
  "src": [
   [
    "Blackmagic forum, August 2012",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=1489"
   ]
  ]
 }
]});

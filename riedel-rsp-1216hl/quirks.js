/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "power",
  "n": "Keys do nothing after a restart",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.8",
  "what": "After power was off, the panel showed its keys but they did not work.",
  "fix": "Update to firmware 1.8 or later.",
  "src": [
   [
    "Riedel, 1200 series 1.8.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_1200_SmartPanels_Release_Notes_181_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "stuck",
  "n": "Copy and reply commands got stuck",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.8",
  "what": "This happened together with other setup commands from Director.",
  "fix": "Update to firmware 1.8 or later.",
  "src": [
   [
    "Riedel, 1200 series 1.8.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_1200_SmartPanels_Release_Notes_181_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "reply",
  "n": "Old caller stays on the reply key",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.8",
  "what": "The last caller stayed on the key after a change of the setup.",
  "fix": "Update to firmware 1.8 or later.",
  "src": [
   [
    "Riedel, 1200 series 1.8.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_1200_SmartPanels_Release_Notes_181_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "multi",
  "n": "Updating many panels at once can fail",
  "who": "maker",
  "now": "fixed",
  "ver": "Firmware 1.5 and earlier",
  "what": "The firmware manager in the web page could miss panels or fail on some of them.",
  "fix": "Update one by one, or keep no more than ten panels on the network. A failed panel needs a restart. Solved in 1.6.1.",
  "src": [
   [
    "Riedel, 1200 series 1.8.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_1200_SmartPanels_Release_Notes_181_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "dhcp",
  "n": "Panels can end up with the same IP address",
  "who": "maker",
  "now": "design",
  "ver": "Going back to firmware without DHCP",
  "what": "A panel that used DHCP returns to its standard fixed address. Several panels on one network can then have the same one.",
  "fix": "Set a fixed address in each panel first.",
  "src": [
   [
    "Riedel, 1200 series 1.8.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_1200_SmartPanels_Release_Notes_181_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "delay",
  "n": "Late response to a key",
  "who": "maker",
  "now": "fixed",
  "ver": "Artist-1024 cards before 8.5.U3",
  "what": "In very large and busy systems, keys on 1200 series panels reacted late.",
  "fix": "Update the Artist system to 8.5.4.",
  "src": [
   [
    "Riedel, Artist 8.5.4 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Artist_Release_Notes_854_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "twoch",
  "n": "Change of channel mode needs a restart",
  "who": "maker",
  "now": "design",
  "ver": "Panels with a 7-pin headset connector",
  "what": "A change between one-channel and two-channel mode works only after a restart. In two-channel mode, channel 1 is on the left ear and channel 2 on the right.",
  "fix": "Restart the panel.",
  "src": [
   [
    "Riedel, 1200 series 1.8.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_1200_SmartPanels_Release_Notes_181_JP_HIC.pdf"
   ]
  ]
 }
]});

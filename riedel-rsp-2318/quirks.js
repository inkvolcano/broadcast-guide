/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "stuck",
  "n": "Copy and reply commands got stuck",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 2.3",
  "what": "This happened together with other setup commands from Director.",
  "fix": "Update to firmware 2.3 or later.",
  "src": [
   [
    "Riedel, 2300 series 2.3.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_2300_SmartPanels_Release_Notes_231_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "reply",
  "n": "Old caller stays on the reply key",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 2.3",
  "what": "The last caller stayed on the key after a change of the setup.",
  "fix": "Update to firmware 2.3 or later.",
  "src": [
   [
    "Riedel, 2300 series 2.3.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_2300_SmartPanels_Release_Notes_231_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "multi",
  "n": "Updating many panels at once can fail",
  "who": "maker",
  "now": "fixed",
  "ver": "Firmware 2.0",
  "what": "The firmware manager in the web page could miss panels or fail on some of them.",
  "fix": "Update one by one, or keep no more than ten panels on the network. A failed panel needs a restart. Solved in 2.1.",
  "src": [
   [
    "Riedel, 2300 series 2.3.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_2300_SmartPanels_Release_Notes_231_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "step",
  "n": "Old panels need a step in between",
  "who": "maker",
  "now": "design",
  "ver": "Firmware before 1.6",
  "what": "An update to 2.0 or later works only from 1.6 or later.",
  "fix": "Update to 1.7 first.",
  "src": [
   [
    "Riedel, 2300 series 2.3.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_2300_SmartPanels_Release_Notes_231_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "range",
  "n": "Do not use addresses 192.168.70.x",
  "who": "maker",
  "now": "design",
  "what": "The panel uses this range itself for a connected ESP-2324.",
  "fix": "Pick another address range.",
  "src": [
   [
    "Riedel, 2300 series 2.3.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_2300_SmartPanels_Release_Notes_231_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "subnet",
  "n": "MediorNet in another subnet not reached",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 2.3.1",
  "what": "The MediorNet Control app could not connect to it.",
  "fix": "Update to firmware 2.3.1 or later.",
  "src": [
   [
    "Riedel, 2300 series 2.3.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_2300_SmartPanels_Release_Notes_231_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "lic",
  "n": "MediorNet license always shows 1.0",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in firmware 2.3.1",
  "what": "This is only the text on the screen. The app works normally.",
  "src": [
   [
    "Riedel, 2300 series 2.3.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_2300_SmartPanels_Release_Notes_231_JP_HIC.pdf"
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
    "Riedel, 2300 series 2.3.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_2300_SmartPanels_Release_Notes_231_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "id2",
  "n": "Expansion panel with ID2 did not connect",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 2.3",
  "what": "After a firmware update an ESP-2324 with ID2 was not connected correctly.",
  "fix": "Update to firmware 2.3 or later.",
  "src": [
   [
    "Riedel, 2300 series 2.3.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_2300_SmartPanels_Release_Notes_231_JP_HIC.pdf"
   ]
  ]
 }
]});

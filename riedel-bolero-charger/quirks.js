/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "names",
  "n": "Beltpack gets an old name",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 3.3.1",
  "what": "This happened in a charger that was no longer connected to its network space.",
  "fix": "Update to firmware 3.3.1 or later.",
  "src": [
   [
    "Riedel, Bolero 3.3.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Bolero_Release_Notes_3_3_1_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "failed",
  "n": "Failed update could not be repaired",
  "who": "maker",
  "now": "fixed",
  "ver": "Firmware 3.2.0",
  "what": "A beltpack stayed unusable when its update was cut off in the charger.",
  "fix": "Update to firmware 3.3.0 or later. The charger then tries again by itself.",
  "src": [
   [
    "Riedel, Bolero 3.3.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Bolero_Release_Notes_3_3_1_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "usb",
  "n": "USB stick must be FAT32",
  "who": "maker",
  "now": "design",
  "what": "NTFS and exFAT sticks do not work for an update. Only one update file may be on the stick.",
  "src": [
   [
    "Riedel, Bolero 3.3.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Bolero_Release_Notes_3_3_1_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "time",
  "n": "Updating five beltpacks takes about 40 minutes",
  "who": "maker",
  "now": "design",
  "what": "Riedel gives this time for five beltpacks at once.",
  "src": [
   [
    "Riedel, Bolero 3.3.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Bolero_Release_Notes_3_3_1_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "downweb",
  "n": "No web page after a downgrade",
  "who": "maker",
  "now": "design",
  "ver": "From firmware 3.3.1",
  "what": "A charger with older firmware cannot be reached from the web page.",
  "src": [
   [
    "Riedel, Bolero 3.3.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Bolero_Release_Notes_3_3_1_JP_HIC.pdf"
   ]
  ]
 }
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'24 Dec 2026',items:[
 {
  "id": "bad",
  "n": "Bad picture and sound at start",
  "who": "maker",
  "now": "fixed",
  "ver": "Before software 16.0",
  "what": "This could happen when the unit was connected through a Thunderbolt card in the computer.",
  "fix": "Update the AJA software to 16.0 or later.",
  "src": [
   [
    "AJA, desktop software release notes 16.0",
    "https://www.aja.com/pdf/2021/AJA-Software-Installer_macOS_v16.0_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "nmos",
  "n": "NMOS crashes or keeps an old source",
  "who": "maker",
  "now": "fixed",
  "ver": "Before software 16.2.2",
  "what": "This happened after route changes from a VSM system during capture, with ST 2110 firmware and 2022-7 redundancy.",
  "fix": "Update the AJA software to 16.2.2 or later.",
  "src": [
   [
    "AJA, desktop software release notes 16.2.2",
    "https://www.aja.com/pdf/2022/AJA-Software-Installer_macOS_v16.2.2_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "eol",
  "n": "New AJA software is no longer tested with it",
  "who": "maker",
  "now": "design",
  "ver": "Software after 16.2",
  "what": "Version 17 still works with this product, but AJA no longer tests it and may not fix problems.",
  "src": [
   [
    "AJA, desktop software release notes 17.6",
    "https://www.aja.com/pdf/2025/AJA-Desktop-Software-v17.6-Installer_macOS_ReleaseNotes.pdf"
   ]
  ]
 }
]});

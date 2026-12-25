/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "obs",
  "n": "No 4K capture in OBS on inputs 1 and 2",
  "who": "maker",
  "now": "fixed",
  "ver": "Before software 17.0",
  "what": "4K and UHD capture failed on these two HDMI inputs in OBS.",
  "fix": "Update to software 17.0 or later.",
  "src": [
   [
    "AJA, desktop software release notes 17.0 (Windows)",
    "https://www.aja.com/pdf/2023/AJA-Software-Installer_Windows_v17.0_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "sleep",
  "n": "Do not let the computer sleep",
  "who": "maker",
  "now": "design",
  "ver": "Software 17.0, Windows",
  "what": "AJA says that sleep or hibernation should not be used with KONA cards.",
  "fix": "Turn off all sleep and power saving modes in Windows.",
  "src": [
   [
    "AJA, desktop software release notes 17.0 (Windows)",
    "https://www.aja.com/pdf/2023/AJA-Software-Installer_Windows_v17.0_ReleaseNotes.pdf"
   ]
  ]
 }
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "rev",
  "n": "New cards need newer software",
  "who": "maker",
  "now": "fixed",
  "ver": "Before software 16.2.6",
  "what": "AJA says this about KONA 5 cards bought recently, in 2023.",
  "fix": "Update to software 16.2.6 or later.",
  "src": [
   [
    "AJA, desktop software release notes 17.0 (Windows)",
    "https://www.aja.com/pdf/2023/AJA-Software-Installer_Windows_v17.0_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "bad",
  "n": "Unstable after a format it does not support",
  "who": "maker",
  "now": "fixed",
  "ver": "Before software 17.0",
  "what": "Bad data from unsupported 3G or 12G formats could bring the card into an unstable state.",
  "fix": "Update to software 17.0 or later.",
  "src": [
   [
    "AJA, desktop software release notes 17.0 (Windows)",
    "https://www.aja.com/pdf/2023/AJA-Software-Installer_Windows_v17.0_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "flash",
  "n": "Output flashes with tri-level sync",
  "who": "maker",
  "now": "fixed",
  "ver": "Before software 17.0",
  "what": "With Playback Lock and a tri-level reference the output could flash, and the control panel showed an unknown format.",
  "fix": "Update to software 17.0 or later.",
  "src": [
   [
    "AJA, desktop software release notes 17.0 (Windows)",
    "https://www.aja.com/pdf/2023/AJA-Software-Installer_Windows_v17.0_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "sd",
  "n": "Errors in SD video",
  "who": "maker",
  "now": "fixed",
  "ver": "Before software 17.0",
  "what": "The card passed SD video with errors.",
  "fix": "Update to software 17.0 or later.",
  "src": [
   [
    "AJA, desktop software release notes 17.0 (Windows)",
    "https://www.aja.com/pdf/2023/AJA-Software-Installer_Windows_v17.0_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "gv",
  "n": "Trouble with sound at Grass Valley routers",
  "who": "maker",
  "now": "fixed",
  "ver": "Before software 17.0",
  "what": "AJA changed how sound is put in the 6G and 12G outputs to solve this.",
  "fix": "Update to software 17.0 or later.",
  "src": [
   [
    "AJA, desktop software release notes 17.0 (Windows)",
    "https://www.aja.com/pdf/2023/AJA-Software-Installer_Windows_v17.0_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "tone",
  "n": "Audio test tone comes and goes",
  "who": "maker",
  "now": "open",
  "ver": "Software 17.0 and 17.1, fast switching firmware",
  "what": "The test tone works only now and then.",
  "fix": "Use the normal firmware.",
  "src": [
   [
    "AJA, desktop software release notes 17.1 (Windows)",
    "https://www.aja.com/pdf/2024/AJA-Software-Installer_Windows_v17.1_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "route",
  "n": "Wrong routing after a restart",
  "who": "maker",
  "now": "open",
  "ver": "Software 17.1, Windows",
  "what": "This can follow a Dynamic Reconfiguration and a restart.",
  "fix": "Turn off Fast Boot in the BIOS and apply the 4K reconfiguration again.",
  "src": [
   [
    "AJA, desktop software release notes 17.1 (Windows)",
    "https://www.aja.com/pdf/2024/AJA-Software-Installer_Windows_v17.1_ReleaseNotes.pdf"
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

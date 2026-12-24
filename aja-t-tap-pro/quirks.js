/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "flame",
  "n": "Autodesk Flame does not find it",
  "who": "several",
  "now": "part",
  "ver": "Flame 2022.2, March 2022 and January 2024",
  "what": "Two users had this. AJA thinks that a fault in macOS Big Sur with kernel extensions is the cause.",
  "fix": "One user solved it by reinstalling driver 16.0.2 and running a Terminal command from AJA. The thread has the details.",
  "src": [
   [
    "Logik forum, 2022 to 2024",
    "https://forum.logik.tv/t/t-tap-pro/5230"
   ]
  ]
 },
 {
  "id": "pane",
  "n": "Control Room window is cut off",
  "who": "maker",
  "now": "fixed",
  "ver": "Before software 17.6",
  "what": "The bottom of the main window was missing when a T-TAP Pro was used.",
  "fix": "Update the AJA software to 17.6 or later.",
  "src": [
   [
    "AJA, desktop software release notes 17.6",
    "https://www.aja.com/pdf/2025/AJA-Desktop-Software-v17.6-Installer_macOS_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "m1",
  "n": "Dropped frames in Avid on an M1 Mac",
  "who": "maker",
  "now": "fixed",
  "ver": "Before software 16.2.2",
  "what": "This happened in Media Composer and Pro Tools on an Apple M1 with 16 GB of memory or less.",
  "fix": "Update the AJA software to 16.2.2 or later.",
  "src": [
   [
    "AJA, desktop software release notes 16.2.2",
    "https://www.aja.com/pdf/2022/AJA-Software-Installer_macOS_v16.2.2_ReleaseNotes.pdf"
   ]
  ]
 }
]});

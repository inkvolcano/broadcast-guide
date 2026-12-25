/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "sd",
  "n": "HDMI input does not see SD",
  "who": "maker",
  "now": "open",
  "ver": "Software 17.0, Windows",
  "what": "AJA lists 525i and 625i on the HDMI input as a known issue.",
  "src": [
   [
    "AJA, desktop software release notes 17.0 (Windows)",
    "https://www.aja.com/pdf/2023/AJA-Software-Installer_Windows_v17.0_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "rgb12",
  "n": "No 12-bit RGB",
  "who": "maker",
  "now": "open",
  "ver": "Software 17.0, Windows",
  "what": "This includes the HDR test patterns.",
  "src": [
   [
    "AJA, desktop software release notes 17.0 (Windows)",
    "https://www.aja.com/pdf/2023/AJA-Software-Installer_Windows_v17.0_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "obs",
  "n": "Missing in OBS",
  "who": "maker",
  "now": "fixed",
  "ver": "OBS 29.1.3 and 30",
  "what": "The card did not appear as a device in OBS. AJA wrote the fix for the next public OBS release.",
  "fix": "Use a newer OBS version.",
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

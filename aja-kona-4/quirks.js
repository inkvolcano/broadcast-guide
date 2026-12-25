/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "hfr",
  "n": "Dropped frames in long loops",
  "who": "maker",
  "now": "fixed",
  "ver": "Before software 17.0",
  "what": "Control Room lost frames when it looped 1080p video with a high frame rate for a long time. AJA lists the fix under an earlier version in these notes.",
  "fix": "Update to software 17.0 or later.",
  "src": [
   [
    "AJA, desktop software release notes 17.0 (Windows)",
    "https://www.aja.com/pdf/2023/AJA-Software-Installer_Windows_v17.0_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "ana",
  "n": "Analog audio output not available",
  "who": "maker",
  "now": "open",
  "ver": "Software 17.0, Windows",
  "what": "AJA lists this for the KONA 4.",
  "src": [
   [
    "AJA, desktop software release notes 17.0 (Windows)",
    "https://www.aja.com/pdf/2023/AJA-Software-Installer_Windows_v17.0_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "ue4",
  "n": "No HDMI picture from Unreal Engine 4",
  "who": "single",
  "now": "open",
  "ver": "AJA UE4 plugin, November 2018",
  "what": "The HDMI output of the KONA 4 stayed black from Unreal, while Control Room worked.",
  "fix": "The user took an SDI output instead.",
  "src": [
   [
    "Unreal Engine forum, November 2018",
    "https://forums.unrealengine.com/t/kona-4-hdmi-out-not-functioning-from-within-ue4/437071"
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

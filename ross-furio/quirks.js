/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "hard",
  "n": "Hard stop of the dolly",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in firmware 7.2e",
  "what": "This happens when you turn off the track axis while the dolly moves.",
  "fix": "Stop the dolly first.",
  "src": [
   [
    "Ross, Robotics firmware release notes 7.2e, Feb 2026",
    "https://documentation.rossvideo.com/files/Manuals/Camera%20Motion%20Systems/SmartShell/Robotics_Firmware_Release_Notes_v7.2e_(5100DR-308-7.2E).pdf"
   ]
  ]
 },
 {
  "id": "drop",
  "n": "Lift drops a few millimeters",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in firmware 7.2e",
  "what": "This happens now and then after the lift ran into a limit switch.",
  "src": [
   [
    "Ross, Robotics firmware release notes 7.2e, Feb 2026",
    "https://documentation.rossvideo.com/files/Manuals/Camera%20Motion%20Systems/SmartShell/Robotics_Firmware_Release_Notes_v7.2e_(5100DR-308-7.2E).pdf"
   ]
  ]
 },
 {
  "id": "cue",
  "n": "Move Cue goes to the first keyframe",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in firmware 7.2e",
  "what": "It does so for every keyframe.",
  "src": [
   [
    "Ross, Robotics firmware release notes 7.2e, Feb 2026",
    "https://documentation.rossvideo.com/files/Manuals/Camera%20Motion%20Systems/SmartShell/Robotics_Firmware_Release_Notes_v7.2e_(5100DR-308-7.2E).pdf"
   ]
  ]
 },
 {
  "id": "vib",
  "n": "VR600 head can vibrate",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in firmware 7.2e",
  "what": "This is when pan or tilt is driven into a limit.",
  "src": [
   [
    "Ross, Robotics firmware release notes 7.2e, Feb 2026",
    "https://documentation.rossvideo.com/files/Manuals/Camera%20Motion%20Systems/SmartShell/Robotics_Firmware_Release_Notes_v7.2e_(5100DR-308-7.2E).pdf"
   ]
  ]
 },
 {
  "id": "ip",
  "n": "Jerky motion with a wrong tracking address",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in firmware 7.2e",
  "what": "This is when a tracking destination is in a network that cannot be reached.",
  "fix": "Remove that address.",
  "src": [
   [
    "Ross, Robotics firmware release notes 7.2e, Feb 2026",
    "https://documentation.rossvideo.com/files/Manuals/Camera%20Motion%20Systems/SmartShell/Robotics_Firmware_Release_Notes_v7.2e_(5100DR-308-7.2E).pdf"
   ]
  ]
 },
 {
  "id": "lens",
  "n": "X-series head loses analog lens control",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 7.0c (Oct 2025)",
  "what": "It came back after a power cycle.",
  "fix": "Update to firmware 7.0c (Oct 2025) or later.",
  "src": [
   [
    "Ross, Robotics firmware release notes 7.2e, Feb 2026",
    "https://documentation.rossvideo.com/files/Manuals/Camera%20Motion%20Systems/SmartShell/Robotics_Firmware_Release_Notes_v7.2e_(5100DR-308-7.2E).pdf"
   ]
  ]
 },
 {
  "id": "trk",
  "n": "Track axis turns itself off",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 7.0c (Oct 2025)",
  "what": "False \"high acceleration\" events caused it on dollies with BPS.",
  "fix": "Update to firmware 7.0c (Oct 2025) or later.",
  "src": [
   [
    "Ross, Robotics firmware release notes 7.2e, Feb 2026",
    "https://documentation.rossvideo.com/files/Manuals/Camera%20Motion%20Systems/SmartShell/Robotics_Firmware_Release_Notes_v7.2e_(5100DR-308-7.2E).pdf"
   ]
  ]
 },
 {
  "id": "en",
  "n": "Track axis hard to turn on after a safety error",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 7.0b (Jun 2024)",
  "what": "It could take five tries or a reboot.",
  "fix": "Update to firmware 7.0b (Jun 2024) or later.",
  "src": [
   [
    "Ross, Robotics firmware release notes 7.2e, Feb 2026",
    "https://documentation.rossvideo.com/files/Manuals/Camera%20Motion%20Systems/SmartShell/Robotics_Firmware_Release_Notes_v7.2e_(5100DR-308-7.2E).pdf"
   ]
  ]
 }
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "yuv",
  "n": "HDMI does not lock to YUV 4:2:2",
  "who": "maker",
  "now": "fixed",
  "ver": "Before software 18",
  "what": "The unit had trouble locking to this HDMI signal.",
  "fix": "Update the AJA software to version 18.",
  "src": [
   [
    "AJA, desktop software release notes 18",
    "https://d26ddnfpy9hzf8.cloudfront.net/aja-web/public/pdf/2026/AJA-Desktop-Software-v18_Installer_macOS_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "tri",
  "n": "Flashing black output with tri-level sync",
  "who": "maker",
  "now": "fixed",
  "ver": "Before software 16.2.4",
  "what": "This came up in playback with a tri-level genlock reference.",
  "fix": "Update the AJA software to 16.2.4 or later.",
  "src": [
   [
    "AJA, desktop software release notes 16.2.6",
    "https://www.aja.com/pdf/2023/AJA-Software-Installer_macOS_v16.2.6_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "hdmi",
  "n": "HDMI output drops out now and then",
  "who": "maker",
  "now": "fixed",
  "ver": "Before software 15.2.2",
  "what": "AJA solved it with new firmware.",
  "fix": "Update the AJA software and firmware to 15.2.2 or later.",
  "src": [
   [
    "AJA, desktop software release notes 15.5",
    "https://www.aja.com/pdf/2019/AJA-Software-Installer_macOS_v15.5_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "vmix",
  "n": "vMix: four inputs leave no monitor output",
  "who": "maker",
  "now": "design",
  "ver": "vMix, December 2023",
  "what": "With vMix the unit has four SDI connections in total, a user heard from AJA.",
  "fix": "Give up one input: three inputs and one output.",
  "src": [
   [
    "Creative COW forum, December 2023",
    "https://creativecow.net/forums/thread/aja-io-4k-plus-sdi-monitor-output/"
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

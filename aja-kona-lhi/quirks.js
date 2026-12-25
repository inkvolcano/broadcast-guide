/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "dist",
  "n": "Sound distorts",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v15.0.1",
  "what": "AJA saw it mainly on HP Z4 workstations.",
  "fix": "Update to v15.0.1 or later.",
  "src": [
   [
    "AJA, Windows release notes v15.2",
    "https://www.aja.com/pdf/2019/AJA_Software_Installer_Windows_v15.2_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "3g",
  "n": "Problems with the 3G-SDI output",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v14.2.1",
  "what": "",
  "fix": "Update to v14.2.1 or later.",
  "src": [
   [
    "AJA, Windows release notes v15.2",
    "https://www.aja.com/pdf/2019/AJA_Software_Installer_Windows_v15.2_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "wire",
  "n": "No sound choice in Wirecast",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v14.3",
  "what": "AJA MultiChannel Config did not let you choose the audio for the output.",
  "fix": "Update to v14.3 or later.",
  "src": [
   [
    "AJA, Windows release notes v15.2",
    "https://www.aja.com/pdf/2019/AJA_Software_Installer_Windows_v15.2_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "ana",
  "n": "Analog inputs do not find HD",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v14.0.1",
  "what": "",
  "fix": "Update to v14.0.1 or later.",
  "src": [
   [
    "AJA, Windows release notes v15.2",
    "https://www.aja.com/pdf/2019/AJA_Software_Installer_Windows_v15.2_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "mxf",
  "n": "Crash while capturing SD in MXF",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v16.0",
  "what": "AJA describes it as possible.",
  "fix": "Update to v16.0 or later.",
  "src": [
   [
    "AJA, Windows release notes v16.0",
    "https://www.aja.com/pdf/2021/AJA-Software-Installer_Windows_v16.0_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "hfr",
  "n": "1080p seen as 1080i",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v15.1",
  "what": "This was with 3G-SDI at high frame rates.",
  "fix": "Update to v15.1 or later.",
  "src": [
   [
    "AJA, Windows release notes v15.2",
    "https://www.aja.com/pdf/2019/AJA_Software_Installer_Windows_v15.2_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "rp",
  "n": "RP 188 timecode cannot be captured",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v15.0.1",
  "what": "The card still does not pass this timecode through.",
  "fix": "Update to v15.0.1 or later.",
  "src": [
   [
    "AJA, Windows release notes v15.2",
    "https://www.aja.com/pdf/2019/AJA_Software_Installer_Windows_v15.2_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "lva",
  "n": "Scrambled picture in RGB capture",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in v15.2",
  "what": "This is with 1080p50 or 60 over Level A. Premiere Pro can stop responding.",
  "fix": "Use Level B.",
  "src": [
   [
    "AJA, Windows release notes v15.2",
    "https://www.aja.com/pdf/2019/AJA_Software_Installer_Windows_v15.2_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "one",
  "n": "Sound on one channel at a time",
  "who": "maker",
  "now": "design",
  "ver": "v15.2",
  "what": "The card has one audio system. With SDI and HDMI in use together, only SDI has sound.",
  "src": [
   [
    "AJA, Windows release notes v15.2",
    "https://www.aja.com/pdf/2019/AJA_Software_Installer_Windows_v15.2_ReleaseNotes.pdf"
   ]
  ]
 }
]});

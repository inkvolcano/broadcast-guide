/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "board",
  "n": "Newer cards need software 1.5",
  "who": "maker",
  "now": "design",
  "ver": "Assembly 108998-R4 and later",
  "what": "They work only with version 1.5 or later. The Card tab in DashBoard shows the assembly number.",
  "fix": "Do not go back to older software on these cards.",
  "src": [
   [
    "AJA, OG-12GM 1.5 release notes",
    "https://www.aja.com/pdf/2023/AJA_OG-12GM_ReleaseNotes_v1.5.pdf"
   ]
  ]
 },
 {
  "id": "dual",
  "n": "Wrong dual-link output from UHD 4:4:4",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.8",
  "what": "At low frame rates the card sent a 3G dual stream in place of dual-link 6G. The color was also changed to 4:2:2.",
  "fix": "Update to version 1.8 or later.",
  "src": [
   [
    "AJA, OG-12GM 1.8 release notes",
    "https://www.aja.com/pdf/2025/AJA_OG-12GM_v1.8_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "rgb60",
  "n": "Bad picture with 1080p60 RGB 10-bit",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.8",
  "what": "This came up with the output set to RGB 10-bit (6G-SDI).",
  "fix": "Update to version 1.8 or later.",
  "src": [
   [
    "AJA, OG-12GM 1.8 release notes",
    "https://www.aja.com/pdf/2025/AJA_OG-12GM_v1.8_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "full",
  "n": "Full-range RGB 10-bit read as 8-bit",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.7",
  "what": "The card read the input signal wrongly.",
  "fix": "Update to version 1.7 or later.",
  "src": [
   [
    "AJA, OG-12GM 1.7 release notes",
    "https://www.aja.com/pdf/2024/AJA_OG-12GM_ReleaseNotes_v1.7.pdf"
   ]
  ]
 },
 {
  "id": "audio",
  "n": "Damaged sound with some sources",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.6",
  "what": "The audio output was damaged with certain sources. SD audio did not work at all.",
  "fix": "Update to version 1.6 or later.",
  "src": [
   [
    "AJA, OG-12GM 1.6 release notes",
    "https://www.aja.com/pdf/2024/AJA_OG-12GM_ReleaseNotes_v1.6.pdf"
   ]
  ]
 },
 {
  "id": "timing",
  "n": "Wrong values on the Timing tab",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.6",
  "what": "The tab showed wrong numbers while the picture was fine.",
  "fix": "Update to version 1.6 or later.",
  "src": [
   [
    "AJA, OG-12GM 1.6 release notes",
    "https://www.aja.com/pdf/2024/AJA_OG-12GM_ReleaseNotes_v1.6.pdf"
   ]
  ]
 },
 {
  "id": "change",
  "n": "Sound damaged after changing inputs",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.5",
  "what": "This happened after a number of input changes.",
  "fix": "Update to version 1.5 or later.",
  "src": [
   [
    "AJA, OG-12GM 1.5 release notes",
    "https://www.aja.com/pdf/2023/AJA_OG-12GM_ReleaseNotes_v1.5.pdf"
   ]
  ]
 },
 {
  "id": "auto",
  "n": "Inputs 2 to 4 not found in auto mode",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.5",
  "what": "The card did not lock to these inputs.",
  "fix": "Update to version 1.5 or later.",
  "src": [
   [
    "AJA, OG-12GM 1.5 release notes",
    "https://www.aja.com/pdf/2023/AJA_OG-12GM_ReleaseNotes_v1.5.pdf"
   ]
  ]
 },
 {
  "id": "ac3",
  "n": "Compressed audio did not pass well",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.4",
  "what": "AJA solved a fault with passing AC-3 and E-AC-3.",
  "fix": "Update to version 1.4 or later.",
  "src": [
   [
    "AJA, OG-12GM 1.4 release notes",
    "https://www.aja.com/pdf/2023/AJA_OG-12GM_ReleaseNotes_v1.4.pdf"
   ]
  ]
 },
 {
  "id": "switch",
  "n": "Long picture faults after switching",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.3.3",
  "what": "Changing between two sources could cause this.",
  "fix": "Update to version 1.3.3 or later.",
  "src": [
   [
    "AJA, OG-12GM 1.3.3 release notes",
    "https://www.aja.com/pdf/2022/AJA_OG-12GM_ReleaseNotes_v1.3.3.pdf"
   ]
  ]
 }
]});

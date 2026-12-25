/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "eol",
  "n": "No tests with newer software",
  "who": "maker",
  "now": "open",
  "ver": "v17.1",
  "what": "AJA says that the KONA IP is end-of-life. It still works with v17, but versions after 16.2 are not qualified for it.",
  "fix": "Use version 16.2 if you need a tested one.",
  "src": [
   [
    "AJA, Windows release notes v17.1",
    "https://www.aja.com/pdf/2024/AJA-Software-Installer_Windows_v17.1_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "wire",
  "n": "No IP audio to choose for Wirecast",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v16.2",
  "what": "It was missing in AJA MultiChannel Config with the ST 2022-6 firmware.",
  "fix": "Update to v16.2 or later.",
  "src": [
   [
    "AJA, Windows release notes v16.2",
    "https://www.aja.com/pdf/2022/AJA-Software-Installer_Windows_v16.2%20ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "ptp",
  "n": "PTP problems in large networks",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v16.0",
  "what": "This was on networks with many ST 2110 devices.",
  "fix": "Update to v16.0 or later.",
  "src": [
   [
    "AJA, Windows release notes v16.0",
    "https://www.aja.com/pdf/2021/AJA-Software-Installer_Windows_v16.0_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "df",
  "n": "Drop-frame timecode read or written wrong",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v15.2",
  "what": "This was with ST 2110.",
  "fix": "Update to v15.2 or later.",
  "src": [
   [
    "AJA, Windows release notes v15.2",
    "https://www.aja.com/pdf/2019/AJA_Software_Installer_Windows_v15.2_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "pack",
  "n": "Output stops on certain IP addresses",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v15.1",
  "what": "This was with the ST 2110 firmware, and only sometimes.",
  "fix": "Update to v15.1 or later.",
  "src": [
   [
    "AJA, Windows release notes v15.2",
    "https://www.aja.com/pdf/2019/AJA_Software_Installer_Windows_v15.2_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "dup",
  "n": "Channel 4 repeats on output 3",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v15.1",
  "what": "This was with 2K and HD in the ST 2110 firmware.",
  "fix": "Update to v15.1 or later.",
  "src": [
   [
    "AJA, Windows release notes v15.2",
    "https://www.aja.com/pdf/2019/AJA_Software_Installer_Windows_v15.2_ReleaseNotes.pdf"
   ]
  ]
 }
]});

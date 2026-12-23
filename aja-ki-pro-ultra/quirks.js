/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "x4",
  "n": "Dropped frames on PAK X4 media",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 3.7",
  "what": "Frames could be lost while recording to PAK media of the X4 type.",
  "fix": "Update to version 3.7.",
  "src": [
   [
    "AJA, Ki Pro Ultra release notes 3.7",
    "https://www.aja.com/pdf/2024/AJA_Ki_Pro_Ultra_ReleaseNotes_v3.7.pdf"
   ]
  ]
 },
 {
  "id": "dnx",
  "n": "DNx: distorted sound with more than 8 channels",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 3.6",
  "what": "Recordings in DNx with more than 8 audio channels could sound distorted.",
  "fix": "Update to version 3.6 or later.",
  "src": [
   [
    "AJA, Ki Pro Ultra release notes 3.6",
    "https://www.aja.com/pdf/2021/AJA_Ki_Pro_Ultra_ReleaseNotes_v3.6.pdf"
   ]
  ]
 },
 {
  "id": "down",
  "n": "Recording could fail when converting down",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 3.5",
  "what": "This happened now and then with a 59.94 fps 2SI input that was converted down.",
  "fix": "Update to version 3.5 or later.",
  "src": [
   [
    "AJA, Ki Pro Ultra release notes 3.5",
    "https://www.aja.com/pdf/2021/AJA_Ki_Pro_Ultra_ReleaseNotes_v3.5.pdf"
   ]
  ]
 },
 {
  "id": "clips",
  "n": "Playlist shows 850 clips at most",
  "who": "maker",
  "now": "design",
  "ver": "From version 3.5",
  "what": "The limit holds however many clips are on the PAK. A warning comes when you record to a PAK with more than 825 clips.",
  "src": [
   [
    "AJA, Ki Pro Ultra release notes 3.5",
    "https://www.aja.com/pdf/2021/AJA_Ki_Pro_Ultra_ReleaseNotes_v3.5.pdf"
   ]
  ]
 },
 {
  "id": "chrome",
  "n": "Update fails from Chrome on Windows",
  "who": "maker",
  "now": "part",
  "ver": "Before version 3.4; warning still in 3.7",
  "what": "AJA lists this as solved in version 3.4, but later notes still advise against Chrome in Windows for the update.",
  "fix": "Use another browser for the update.",
  "src": [
   [
    "AJA, Ki Pro Ultra release notes 3.4",
    "https://www.aja.com/pdf/2020/AJA_Ki_Pro_Ultra_Release%20Notes%20v3.4.pdf"
   ],
   [
    "AJA, Ki Pro Ultra release notes 3.7",
    "https://www.aja.com/pdf/2024/AJA_Ki_Pro_Ultra_ReleaseNotes_v3.7.pdf"
   ]
  ]
 },
 {
  "id": "esata",
  "n": "Cheap eSATA cables cause trouble",
  "who": "maker",
  "now": "design",
  "ver": "Notes of version 1.2",
  "what": "With Pak-Adapt-eSATA, low-price cables made media mount wrongly or drop frames in tests by AJA.",
  "fix": "Use good quality eSATA cables.",
  "src": [
   [
    "AJA, Ki Pro Ultra release notes 1.2",
    "https://www.aja.com/pdf/2016/Ki%20Pro%20Ultra%20Release%20Notes%20v1.2.pdf"
   ]
  ]
 }
]});

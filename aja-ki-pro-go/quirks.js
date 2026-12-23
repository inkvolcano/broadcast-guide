/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "mix",
  "n": "Disturbance between H.264 and H.265 clips",
  "who": "maker",
  "now": "design",
  "ver": "v5.0, Ki Pro GO2",
  "what": "Playing clips of both kinds back to back gives a visible disturbance at the cut. AJA does not recommend it on air.",
  "fix": "Use one codec for clips that follow each other.",
  "src": [
   [
    "AJA, Ki Pro GO family v5.0 release notes",
    "https://www.aja.com/pdf/2024/AJA_Ki_Pro_GO_Family_ReleaseNotes_v5.0.pdf"
   ]
  ]
 },
 {
  "id": "lock",
  "n": "Lockup with 10 bit 4:2:2 and B-frames",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v4.1",
  "what": "This combination could lock up the recorder until a restart. It is now blocked: H.264 10 bit 4:2:2 always records without B-frames.",
  "fix": "Update to v4.1 or later.",
  "src": [
   [
    "AJA, Ki Pro GO v4.1 release notes",
    "https://www.aja.com/pdf/2023/AJA_Ki_Pro_GO_ReleaseNotes_v4.1.pdf"
   ],
   [
    "AJA, Ki Pro GO family v5.0 release notes",
    "https://www.aja.com/pdf/2024/AJA_Ki_Pro_GO_Family_ReleaseNotes_v5.0.pdf"
   ]
  ]
 },
 {
  "id": "color",
  "n": "Wrong color on HDMI 1",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v4.1",
  "what": "Color was not processed correctly at 1080i 59.94 or 720p with a YUV 10 or 12 bit input.",
  "fix": "Update to v4.1 or later.",
  "src": [
   [
    "AJA, Ki Pro GO v4.1 release notes",
    "https://www.aja.com/pdf/2023/AJA_Ki_Pro_GO_ReleaseNotes_v4.1.pdf"
   ]
  ]
 },
 {
  "id": "rec",
  "n": "Record button after a drive is removed",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v4.1",
  "what": "Pressing Record could have unwanted effects when the recorder was set to USB drives that were no longer connected.",
  "fix": "Update to v4.1 or later.",
  "src": [
   [
    "AJA, Ki Pro GO v4.1 release notes",
    "https://www.aja.com/pdf/2023/AJA_Ki_Pro_GO_ReleaseNotes_v4.1.pdf"
   ]
  ]
 },
 {
  "id": "tc",
  "n": "Timecode errors",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v3.1",
  "what": "Recorded timecode could be wrong when the minutes were above 40.",
  "fix": "Update to v3.1 or later.",
  "src": [
   [
    "AJA, Ki Pro GO v3.1 release notes",
    "https://www.aja.com/pdf/2021/AJA_Ki_Pro_GO_ReleaseNotes_v3.1.pdf"
   ]
  ]
 },
 {
  "id": "tick",
  "n": "Tick in the SDI sound",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v3.0",
  "what": "Sound from the SDI input had a tick at intervals.",
  "fix": "Update to v3.0 or later.",
  "src": [
   [
    "AJA, Ki Pro GO v3.0 release notes",
    "https://www.aja.com/pdf/2020/AJA_Ki_Pro_GO_ReleaseNotes_v3.0.pdf"
   ]
  ]
 },
 {
  "id": "avid",
  "n": "Some Avid exports do not play",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v4.0.3",
  "what": "This concerned firmware v4.0.2 and depended on the way of exporting.",
  "fix": "Update to v4.0.3 or later.",
  "src": [
   [
    "AJA, Ki Pro GO v4.0.3 release notes",
    "https://www.aja.com/pdf/2022/AJA_Ki_Pro_GO_ReleaseNotes_v4.0.3.pdf"
   ]
  ]
 }
]});

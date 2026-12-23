/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "enc",
  "n": "2K recordings encoded wrongly",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v5.2",
  "what": "This sometimes happened at 2K p50 and p59.94.",
  "fix": "Update to v5.2 or later.",
  "src": [
   [
    "AJA, Ki Pro Quad v5.2 release notes",
    "http://www.aja.com/pdf/support/ReleaseNotes/KiProQuad/AJA_Ki_Pro_Quad_ReleaseNotes_v5.2.pdf"
   ]
  ]
 },
 {
  "id": "arm",
  "n": "Camera does not start the recording",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v5.2",
  "what": "With the Camera Data setting, 2K p50 and p59.94 sources did not arm the recorder as expected.",
  "fix": "Update to v5.2 or later.",
  "src": [
   [
    "AJA, Ki Pro Quad v5.2 release notes",
    "http://www.aja.com/pdf/support/ReleaseNotes/KiProQuad/AJA_Ki_Pro_Quad_ReleaseNotes_v5.2.pdf"
   ]
  ]
 },
 {
  "id": "take",
  "n": "Take number does not count up",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v5.2",
  "what": "This sometimes happened with Custom Clip Name.",
  "fix": "Update to v5.2 or later.",
  "src": [
   [
    "AJA, Ki Pro Quad v5.2 release notes",
    "http://www.aja.com/pdf/support/ReleaseNotes/KiProQuad/AJA_Ki_Pro_Quad_ReleaseNotes_v5.2.pdf"
   ]
  ]
 },
 {
  "id": "super",
  "n": "Timecode in the picture one frame off",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v5.2",
  "what": "The Super Out timecode could sometimes be off by one frame.",
  "fix": "Update to v5.2 or later.",
  "src": [
   [
    "AJA, Ki Pro Quad v5.2 release notes",
    "http://www.aja.com/pdf/support/ReleaseNotes/KiProQuad/AJA_Ki_Pro_Quad_ReleaseNotes_v5.2.pdf"
   ]
  ]
 },
 {
  "id": "red",
  "n": "Two warnings show in red but do not block",
  "who": "maker",
  "now": "design",
  "ver": "v5.2, web page",
  "what": "\"2 Channel Format\" and \"Genlock Missing\" are red, like alarms that block recording. You can still record.",
  "src": [
   [
    "AJA, Ki Pro Quad v5.2 release notes",
    "http://www.aja.com/pdf/support/ReleaseNotes/KiProQuad/AJA_Ki_Pro_Quad_ReleaseNotes_v5.2.pdf"
   ]
  ]
 },
 {
  "id": "hdmi",
  "n": "No 4K on HDMI with camera RAW",
  "who": "maker",
  "now": "design",
  "ver": "v5.2, Full Raster",
  "what": "With a RAW source such as the Canon C500, the 4K HDMI output is off while you watch or record. It works during playback.",
  "fix": "AJA suggests the 4 SDI outputs with a Hi5-4K converter.",
  "src": [
   [
    "AJA, Ki Pro Quad v5.2 release notes",
    "http://www.aja.com/pdf/support/ReleaseNotes/KiProQuad/AJA_Ki_Pro_Quad_ReleaseNotes_v5.2.pdf"
   ]
  ]
 }
]});

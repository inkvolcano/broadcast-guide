/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "sound",
  "n": "Sound is lost after replugging HDMI",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.9",
  "what": "The sound could go away when the HDMI cable was unplugged and plugged in again, or sometimes at power on.",
  "fix": "Update to firmware 1.9 or later.",
  "src": [
   [
    "AJA, OG-Hi5-4K-Plus release notes 1.9, 2024",
    "https://www.aja.com/pdf/2024/AJA_OG-Hi5-4K-Plus_ReleaseNotes_v1.9.pdf"
   ]
  ]
 },
 {
  "id": "avi",
  "n": "Wrong picture on some HDMI displays",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.7.4",
  "what": "Some monitors and projectors read the signal as RGB 8-bit, or showed a wrong picture.",
  "fix": "Update to firmware 1.7.4 or later.",
  "src": [
   [
    "AJA, OG-Hi5-4K-Plus release notes 1.7.4, 2022",
    "https://www.aja.com/pdf/2022/AJA_OG-Hi5-4K-Plus_ReleaseNotes_v1.7.4.pdf"
   ]
  ]
 },
 {
  "id": "full",
  "n": "RGB range stuck in FULL",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.8",
  "what": "The output stayed in full range even when Output RGB Range was set to SMPTE.",
  "fix": "Update to firmware 1.8 or later.",
  "src": [
   [
    "AJA, OG-Hi5-4K-Plus release notes 1.8, 2023",
    "https://www.aja.com/pdf/2023/AJA_OG-Hi5-4K-Plus_ReleaseNotes_v1.8.pdf"
   ]
  ]
 },
 {
  "id": "ycbcr",
  "n": "Wrong range from RGB to YCbCr",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.11",
  "what": "The range could be wrong, depending on the RGB range settings.",
  "fix": "Update to firmware 1.11 or later.",
  "src": [
   [
    "AJA, OG-Hi5-4K-Plus release notes 1.11, 2024",
    "https://www.aja.com/pdf/2024/AJA_OG-Hi5-4K-Plus_ReleaseNotes_v1.11.pdf"
   ]
  ]
 },
 {
  "id": "factory",
  "n": "Revert To Factory misses some menus",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.10",
  "what": "The button did not reset the HDMI 1.4/2.0, Bits Per Pixel and Video Source menus.",
  "fix": "Update to firmware 1.10 or later.",
  "src": [
   [
    "AJA, OG-Hi5-4K-Plus release notes 1.10, 2024",
    "https://www.aja.com/pdf/2024/AJA_OG-Hi5-4K-Plus_ReleaseNotes_v1.10.pdf"
   ]
  ]
 },
 {
  "id": "false",
  "n": "DashBoard shows a signal that is not there",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.4.9",
  "what": "DashBoard could say that an input signal was present when it was not.",
  "fix": "Update to firmware 1.4.9 or later.",
  "src": [
   [
    "AJA, OG-Hi5-4K-Plus release notes 1.4.9, 2019",
    "https://www.aja.com/pdf/2019/AJA_OG-Hi5-4K-Plus_ReleaseNotes_v1.4.9.pdf"
   ]
  ]
 }
]});

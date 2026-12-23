/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "dolbye",
  "n": "No picture with Dolby E",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.2",
  "what": "The output video did not work if the input signal had Dolby E.",
  "fix": "Update to firmware 1.2 or later.",
  "src": [
   [
    "AJA, OG-Hi5-12G release notes 1.2, 2024",
    "https://www.aja.com/pdf/2024/AJA_OG-Hi5-12G_ReleaseNotes_v.1.2.pdf"
   ]
  ]
 },
 {
  "id": "lock",
  "n": "Does not lock when going between 12G and 3G",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.2",
  "what": "The video signal did not lock properly after this change.",
  "fix": "Update to firmware 1.2 or later.",
  "src": [
   [
    "AJA, OG-Hi5-12G release notes 1.2, 2024",
    "https://www.aja.com/pdf/2024/AJA_OG-Hi5-12G_ReleaseNotes_v.1.2.pdf"
   ]
  ]
 },
 {
  "id": "hotplug",
  "n": "Slow or no picture after a restart",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.2",
  "what": "After a power cycle, the lock could take long, or plugging in could fail.",
  "fix": "Update to firmware 1.2 or later.",
  "src": [
   [
    "AJA, OG-Hi5-12G release notes 1.2, 2024",
    "https://www.aja.com/pdf/2024/AJA_OG-Hi5-12G_ReleaseNotes_v.1.2.pdf"
   ]
  ]
 },
 {
  "id": "format",
  "n": "Wrong video format after a restart",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.1",
  "what": "The card could put out the wrong format after a power cycle.",
  "fix": "Update to firmware 1.1 or later.",
  "src": [
   [
    "AJA, OG-Hi5-12G release notes 1.1, 2024",
    "https://www.aja.com/pdf/2024/AJA_OG-Hi5-12G_ReleaseNotes_v.1.1.pdf"
   ]
  ]
 },
 {
  "id": "audio",
  "n": "Damaged sound after many input changes",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.1",
  "what": "The embedded audio got corrupted after a number of input changes.",
  "fix": "Update to firmware 1.1 or later.",
  "src": [
   [
    "AJA, OG-Hi5-12G release notes 1.1, 2024",
    "https://www.aja.com/pdf/2024/AJA_OG-Hi5-12G_ReleaseNotes_v.1.1.pdf"
   ]
  ]
 },
 {
  "id": "chroma",
  "n": "Output stays at 4:2:0",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.3",
  "what": "Some HDMI displays made the card put out high frame rate UHD or 4K as 4:2:0, when 4:2:2 or 4:4:4 was wanted.",
  "fix": "Update to firmware 1.3 or later.",
  "src": [
   [
    "AJA, OG-Hi5-12G release notes 1.3, 2024",
    "https://www.aja.com/pdf/2024/AJA_OG-Hi5-12G_ReleaseNotes_v.1.3.pdf"
   ]
  ]
 },
 {
  "id": "green",
  "n": "Green overlay on 1080p60 4:4:4",
  "m": ["r","rst","tr"],
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.3",
  "what": "This happened with the Fiber In option selected.",
  "fix": "Update to firmware 1.3 or later.",
  "src": [
   [
    "AJA, OG-Hi5-12G release notes 1.3, 2024",
    "https://www.aja.com/pdf/2024/AJA_OG-Hi5-12G_ReleaseNotes_v.1.3.pdf"
   ]
  ]
 },
 {
  "id": "sd",
  "n": "No proper lock on SD video",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.4",
  "what": "The card did not lock to SD video properly.",
  "fix": "Update to firmware 1.4 or later.",
  "src": [
   [
    "AJA, OG-Hi5-12G release notes 1.4, 2025",
    "https://www.aja.com/pdf/2025/AJA_OG-Hi5-12G_v1.4_ReleaseNotes.pdf"
   ]
  ]
 }
]});

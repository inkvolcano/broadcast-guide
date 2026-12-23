/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "squeal",
  "n": "Squeal in the sound at a format change",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.2",
  "what": "A clear squeal could be heard when the card locked to a new signal format.",
  "fix": "Update to firmware 1.2 or later.",
  "src": [
   [
    "AJA, OG-HA5-12G release notes 1.2, 2024",
    "https://www.aja.com/pdf/2024/AJA_OG-HA5-12G_ReleaseNotes_v.1.2.pdf"
   ]
  ]
 },
 {
  "id": "hdmi",
  "n": "HDMI input is not picked up",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.2",
  "what": "A setup error inside the card could make it fail to lock to HDMI.",
  "fix": "Update to firmware 1.2 or later.",
  "src": [
   [
    "AJA, OG-HA5-12G release notes 1.2, 2024",
    "https://www.aja.com/pdf/2024/AJA_OG-HA5-12G_ReleaseNotes_v.1.2.pdf"
   ]
  ]
 },
 {
  "id": "mute",
  "n": "No sound after changing the frame rate option",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.4",
  "what": "The audio output was muted when you changed between fractional and integer rates, or set genlock to Free Run.",
  "fix": "Update to firmware 1.4 or later.",
  "src": [
   [
    "AJA, OG-HA5-12G release notes 1.4, 2025",
    "https://www.aja.com/pdf/2025/AJA_OG-HA5-12G_v1.4_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "rgb",
  "n": "Bad output with 1080p60 RGB 10-bit",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.4",
  "what": "The output was bad when the card put out RGB 10-bit on 6G-SDI.",
  "fix": "Update to firmware 1.4 or later.",
  "src": [
   [
    "AJA, OG-HA5-12G release notes 1.4, 2025",
    "https://www.aja.com/pdf/2025/AJA_OG-HA5-12G_v1.4_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "color",
  "n": "Color information shows as unknown",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.1",
  "what": "Valid color data from the HDMI input could get lost, so the SDI output said unknown.",
  "fix": "Update to firmware 1.1 or later.",
  "src": [
   [
    "AJA, OG-HA5-12G release notes 1.1, 2024",
    "https://www.aja.com/pdf/2024/AJA_OG-HA5-12G_ReleaseNotes_v.1.1.pdf"
   ]
  ]
 },
 {
  "id": "range",
  "n": "SMPTE or Full setting does nothing",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.1",
  "what": "This happened when both input and output were RGB.",
  "fix": "Update to firmware 1.1 or later.",
  "src": [
   [
    "AJA, OG-HA5-12G release notes 1.1, 2024",
    "https://www.aja.com/pdf/2024/AJA_OG-HA5-12G_ReleaseNotes_v.1.1.pdf"
   ]
  ]
 }
]});

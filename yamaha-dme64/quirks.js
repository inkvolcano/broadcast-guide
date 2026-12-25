/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "dan",
  "n": "Even Dante channels go silent",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware V4.06",
  "what": "This was with a Dante-MY16-AUD card, after a change from 96 to 48 kHz and back.",
  "fix": "Update to firmware V4.06 or later.",
  "src": [
   [
    "Yamaha, DME firmware V4.06 notes",
    "https://usa.yamaha.com/support/updates/dme-firm.html"
   ]
  ]
 },
 {
  "id": "win",
  "n": "DME Designer does not work well on Windows 10",
  "who": "maker",
  "now": "fixed",
  "ver": "Firmware V4.00 to V4.04",
  "what": "",
  "fix": "Update to V4.05 or later.",
  "src": [
   [
    "Yamaha, DME firmware V4.06 notes",
    "https://usa.yamaha.com/support/updates/dme-firm.html"
   ]
  ]
 },
 {
  "id": "hw",
  "n": "No update from V3.6x to V3.81 or later",
  "who": "maker",
  "now": "design",
  "ver": "Units with firmware V3.6x or earlier",
  "what": "The hardware is different, so these units stay on V3.6x. Newer units cannot go back to it.",
  "src": [
   [
    "Yamaha, DME firmware V4.06 notes",
    "https://usa.yamaha.com/support/updates/dme-firm.html"
   ]
  ]
 },
 {
  "id": "scene",
  "n": "Parameter change not reported",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware V4.04",
  "what": "This could happen after a scene recall.",
  "fix": "Update to firmware V4.04 or later.",
  "src": [
   [
    "Yamaha, DME firmware V4.04 notes",
    "https://usa.yamaha.com/support/updates/65568-en.html"
   ]
  ]
 },
 {
  "id": "lat",
  "n": "Analog inputs one sample apart",
  "who": "maker",
  "now": "fixed",
  "ver": "DME24N before firmware V4.04",
  "what": "This could happen after the start.",
  "fix": "Update to V4.04 or later.",
  "src": [
   [
    "Yamaha, DME firmware V4.04 notes",
    "https://usa.yamaha.com/support/updates/65568-en.html"
   ]
  ]
 }
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "p50",
  "n": "No picture after a restart in 720p50",
  "who": "maker",
  "now": "fixed",
  "ver": "Firmware before 1.3.0",
  "what": "After power was off and on, the card now and then stopped its video output in this format.",
  "fix": "Update to firmware 1.3.0 or later.",
  "src": [
   [
    "AJA, OG-DANTE-12GAM 1.3.0 release notes",
    "https://www.aja.com/pdf/2023/AJA_OG-DANTE-12GAM_ReleaseNotes_sw_v1.2.9_fw_v1.3.0.pdf"
   ]
  ]
 },
 {
  "id": "master",
  "n": "Card takes over as clock by mistake",
  "who": "maker",
  "now": "fixed",
  "ver": "Firmware before 1.1.2",
  "what": "On a Dante network with IGMP on, the card wrongly became the PTP grandmaster.",
  "fix": "Update to firmware 1.1.2 or later.",
  "src": [
   [
    "AJA, OG-DANTE-12GAM 1.2.2 release notes",
    "https://www.aja.com/pdf/2022/AJA_OG-DANTE-12GAM_ReleaseNotes_sw_v1.2.9_fw_v1.2.2.pdf"
   ]
  ]
 },
 {
  "id": "tools",
  "n": "Update needs recent Dante programs",
  "who": "maker",
  "now": "design",
  "ver": "Firmware 1.4.5",
  "what": "It installs only with Dante Controller 4.16.15 and Dante Updater 2.8.4 or later.",
  "fix": "Update those programs first.",
  "src": [
   [
    "AJA, OG-DANTE-12GAM 1.4.5 release notes",
    "https://www.aja.com/pdf/2026/AJA_OG-DANTE-12GAM_ReleaseNotes_sw_v1.2.9_fw_v1.4.5.pdf"
   ]
  ]
 },
 {
  "id": "aes",
  "n": "AES67 has fixed limits",
  "who": "maker",
  "now": "design",
  "ver": "Firmware 1.4.5",
  "what": "AES67 streams are multicast only, 48 kHz, up to 8 channels each and without a second path.",
  "src": [
   [
    "AJA, OG-DANTE-12GAM 1.4.5 release notes",
    "https://www.aja.com/pdf/2026/AJA_OG-DANTE-12GAM_ReleaseNotes_sw_v1.2.9_fw_v1.4.5.pdf"
   ]
  ]
 },
 {
  "id": "ddm",
  "n": "ST 2110-30 source in a Dante domain",
  "who": "maker",
  "now": "design",
  "ver": "Firmware 1.4.5",
  "what": "With Dante Domain Manager, the \"RTP Prefix V4\" value must match the second number of the multicast address.",
  "fix": "For a source at 239.69.1.1, set it to 69.",
  "src": [
   [
    "AJA, OG-DANTE-12GAM 1.4.5 release notes",
    "https://www.aja.com/pdf/2026/AJA_OG-DANTE-12GAM_ReleaseNotes_sw_v1.2.9_fw_v1.4.5.pdf"
   ]
  ]
 }
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "second",
  "n": "Do not open the web page on the second address",
  "who": "maker",
  "now": "design",
  "ver": "Firmware 1.0",
  "what": "AJA says that control problems can follow when you open the web page at the Secondary IP address.",
  "fix": "Use the address of the Primary network.",
  "src": [
   [
    "AJA, DANTE-12GAM v1.0 release notes",
    "https://www.aja.com/pdf/2025/AJA_DANTE-12GAM_v1.0_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "ip",
  "n": "Which program to use for the IP address",
  "who": "maker",
  "now": "design",
  "ver": "Firmware 1.0",
  "what": "Three programs can set it. AJA advises a fixed order.",
  "fix": "Use eMini-Setup for the first setup on the Primary network. Make later changes in Dante Controller.",
  "src": [
   [
    "AJA, DANTE-12GAM v1.0 release notes",
    "https://www.aja.com/pdf/2025/AJA_DANTE-12GAM_v1.0_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "ddm",
  "n": "ST 2110-30 source in a Dante domain",
  "who": "maker",
  "now": "design",
  "ver": "Firmware 1.0",
  "what": "With Dante Domain Manager, the \"RTP Prefix V4\" value must match the second number of the multicast address.",
  "fix": "For a source at 239.69.1.1, set it to 69.",
  "src": [
   [
    "AJA, DANTE-12GAM v1.0 release notes",
    "https://www.aja.com/pdf/2025/AJA_DANTE-12GAM_v1.0_ReleaseNotes.pdf"
   ]
  ]
 }
]});

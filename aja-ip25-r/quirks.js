/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "over",
  "n": "PTP and SDP can be lost with too much input",
  "who": "maker",
  "now": "open",
  "ver": "Known limit in firmware 2.0",
  "what": "This can happen in receive mode when more data comes in than the port can take.",
  "fix": "Reset the media port.",
  "src": [
   [
    "AJA, IP25-R v2.0 release notes",
    "https://www.aja.com/pdf/2026/AJA_IP25-R_v2.0_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "fec",
  "n": "May need a restart after a FEC change",
  "who": "maker",
  "now": "open",
  "ver": "Known limit in firmware 2.0",
  "what": "This applies when you move between networks with and without FEC.",
  "fix": "Restart the unit.",
  "src": [
   [
    "AJA, IP25-R v2.0 release notes",
    "https://www.aja.com/pdf/2026/AJA_IP25-R_v2.0_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "anc",
  "n": "No ancillary data in transmit mode",
  "who": "maker",
  "now": "design",
  "ver": "Known limit in firmware 2.0",
  "what": "The unit does not send ST 2110-40.",
  "src": [
   [
    "AJA, IP25-R v2.0 release notes",
    "https://www.aja.com/pdf/2026/AJA_IP25-R_v2.0_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "family",
  "n": "All sent streams need the same rate family",
  "who": "maker",
  "now": "design",
  "ver": "Known limit in firmware 2.0",
  "what": "In transmit mode you cannot mix, for example, 59.94, 60 and 50.",
  "src": [
   [
    "AJA, IP25-R v2.0 release notes",
    "https://www.aja.com/pdf/2026/AJA_IP25-R_v2.0_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "usb",
  "n": "USB setup fails with some hubs or cables",
  "who": "maker",
  "now": "design",
  "ver": "eMini-Setup 2.4.3 and later",
  "what": "AJA warns that some USB hubs and extension cables disturb the connection between a computer and its Mini-Converters.",
  "fix": "Connect the unit straight to the computer or try another hub.",
  "src": [
   [
    "AJA, eMini-Setup 2.4.3 release notes",
    "https://www.aja.com/pdf/2025/AJA_eMini-Setup_v2.4.3_for_Windows_ReleaseNotes.pdf"
   ]
  ]
 }
]});

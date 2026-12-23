/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "early",
  "n": "Early units refuse new firmware",
  "who": "maker",
  "now": "design",
  "ver": "Firmware 2.2 and later",
  "what": "Earlier units stop at firmware 2.1. A newer file gives the message \"this firmware is not for this device\".",
  "fix": "Contact AJA support if you want to go further.",
  "src": [
   [
    "AJA, IPT/IPR-10G2 v2.6 release notes",
    "https://www.aja.com/pdf/2026/AJA_IPT-IPR-10G2-Series_v2.6_ReleaseNotes.pdf"
   ],
   [
    "AJA, IPR-10G2-SDI v2.3 release notes",
    "https://www.aja.com/pdf/2020/AJA_IPR-10G2-SDI_ReleaseNotes_v.2.3.pdf"
   ],
   [
    "AJA, IPT-10G2-SDI v2.3 release notes",
    "https://www.aja.com/pdf/2020/AJA_IPT-10G2-SDI_ReleaseNotes_v.2.3.pdf"
   ],
   [
    "AJA, IPT-10G2-HDMI v2.3 release notes",
    "https://www.aja.com/pdf/2020/AJA_IPT-10G2-HDMI_ReleaseNotes_v.2.3.pdf"
   ]
  ]
 },
 {
  "id": "io4k",
  "n": "No sound from Io 4K Plus or Io X3",
  "m": [
   "txs"
  ],
  "who": "maker",
  "now": "open",
  "ver": "Known bug in firmware 2.5 and 2.6",
  "what": "The sound on the ST 2110 output fails in 1080p at 23.98, 24 and 25 when Frame Sync is on.",
  "fix": "Set Frame Sync to bypass for these formats.",
  "src": [
   [
    "AJA, IPT/IPR-10G2 v2.6 release notes",
    "https://www.aja.com/pdf/2026/AJA_IPT-IPR-10G2-Series_v2.6_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "groups",
  "n": "Audio groups 2 and 3 swapped",
  "m": [
   "rxh"
  ],
  "who": "maker",
  "now": "open",
  "ver": "Known bug in firmware 2.5 and 2.6",
  "what": "This happens in asynchronous and gateway mode.",
  "src": [
   [
    "AJA, IPT/IPR-10G2 v2.6 release notes",
    "https://www.aja.com/pdf/2026/AJA_IPT-IPR-10G2-Series_v2.6_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "crash",
  "n": "Loses the picture or the web page locks up",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 2.5 (2023)",
  "what": "All four models could crash now and then.",
  "fix": "Update to firmware 2.5 or later.",
  "src": [
   [
    "AJA, IPT/IPR-10G2 v2.5 release notes",
    "https://www.aja.com/pdf/2023/AJA_IPT-IPR-10G2-Series_ReleaseNotes_v.2.5.pdf"
   ]
  ]
 },
 {
  "id": "bitrate",
  "n": "No picture sent after a firmware update",
  "m": [
   "txs",
   "txh"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 2.5 (2023)",
  "what": "After an update the transmitter could show no video bit rate.",
  "fix": "Update to firmware 2.5 or later.",
  "src": [
   [
    "AJA, IPT/IPR-10G2 v2.5 release notes",
    "https://www.aja.com/pdf/2023/AJA_IPT-IPR-10G2-Series_ReleaseNotes_v.2.5.pdf"
   ]
  ]
 },
 {
  "id": "eight",
  "n": "8 audio channels cut to 4",
  "m": [
   "txs",
   "txh"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 2.6 (2026)",
  "what": "This happened with Frame Sync on. AJA lists it as solved in 2.5 and again in 2.6.",
  "fix": "Update to firmware 2.6.",
  "src": [
   [
    "AJA, IPT/IPR-10G2 v2.6 release notes",
    "https://www.aja.com/pdf/2026/AJA_IPT-IPR-10G2-Series_v2.6_ReleaseNotes.pdf"
   ],
   [
    "AJA, IPT/IPR-10G2 v2.5 release notes",
    "https://www.aja.com/pdf/2023/AJA_IPT-IPR-10G2-Series_ReleaseNotes_v.2.5.pdf"
   ]
  ]
 },
 {
  "id": "sixteen",
  "n": "Only 4 audio channels sent when set to 16",
  "m": [
   "txs",
   "txh"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 2.6 (2026)",
  "what": "The transmitter sent 4 channels although 16 were picked.",
  "fix": "Update to firmware 2.6.",
  "src": [
   [
    "AJA, IPT/IPR-10G2 v2.6 release notes",
    "https://www.aja.com/pdf/2026/AJA_IPT-IPR-10G2-Series_v2.6_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "uhd25",
  "n": "Wrong setting for UltraHD at 25",
  "m": [
   "rxs",
   "rxh"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 2.5 (2023)",
  "what": "The receiver read UltraHD 25 wrongly from the SDP file. HD was not affected.",
  "fix": "Update to firmware 2.5 or later.",
  "src": [
   [
    "AJA, IPT/IPR-10G2 v2.5 release notes",
    "https://www.aja.com/pdf/2023/AJA_IPT-IPR-10G2-Series_ReleaseNotes_v.2.5.pdf"
   ]
  ]
 },
 {
  "id": "sdp1080i",
  "n": "Wrong picture height in the SDP file",
  "m": [
   "txs",
   "txh"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 2.5 (2023)",
  "what": "With 1080i the file gave a height of 2160 for both streams.",
  "fix": "Update to firmware 2.5 or later.",
  "src": [
   [
    "AJA, IPT/IPR-10G2 v2.5 release notes",
    "https://www.aja.com/pdf/2023/AJA_IPT-IPR-10G2-Series_ReleaseNotes_v.2.5.pdf"
   ]
  ]
 },
 {
  "id": "interlace",
  "n": "Interlaced frame rate read as double",
  "m": [
   "rxs",
   "rxh"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 2.6 (2026)",
  "what": "From an SDP file for interlaced video, the unit could set 50 instead of 25.",
  "fix": "Update to firmware 2.6.",
  "src": [
   [
    "AJA, IPT/IPR-10G2 v2.6 release notes",
    "https://www.aja.com/pdf/2026/AJA_IPT-IPR-10G2-Series_v2.6_ReleaseNotes.pdf"
   ]
  ]
 }
]});

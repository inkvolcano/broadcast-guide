/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "bad",
  "n": "Bad picture after power on",
  "m": [
   "r"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.1",
  "what": "This came up on some monitors with a receiver already set to UHD at 24, 25 or 29.97.",
  "fix": "Update to firmware 1.1. Changing the signal to HD and back also helps.",
  "src": [
   [
    "AJA, Dante AV 4K-T and 4K-R 1.1 release notes",
    "https://www.aja.com/support/item-download/9506/Dante_AV_4K-T-R_ReleaseNotes_v.1.1.pdf"
   ]
  ]
 },
 {
  "id": "drift",
  "n": "Picture breaks up after a change of sender",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.1",
  "what": "The clock could drift after a switch to another sender with the same format.",
  "fix": "Update to firmware 1.1.",
  "src": [
   [
    "AJA, Dante AV 4K-T and 4K-R 1.1 release notes",
    "https://www.aja.com/support/item-download/9506/Dante_AV_4K-T-R_ReleaseNotes_v.1.1.pdf"
   ]
  ]
 },
 {
  "id": "hid",
  "n": "USB keyboard or mouse not found at start",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.1",
  "what": "USB control devices had to be unplugged and plugged in again.",
  "fix": "Update to firmware 1.1.",
  "src": [
   [
    "AJA, Dante AV 4K-T and 4K-R 1.1 release notes",
    "https://www.aja.com/support/item-download/9506/Dante_AV_4K-T-R_ReleaseNotes_v.1.1.pdf"
   ]
  ]
 },
 {
  "id": "hdcp",
  "n": "HDCP detection not reliable",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.1",
  "what": "This happened on HDMI with some devices.",
  "fix": "Update to firmware 1.1.",
  "src": [
   [
    "AJA, Dante AV 4K-T and 4K-R 1.1 release notes",
    "https://www.aja.com/support/item-download/9506/Dante_AV_4K-T-R_ReleaseNotes_v.1.1.pdf"
   ]
  ]
 },
 {
  "id": "alias",
  "n": "Jagged edges on HDMI",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.1",
  "what": "This came up with UHD and 4K sources at low frame rates.",
  "fix": "Update to firmware 1.1.",
  "src": [
   [
    "AJA, Dante AV 4K-T and 4K-R 1.1 release notes",
    "https://www.aja.com/support/item-download/9506/Dante_AV_4K-T-R_ReleaseNotes_v.1.1.pdf"
   ]
  ]
 },
 {
  "id": "multi",
  "n": "Multicast needs another bit rate",
  "who": "maker",
  "now": "design",
  "what": "The start value is 250 Mbps. AJA advises 200 to 250 Mbps for HD and 350 to 500 Mbps for 4K and UHD.",
  "fix": "Use a managed switch with IGMP snooping on.",
  "src": [
   [
    "AJA, Dante AV 4K-T and 4K-R 1.1 release notes",
    "https://www.aja.com/support/item-download/9506/Dante_AV_4K-T-R_ReleaseNotes_v.1.1.pdf"
   ]
  ]
 },
 {
  "id": "ref",
  "n": "Reference output does not work",
  "m": [
   "t"
  ],
  "who": "maker",
  "now": "design",
  "ver": "Firmware 1.1",
  "what": "AJA says that this BNC is not supported.",
  "src": [
   [
    "AJA, Dante AV 4K-T and 4K-R 1.1 release notes",
    "https://www.aja.com/support/item-download/9506/Dante_AV_4K-T-R_ReleaseNotes_v.1.1.pdf"
   ]
  ]
 },
 {
  "id": "sdi",
  "n": "No SDI output with protected sources",
  "m": [
   "r"
  ],
  "who": "maker",
  "now": "design",
  "what": "There is no picture on SDI if the source has HDCP protection.",
  "src": [
   [
    "AJA, Dante AV 4K-T and 4K-R 1.1 release notes",
    "https://www.aja.com/support/item-download/9506/Dante_AV_4K-T-R_ReleaseNotes_v.1.1.pdf"
   ]
  ]
 },
 {
  "id": "codec",
  "n": "Other Dante AV types do not match",
  "who": "maker",
  "now": "design",
  "what": "Dante AV Ultra, Dante AV-H and Dante AV-A signals do not work together.",
  "src": [
   [
    "AJA, Dante AV 4K-T and 4K-R 1.1 release notes",
    "https://www.aja.com/support/item-download/9506/Dante_AV_4K-T-R_ReleaseNotes_v.1.1.pdf"
   ]
  ]
 },
 {
  "id": "eth",
  "n": "Second network port is not a backup",
  "who": "maker",
  "now": "design",
  "ver": "Note in the 1.0 list",
  "what": "AJA says never to connect it to the switch of the first port.",
  "src": [
   [
    "AJA, Dante AV 4K-T and 4K-R 1.1 release notes",
    "https://www.aja.com/support/item-download/9506/Dante_AV_4K-T-R_ReleaseNotes_v.1.1.pdf"
   ]
  ]
 }
]});

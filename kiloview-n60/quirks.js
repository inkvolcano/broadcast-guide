/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "conf",
  "n": "Settings lost or web page frozen",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 2.03.0006 (N60) and 2.03.0007 (N50)",
  "what": "Kiloview lists an occasional loss of the configuration, a memory leak, and a freeze when switching decode sources.",
  "fix": "Update to that version or later.",
  "src": [
   [
    "Kiloview, N60 firmware 2.03.0006",
    "https://kiloview.com/en/support/download/n60-firmware-downloadlatest-1"
   ],
   [
    "Kiloview, N50 firmware 2.03.0007",
    "https://www.kiloview.com/en/support/download/n50-firmware-downloadlatest-3"
   ]
  ]
 },
 {
  "id": "card",
  "n": "Recording cannot be played",
  "who": "maker",
  "now": "open",
  "ver": "Note with 2.03",
  "what": "A restart or removing the card during a recording makes the file unplayable.",
  "fix": "Stop the recording first.",
  "src": [
   [
    "Kiloview, N60 firmware 2.03.0006",
    "https://kiloview.com/en/support/download/n60-firmware-downloadlatest-1"
   ],
   [
    "Kiloview, N50 firmware 2.03.0007",
    "https://www.kiloview.com/en/support/download/n50-firmware-downloadlatest-3"
   ]
  ]
 },
 {
  "id": "name",
  "n": "Recording fails with equal names",
  "who": "maker",
  "now": "open",
  "ver": "Note with 2.03",
  "what": "This happens when an HB and an HX channel have the same name.",
  "fix": "Give every channel its own name.",
  "src": [
   [
    "Kiloview, N60 firmware 2.03.0006",
    "https://kiloview.com/en/support/download/n60-firmware-downloadlatest-1"
   ],
   [
    "Kiloview, N50 firmware 2.03.0007",
    "https://www.kiloview.com/en/support/download/n50-firmware-downloadlatest-3"
   ]
  ]
 },
 {
  "id": "list",
  "n": "Decoder keeps an old source list",
  "who": "maker",
  "now": "open",
  "ver": "Note with 2.03",
  "what": "After an NDI source restarts, the list is not up to date.",
  "fix": "Refresh the list.",
  "src": [
   [
    "Kiloview, N60 firmware 2.03.0006",
    "https://kiloview.com/en/support/download/n60-firmware-downloadlatest-1"
   ],
   [
    "Kiloview, N50 firmware 2.03.0007",
    "https://www.kiloview.com/en/support/download/n50-firmware-downloadlatest-3"
   ]
  ]
 },
 {
  "id": "black",
  "n": "About 3 seconds of black",
  "m": [
   "n50"
  ],
  "who": "maker",
  "now": "open",
  "ver": "Note with 2.03.0007",
  "what": "The encoder output goes black when the resolution of the source changes.",
  "src": [
   [
    "Kiloview, N50 firmware 2.03.0007",
    "https://www.kiloview.com/en/support/download/n50-firmware-downloadlatest-3"
   ]
  ]
 }
]});

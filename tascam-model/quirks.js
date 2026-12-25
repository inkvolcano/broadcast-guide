/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "mix",
  "n": "USB STEREO MIX sends wrong sound",
  "m": [
   "12"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.23",
  "what": "In V1.22 the output did not reach the computer correctly in this mode.",
  "fix": "Update to V1.23 or later.",
  "src": [
   [
    "TASCAM, Model 12 firmware notes",
    "https://tascam.jp/downloads/products/tascam/model_12/e_model12_rn_vl.txt"
   ]
  ]
 },
 {
  "id": "mix24",
  "n": "USB STEREO MIX sends wrong sound",
  "m": [
   "24"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.63",
  "what": "In V1.62 the output did not reach the computer correctly in this mode.",
  "fix": "Update to V1.63 or later.",
  "src": [
   [
    "TASCAM, Model 24 firmware notes",
    "https://tascam.jp/downloads/products/tascam/model_24/e_model24_rn_vk.txt"
   ]
  ]
 },
 {
  "id": "boost",
  "n": "Gain boost missing on USB",
  "m": [
   "12"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.41",
  "what": "It was not applied to channels 1 to 8 of the USB outputs.",
  "fix": "Update to V1.41 or later.",
  "src": [
   [
    "TASCAM, Model 12 firmware notes",
    "https://tascam.jp/downloads/products/tascam/model_12/e_model12_rn_vl.txt"
   ]
  ]
 },
 {
  "id": "fx",
  "n": "FX output plug blocks the menu",
  "m": [
   "16"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.32",
  "what": "Plugging something into the FX output after the start disabled the screen menus.",
  "fix": "Update to V1.32 or later.",
  "src": [
   [
    "TASCAM, Model 16 firmware notes",
    "https://tascam.jp/downloads/products/tascam/model_16/e_model16_rn_vh.txt"
   ]
  ]
 },
 {
  "id": "freeze16",
  "n": "Freezes at the start screen",
  "m": [
   "16"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.11",
  "what": "On rare occasions it stayed on the text \"Model 16\".",
  "fix": "Update to V1.11 or later.",
  "src": [
   [
    "TASCAM, Model 16 firmware notes",
    "https://tascam.jp/downloads/products/tascam/model_16/e_model16_rn_vh.txt"
   ]
  ]
 },
 {
  "id": "freeze24",
  "n": "Freezes at the start screen",
  "m": [
   "24"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.41",
  "what": "On rare occasions it stayed on the text \"Model 24\".",
  "fix": "Update to V1.41 or later.",
  "src": [
   [
    "TASCAM, Model 24 firmware notes",
    "https://tascam.jp/downloads/products/tascam/model_24/e_model24_rn_vk.txt"
   ]
  ]
 },
 {
  "id": "ro",
  "n": "Recorded files are read-only",
  "who": "maker",
  "now": "design",
  "ver": "From V1.01 (Model 12), V1.30 (Model 16) and V1.60 (Model 24)",
  "what": "TASCAM makes the WAV files read-only, so that a DAW cannot change them. Older firmware cannot load songs that were made with these versions.",
  "src": [
   [
    "TASCAM, Model 12 firmware notes",
    "https://tascam.jp/downloads/products/tascam/model_12/e_model12_rn_vl.txt"
   ],
   [
    "TASCAM, Model 16 firmware notes",
    "https://tascam.jp/downloads/products/tascam/model_16/e_model16_rn_vh.txt"
   ],
   [
    "TASCAM, Model 24 firmware notes",
    "https://tascam.jp/downloads/products/tascam/model_24/e_model24_rn_vk.txt"
   ]
  ]
 }
]});

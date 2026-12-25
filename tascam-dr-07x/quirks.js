/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "auto",
  "n": "AUTO LEVEL reacts late over USB",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.14 (3 Sep 2021)",
  "what": "As a USB audio interface, the recorder was slow to adapt to the level of some sounds.",
  "fix": "Update to V1.14 (3 Sep 2021) or later.",
  "src": [
   [
    "TASCAM, DR-07X firmware notes",
    "https://cf.tascam.jp/wp-content/uploads/downloads/products/tascam/dr-07x/e_dr-07x_rn_vf.txt"
   ]
  ]
 },
 {
  "id": "time",
  "n": "Remaining time wrong in mono",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.13 (11 Jun 2021)",
  "what": "The remaining recording time did not double when you chose mono.",
  "fix": "Update to V1.13 (11 Jun 2021) or later.",
  "src": [
   [
    "TASCAM, DR-07X firmware notes",
    "https://cf.tascam.jp/wp-content/uploads/downloads/products/tascam/dr-07x/e_dr-07x_rn_vf.txt"
   ]
  ]
 },
 {
  "id": "noise",
  "n": "Noise at the first playback",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.12",
  "what": "This happened when the power went off while playback was paused.",
  "fix": "Update to V1.12 or later.",
  "src": [
   [
    "TASCAM, DR-07X firmware notes",
    "https://cf.tascam.jp/wp-content/uploads/downloads/products/tascam/dr-07x/e_dr-07x_rn_vf.txt"
   ]
  ]
 },
 {
  "id": "input",
  "n": "USB input goes silent",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.11",
  "what": "Sound stopped after you changed the low cut or, with an external microphone, the mic power.",
  "fix": "Update to V1.11 or later.",
  "src": [
   [
    "TASCAM, DR-07X firmware notes",
    "https://cf.tascam.jp/wp-content/uploads/downloads/products/tascam/dr-07x/e_dr-07x_rn_vf.txt"
   ]
  ]
 }
]});

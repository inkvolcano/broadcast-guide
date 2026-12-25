/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "div",
  "n": "Receiver stays on one antenna",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.6.1",
  "what": "After an auto scan it could stop switching between its two antennas. A restart helped.",
  "fix": "Update to firmware 1.6.1 or later.",
  "src": [
   [
    "Sennheiser, EW-D firmware notes 2.0",
    "https://www.sennheiser.com/globalassets/digizuite/48079-en-ew-d-firmware-release-notes-v2.0-en.pdf"
   ]
  ]
 },
 {
  "id": "disp",
  "n": "Display option lost after a restart",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.6.1",
  "what": "The receiver did not keep the chosen option.",
  "fix": "Update to firmware 1.6.1 or later.",
  "src": [
   [
    "Sennheiser, EW-D firmware notes 2.0",
    "https://www.sennheiser.com/globalassets/digizuite/48079-en-ew-d-firmware-release-notes-v2.0-en.pdf"
   ]
  ]
 },
 {
  "id": "batt",
  "n": "Two different low battery warnings",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in firmware 1.6.1",
  "what": "The app and the receiver do not show a low battery in the same way.",
  "src": [
   [
    "Sennheiser, EW-D firmware notes 2.0",
    "https://www.sennheiser.com/globalassets/digizuite/48079-en-ew-d-firmware-release-notes-v2.0-en.pdf"
   ]
  ]
 }
]});

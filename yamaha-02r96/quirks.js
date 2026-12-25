/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'24 Dec 2026',items:[
 {
  "id": "ae96",
  "n": "MY8-AE96 card: noise on other channels",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 2.40",
  "what": "When one input lost its sync, noise came on another.",
  "fix": "Update to firmware 2.40 or later.",
  "src": [
   [
    "Yamaha, 02R96V2 firmware 2.40-2",
    "https://usa.yamaha.com/support/updates/62566-en.html"
   ]
  ]
 },
 {
  "id": "madi",
  "n": "MY16MADI64 card misread",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 2.30",
  "what": "Versions 2.23 and 2.24 took this AudioService card for another card.",
  "fix": "Update to firmware 2.30 or later.",
  "src": [
   [
    "Yamaha, 02R96V2 firmware 2.30",
    "https://usa.yamaha.com/support/updates/46871-en.html"
   ]
  ]
 },
 {
  "id": "batt",
  "n": "Does not start after a dead battery",
  "who": "single",
  "now": "open",
  "ver": "December 2022",
  "what": "After a new internal battery the mixer hung at the message about fader calibration.",
  "fix": "No fix was found. Replies suggest loading the firmware again.",
  "src": [
   [
    "Yamaha Musicians forum, December 2022",
    "https://yamahamusicians.com/forum/viewtopic.php?p=108381"
   ]
  ]
 }
]});

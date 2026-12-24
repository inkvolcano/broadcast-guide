/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({
 "checked": "23 Dec 2026",
 "items": [
  {
   "id": "phase",
   "n": "MY8-ADDA96 card: channels one sample apart",
   "who": "maker",
   "now": "fixed",
   "ver": "Before firmware 2.41",
   "what": "Odd and even inputs could shift by one sample after a change of word clock.",
   "src": [
    [
     "Yamaha, DM1000V2 firmware 2.41-3",
     "https://usa.yamaha.com/support/updates/dm1000v2-firm-mac.html"
    ]
   ],
   "fix": "Update to firmware 2.41 or later."
  },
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
     "Yamaha, DM1000V2 firmware history (Japanese)",
     "https://usa.yamaha.com/files/download/other_assets/5/1195385/previous_dm1000v2_firmware_version_information_ja.pdf"
    ]
   ]
  },
  {
   "id": "card",
   "n": "Does not start with some cards",
   "who": "maker",
   "now": "fixed",
   "ver": "Before firmware 2.24",
   "what": "The mixer sometimes misread a card and reported too much current.",
   "fix": "Update to firmware 2.24 or later.",
   "src": [
    [
     "Yamaha, DM1000V2 firmware history (Japanese)",
     "https://usa.yamaha.com/files/download/other_assets/5/1195385/previous_dm1000v2_firmware_version_information_ja.pdf"
    ]
   ]
  },
  {
   "id": "safe",
   "n": "Group assignments change despite Recall Safe",
   "who": "maker",
   "now": "fixed",
   "ver": "Before firmware 2.23",
   "what": "It happened when a recalled scene had other groups than the current one.",
   "fix": "Update to firmware 2.23 or later.",
   "src": [
    [
     "Yamaha, DM1000V2 firmware history (Japanese)",
     "https://usa.yamaha.com/files/download/other_assets/5/1195385/previous_dm1000v2_firmware_version_information_ja.pdf"
    ]
   ]
  }
 ]
});

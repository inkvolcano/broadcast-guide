/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({
 "checked": "23 Dec 2026",
 "items": [
  {
   "id": "phase",
   "n": "MY8-ADDA96 card: channels one sample apart",
   "who": "maker",
   "now": "fixed",
   "ver": "Before firmware 2.42",
   "what": "Odd and even inputs could shift by one sample after a change of word clock.",
   "src": [
    [
     "Yamaha, 01V96V2 firmware 2.42-2",
     "https://usa.yamaha.com/support/updates/63706-en.html"
    ]
   ],
   "fix": "Update to firmware 2.42 or later."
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
     "Yamaha, 01V96V2 firmware 2.40",
     "https://usa.yamaha.com/support/updates/46904-en.html"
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
     "Yamaha, 01V96V2 firmware 2.24",
     "https://usa.yamaha.com/support/updates/46898-en.html"
    ]
   ]
  },
  {
   "id": "usb",
   "n": "Computer does not see the mixer",
   "who": "single",
   "now": "fixed",
   "ver": "Mac and Windows",
   "what": "The user could not connect over USB or update the firmware.",
   "fix": "Installing the USB-MIDI driver of Yamaha first solved it.",
   "src": [
    [
     "GroupDIY forum",
     "https://groupdiy.com/threads/73234"
    ]
   ]
  },
  {
   "id": "noise",
   "n": "Noise and hum at power on",
   "who": "several",
   "now": "open",
   "ver": "Older units",
   "what": "The noise sometimes went away when the mixer was warm. Repairers suspect old capacitors in the power section.",
   "fix": "One user solved it on a similar mixer with new capacitors.",
   "src": [
    [
     "GroupDIY forum",
     "https://groupdiy.com/threads/yamaha-01v96.85662"
    ]
   ]
  }
 ]
});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "boost",
  "n": "Antenna settings are lost",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.2.0",
  "what": "The booster feed and the loop-through attenuator settings were lost when the unit was unplugged in standby.",
  "fix": "Update to firmware 1.2.0 or later.",
  "src": [
   [
    "Sennheiser, Digital 6000 release notes 3.2.1",
    "https://www.sennheiser.com/globalassets/digizuite/41256-en-rn_1110_v3.2.1_digital_6000_firmware_update_en.pdf"
   ]
  ]
 },
 {
  "id": "crash",
  "n": "Possible crash on the network",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.2.0",
  "what": "It could happen when the network link changed under heavy traffic.",
  "fix": "Update to firmware 1.2.0 or later.",
  "src": [
   [
    "Sennheiser, Digital 6000 release notes 3.2.1",
    "https://www.sennheiser.com/globalassets/digizuite/41256-en-rn_1110_v3.2.1_digital_6000_firmware_update_en.pdf"
   ]
  ]
 },
 {
  "id": "refl",
  "n": "Weak reception with strong reflections",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 3.1.1",
  "what": "Sennheiser improved reception in venues with extreme reflections.",
  "fix": "Update to firmware 3.1.1 or later.",
  "src": [
   [
    "Sennheiser, Digital 6000 release notes 3.2.1",
    "https://www.sennheiser.com/globalassets/digizuite/41256-en-rn_1110_v3.2.1_digital_6000_firmware_update_en.pdf"
   ]
  ]
 },
 {
  "id": "wclk",
  "n": "Wordclock change stops the Dante output",
  "m": [
   "dante"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.2.0",
  "what": "The Dante output was disabled by changes of the wordclock.",
  "fix": "Update to firmware 1.2.0 or later.",
  "src": [
   [
    "Sennheiser, Digital 6000 release notes 3.2.1",
    "https://www.sennheiser.com/globalassets/digizuite/41256-en-rn_1110_v3.2.1_digital_6000_firmware_update_en.pdf"
   ]
  ]
 },
 {
  "id": "dip",
  "n": "Dante address does not update",
  "m": [
   "dante"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.2.0",
  "what": "The display kept the old address after a change.",
  "fix": "Update to firmware 1.2.0 or later.",
  "src": [
   [
    "Sennheiser, Digital 6000 release notes 3.2.1",
    "https://www.sennheiser.com/globalassets/digizuite/41256-en-rn_1110_v3.2.1_digital_6000_firmware_update_en.pdf"
   ]
  ]
 }
]});

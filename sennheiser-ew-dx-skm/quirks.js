/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "mute",
  "n": "Transmitter mutes by itself",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 4.0",
  "what": "After a restart of an EM 4 Dante with a CHG 70N charger, a transmitter on channel 3 or 4 could be muted.",
  "fix": "Update to firmware 4.0 or later.",
  "src": [
   [
    "Sennheiser, EW-DX firmware notes 4.1.1",
    "https://www.sennheiser.com.cn/globalassets/digizuite/49204-en-ew-dx_firmware_release_notes_v4.0.0_en.pdf"
   ]
  ]
 },
 {
  "id": "emu",
  "n": "Gets the cable setting of a bodypack",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.2.13",
  "what": "The cable emulation meant for an SK was also sent to the SKM.",
  "fix": "Update to firmware 1.2.13 or later.",
  "src": [
   [
    "Sennheiser, EW-DX firmware notes 4.1.1",
    "https://www.sennheiser.com.cn/globalassets/digizuite/49204-en-ew-dx_firmware_release_notes_v4.0.0_en.pdf"
   ]
  ]
 }
]});

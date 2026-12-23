/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "noise",
  "n": "Feedback noise for two seconds at start",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 2.02",
  "what": "This could come from an output, depending on the YDIF patch.",
  "fix": "Update to firmware 2.02 or later.",
  "src": [
   [
    "Yamaha, MTX-MRX Editor 2.0.2 and firmware 2.02",
    "https://usa.yamaha.com/support/updates/mtx_mrx_edit_202_firm_202_win.html"
   ]
  ]
 },
 {
  "id": "restart",
  "n": "Does not restart after an update",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in firmware 1.11",
  "what": "The update shows \"Complete\" but the device may not restart by itself.",
  "fix": "Turn it off and on again.",
  "src": [
   [
    "Yamaha, firmware 1.11",
    "https://usa.yamaha.com/support/updates/60154-en.html"
   ]
  ]
 },
 {
  "id": "alert",
  "n": "Alerts 2 and 7 after a double start",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.11",
  "what": "This came up when starting two or more times with DIP switches 7 and 8 on INITIALIZE.",
  "fix": "Update to firmware 1.11 or later.",
  "src": [
   [
    "Yamaha, firmware 1.11",
    "https://usa.yamaha.com/support/updates/60154-en.html"
   ]
  ]
 },
 {
  "id": "same",
  "n": "New version number without a change",
  "who": "maker",
  "now": "design",
  "ver": "Firmware 3.20, 3.30 and 4.10",
  "what": "Yamaha says that nothing changed for these two devices. The number only follows the other MTX devices.",
  "src": [
   [
    "Yamaha, firmware 3.30",
    "https://usa.yamaha.com/support/updates/mtx_mrx_edit_v330_firm_v330.html"
   ],
   [
    "Yamaha, firmware 4.10",
    "https://usa.yamaha.com/support/updates/mtx-mrx-edit-v401-firm-v410.html"
   ]
  ]
 }
]});

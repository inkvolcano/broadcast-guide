/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "rollback",
  "n": "No way back to old firmware",
  "who": "maker",
  "now": "design",
  "ver": "From 2.00",
  "what": "After an update to 2.00 or later you cannot go back to a version older than 1.05.",
  "fix": "Think about this before you update.",
  "src": [
   [
    "Yamaha, Rio3224-D3 firmware 1.05 page",
    "https://usa.yamaha.com/support/updates/rio3224-d3_firm_v105.html"
   ]
  ]
 },
 {
  "id": "remote",
  "n": "Some units could not be controlled",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 1.04",
  "what": "This happened in systems with several Rio-D2 or Rio-D3 units.",
  "fix": "Update to 1.04 or later. Yamaha also asks for 1.90 or later on the Rio-D2.",
  "src": [
   [
    "Yamaha, Rio3224-D3 firmware 1.05 page",
    "https://usa.yamaha.com/support/updates/rio3224-d3_firm_v105.html"
   ]
  ]
 },
 {
  "id": "ptp",
  "n": "Sound muted with some network switches",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 1.03",
  "what": "With IGMP snooping on, the unit could become clock leader by mistake and lose sync with the others.",
  "fix": "Update to 1.03 or later.",
  "src": [
   [
    "Yamaha, Rio3224-D3 firmware 1.05 page",
    "https://usa.yamaha.com/support/updates/rio3224-d3_firm_v105.html"
   ]
  ]
 },
 {
  "id": "ha",
  "n": "HA control from RIVAGE PM did not always work",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 1.02",
  "what": "The preamps could not be controlled correctly from the console.",
  "fix": "Update to 1.02 or later.",
  "src": [
   [
    "Yamaha, Rio3224-D3 firmware 1.05 page",
    "https://usa.yamaha.com/support/updates/rio3224-d3_firm_v105.html"
   ]
  ]
 },
 {
  "id": "gain",
  "n": "AES/EBU output gain lost after a restart",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 1.02",
  "what": "The gain went back to its default value.",
  "fix": "Update to 1.02 or later.",
  "src": [
   [
    "Yamaha, Rio3224-D3 firmware 1.05 page",
    "https://usa.yamaha.com/support/updates/rio3224-d3_firm_v105.html"
   ]
  ]
 },
 {
  "id": "phantom",
  "n": "+48V Active control did not always work",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 1.01",
  "what": "Yamaha gives no more detail.",
  "fix": "Update to 1.01 or later.",
  "src": [
   [
    "Yamaha, Rio3224-D3 firmware 1.05 page",
    "https://usa.yamaha.com/support/updates/rio3224-d3_firm_v105.html"
   ]
  ]
 }
]});

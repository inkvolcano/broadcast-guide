/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'24 Dec 2026',items:[
 {
  "id": "adat",
  "n": "No SINGLE mode over ADAT at 88.2 and 96 kHz",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.02",
  "what": "You could not choose it for sending or receiving.",
  "fix": "Update to firmware 1.02 or later.",
  "src": [
   [
    "Yamaha, 01V96i firmware 1.02-2",
    "https://usa.yamaha.com/support/updates/01v96i-firm-mac.html"
   ]
  ]
 },
 {
  "id": "nrpn",
  "n": "Ignores MIDI NRPN commands",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.02",
  "what": "These control messages were not received.",
  "fix": "Update to firmware 1.02 or later.",
  "src": [
   [
    "Yamaha, 01V96i firmware 1.02-2",
    "https://usa.yamaha.com/support/updates/01v96i-firm-mac.html"
   ]
  ]
 }
]});

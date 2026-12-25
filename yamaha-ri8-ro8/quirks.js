/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'24 Dec 2026',items:[
 {
  "id": "tcp",
  "n": "Disturbs other network devices",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 5.80",
  "what": "It was rare, with a DHCP server, when those devices restarted.",
  "fix": "Update to firmware 5.80 or later.",
  "src": [
   [
    "Yamaha, Ri8-D firmware 5.80",
    "https://usa.yamaha.com/support/updates/ri8-d-firm.html"
   ]
  ]
 },
 {
  "id": "dhcp",
  "n": "R Remote cannot reach the unit",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 3.11",
  "what": "It happened now and then with a DHCP server.",
  "fix": "Update to firmware 3.11 or later.",
  "src": [
   [
    "Yamaha, R series firmware history",
    "https://usa.yamaha.com/files/download/other_assets/5/1185865/previous_r_series_firmware_version_information.pdf"
   ]
  ]
 },
 {
  "id": "down",
  "n": "Going back to older firmware can fail",
  "who": "maker",
  "now": "open",
  "ver": "From 5.80 to 5.70 or older",
  "what": "After use in Dante Domain Manager, the Dante module may stop working well.",
  "fix": "Enroll it again and restart, or initialize the unit.",
  "src": [
   [
    "Yamaha, Ri8-D firmware 5.80",
    "https://usa.yamaha.com/support/updates/ri8-d-firm.html"
   ]
  ]
 },
 {
  "id": "mism",
  "n": "TF console shows Dante Version Mismatch",
  "who": "maker",
  "now": "open",
  "ver": "Firmware 4.50 to 5.80",
  "what": "It shows for a few seconds with an NY64-D card. Sound and preamp control work.",
  "src": [
   [
    "Yamaha, Ri8-D firmware 5.80",
    "https://usa.yamaha.com/support/updates/ri8-d-firm.html"
   ]
  ]
 }
]});

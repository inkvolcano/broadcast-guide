/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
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
    "Yamaha, Rio firmware history",
    "https://usa.yamaha.com/files/download/other_assets/1/1185861/previous_rio_firmware_version_information.pdf"
   ]
  ]
 },
 {
  "id": "blink",
  "n": "Preamp control lost and all lights blink",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 3.00",
  "what": "The Dante module sometimes failed, which was rare.",
  "fix": "Update to firmware 3.00 or later.",
  "src": [
   [
    "Yamaha, Rio firmware history",
    "https://usa.yamaha.com/files/download/other_assets/1/1185861/previous_rio_firmware_version_information.pdf"
   ]
  ]
 },
 {
  "id": "cut",
  "n": "Gain can change after a short power cut",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.70",
  "what": "Remote control of the preamps could also stop.",
  "fix": "Update to firmware 1.70 or later.",
  "src": [
   [
    "Yamaha, Rio firmware history",
    "https://usa.yamaha.com/files/download/other_assets/1/1185861/previous_rio_firmware_version_information.pdf"
   ]
  ]
 },
 {
  "id": "mism",
  "n": "TF console shows Dante Version Mismatch",
  "who": "maker",
  "now": "open",
  "ver": "Firmware 4.50 to 5.70",
  "what": "It shows for a few seconds with an NY64-D card. Sound and preamp control work.",
  "src": [
   [
    "Yamaha, Rio firmware history",
    "https://usa.yamaha.com/files/download/other_assets/1/1185861/previous_rio_firmware_version_information.pdf"
   ]
  ]
 },
 {
  "id": "patch",
  "n": "Changing NATIVE to AD8HR clears the patch",
  "who": "maker",
  "now": "design",
  "ver": "All versions",
  "what": "The device label also goes back to its default.",
  "src": [
   [
    "Yamaha, Rio firmware history",
    "https://usa.yamaha.com/files/download/other_assets/1/1185861/previous_rio_firmware_version_information.pdf"
   ]
  ]
 }
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "rio",
  "n": "Dante input patch can disappear at power-on",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in 7.20",
  "what": "With Rio units in the system, the patch may be gone. The current HA gain may then also be sent to the Dante units.",
  "fix": "Turn on the Rio units before the RIVAGE PM system.",
  "src": [
   [
    "Yamaha, RIVAGE PM firmware 7.20 page",
    "https://usa.yamaha.com/support/updates/rivage-pm-firm.html"
   ]
  ]
 },
 {
  "id": "discover",
  "n": "Rio stays on \"Discovering\"",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in 7.20",
  "what": "This happens after you load a file from RIVAGE PM Editor that contains a Rio. HA gain still works.",
  "fix": "Turn the Rio off and on.",
  "src": [
   [
    "Yamaha, RIVAGE PM firmware 7.20 page",
    "https://usa.yamaha.com/support/updates/rivage-pm-firm.html"
   ]
  ]
 },
 {
  "id": "adm",
  "n": "ADM-OSC may not connect",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in 7.20",
  "what": "The console may not reach the immersive sound device. Yamaha promises a fix in a later version.",
  "src": [
   [
    "Yamaha, RIVAGE PM firmware 7.20 page",
    "https://usa.yamaha.com/support/updates/rivage-pm-firm.html"
   ]
  ]
 },
 {
  "id": "rec",
  "n": "No sound from REC OUT",
  "who": "maker",
  "now": "fixed",
  "ver": "7.10",
  "what": "The output set in the Recording Patch screen was silent.",
  "fix": "Update to 7.20.",
  "src": [
   [
    "Yamaha, RIVAGE PM firmware 7.20 page",
    "https://usa.yamaha.com/support/updates/rivage-pm-firm.html"
   ]
  ]
 },
 {
  "id": "aes",
  "m": ["r5"],
  "n": "AES/EBU did not work on some CS-R5 units",
  "who": "maker",
  "now": "fixed",
  "ver": "7.10, model number ending in A or B",
  "what": "The AES/EBU inputs and outputs could not be used.",
  "fix": "Update to 7.20.",
  "src": [
   [
    "Yamaha, RIVAGE PM firmware 7.20 page",
    "https://usa.yamaha.com/support/updates/rivage-pm-firm.html"
   ]
  ]
 },
 {
  "id": "paste",
  "n": "Pressing PASTE quickly can stop the software",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in 7.00",
  "what": "In very rare cases the message \"Software exception detected!\" appears.",
  "fix": "Reset the control surface with the switch at the back.",
  "src": [
   [
    "Yamaha, RIVAGE PM firmware 7.00 page",
    "https://usa.yamaha.com/support/updates/rivage_pm_firm_v700.html"
   ]
  ]
 },
 {
  "id": "home",
  "m": ["r3"],
  "n": "HOME key on the CS-R3 could force a restart",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 6.01",
  "what": "With no bookmark on the key, the selected channel was lost and the system could restart.",
  "fix": "Update to 6.01 or later.",
  "src": [
   [
    "Yamaha, RIVAGE PM firmware 6.01 page",
    "https://usa.yamaha.com/support/updates/rivage-pm-firm-v601.html"
   ]
  ]
 },
 {
  "id": "touch",
  "m": ["r5"],
  "n": "CS-R5 touch panels do not respond after an update",
  "who": "maker",
  "now": "design",
  "ver": "Update from 4.00",
  "what": "This can happen when the update has finished.",
  "fix": "Turn the power off and on, without the normal shutdown.",
  "src": [
   [
    "Yamaha, RIVAGE PM firmware 7.20 page",
    "https://usa.yamaha.com/support/updates/rivage-pm-firm.html"
   ]
  ]
 }
]});

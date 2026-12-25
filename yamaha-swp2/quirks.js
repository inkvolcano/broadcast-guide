/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "lldp",
  "n": "Restarts by itself",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V2.03.18",
  "what": "This happened after an invalid LLDP frame came in.",
  "fix": "Update to V2.03.18 or later.",
  "src": [
   [
    "Yamaha, SWP2 firmware V2.03.18 notes",
    "https://usa.yamaha.com/support/updates/swp2_firm_v20318.html"
   ]
  ]
 },
 {
  "id": "clock",
  "n": "Unstable after the time is corrected",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V2.03.18",
  "what": "This was for some functions, for example after an NTP correction.",
  "fix": "Update to V2.03.18 or later.",
  "src": [
   [
    "Yamaha, SWP2 firmware V2.03.18 notes",
    "https://usa.yamaha.com/support/updates/swp2_firm_v20318.html"
   ]
  ]
 },
 {
  "id": "half",
  "n": "Port stops sending",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V2.03.18",
  "what": "This was sometimes, in half-duplex mode.",
  "fix": "Update to V2.03.18 or later.",
  "src": [
   [
    "Yamaha, SWP2 firmware V2.03.18 notes",
    "https://usa.yamaha.com/support/updates/swp2_firm_v20318.html"
   ]
  ]
 },
 {
  "id": "opt",
  "n": "Error with Dante optimization",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V2.03.18",
  "what": "This was in the web page, when a VLAN had frame transmission turned off.",
  "fix": "Update to V2.03.18 or later.",
  "src": [
   [
    "Yamaha, SWP2 firmware V2.03.18 notes",
    "https://usa.yamaha.com/support/updates/swp2_firm_v20318.html"
   ]
  ]
 },
 {
  "id": "auth",
  "n": "Device not reachable after you move it",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V2.03.20",
  "what": "This was with port authentication on, when the link did not go down.",
  "fix": "Update to V2.03.20 or later.",
  "src": [
   [
    "Yamaha, SWP2 firmware V2.03.20 notes",
    "https://usa.yamaha.com/support/updates/swp2_firm_v20320.html"
   ]
  ]
 }
]});

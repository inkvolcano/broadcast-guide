/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "leak",
  "n": "Memory slowly fills up",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V2.01.11",
  "what": "This happened when some ports went up or down.",
  "fix": "Update to V2.01.11 or later.",
  "src": [
   [
    "Yamaha, SWP1 firmware V2.01.11 notes",
    "https://usa.yamaha.com/support/updates/swp1-firm.html"
   ]
  ]
 },
 {
  "id": "priv",
  "n": "Administrator password not accepted",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V2.01.11",
  "what": "This was in the command line, after the password was encrypted.",
  "fix": "Update to V2.01.11 or later.",
  "src": [
   [
    "Yamaha, SWP1 firmware V2.01.11 notes",
    "https://usa.yamaha.com/support/updates/swp1-firm.html"
   ]
  ]
 },
 {
  "id": "hash",
  "n": "No login with # in the password",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 2.01.10",
  "what": "This was for the web page, after a restart.",
  "fix": "Update to 2.01.10 or later.",
  "src": [
   [
    "Yamaha, SWP1 firmware 2.01.10 notes",
    "https://usa.yamaha.com/support/updates/swp1-firm-v20110.html"
   ]
  ]
 },
 {
  "id": "qos",
  "n": "Packets not put in the right order of priority",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 2.01.09",
  "what": "This is the QoS function.",
  "fix": "Update to 2.01.09 or later.",
  "src": [
   [
    "Yamaha, SWP1 firmware 2.01.09 notes",
    "https://europe.yamaha.com/en/support/updates/swp1-firm-v20109.html"
   ]
  ]
 },
 {
  "id": "mc",
  "n": "Dante devices may not find each other",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 2.01.07",
  "what": "Multicast could stop between switches after a change of the VLAN preset with IGMP snooping on.",
  "fix": "Update to 2.01.07 or later.",
  "src": [
   [
    "Yamaha, SWP1 firmware 2.01.07 notes",
    "https://europe.yamaha.com/en/support/updates/swp1-firm20107.html"
   ]
  ]
 }
]});

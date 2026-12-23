/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "remote",
  "n": "Some boxes cannot be controlled",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.90",
  "what": "This happened in systems with several Rio-D2 or Rio-D3 boxes. Rio-D3 boxes need version 1.04 or later.",
  "fix": "Update to V1.90 or later.",
  "src": [
   [
    "Yamaha, Rio3224-D2 firmware V1.90 notes",
    "https://usa.yamaha.com/support/updates/rio3224-d2_firm_v190.html"
   ]
  ]
 },
 {
  "id": "gain",
  "n": "Preamp gain not set correctly",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.82",
  "what": "HA GAIN was not always right after loading a console file or starting the system.",
  "fix": "Update to V1.82 or later.",
  "src": [
   [
    "Yamaha, Rio3224-D2 firmware V1.90 notes",
    "https://usa.yamaha.com/support/updates/rio3224-d2_firm_v190.html"
   ]
  ]
 },
 {
  "id": "tcp",
  "n": "Disturbs other network devices",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.83",
  "what": "In rare cases, with a DHCP server, the box disturbed the connections of other devices when these restarted.",
  "fix": "Update to V1.83 or later.",
  "src": [
   [
    "Yamaha, Rio3224-D2 firmware V1.90 notes",
    "https://usa.yamaha.com/support/updates/rio3224-d2_firm_v190.html"
   ]
  ]
 },
 {
  "id": "both",
  "n": "Inputs 17 to 32 back to default",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.81",
  "what": "In rare cases the preamp settings of a Rio3224-D2 were lost when it started together with a Rio1608-D2.",
  "fix": "Update to V1.81 or later.",
  "src": [
   [
    "Yamaha, Rio3224-D2 firmware V1.90 notes",
    "https://usa.yamaha.com/support/updates/rio3224-d2_firm_v190.html"
   ]
  ]
 },
 {
  "id": "days",
  "n": "Display stays off after 40 days",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.80",
  "what": "The display went off after 40 days or more without a break, and did not come back.",
  "fix": "Update to V1.80 or later.",
  "src": [
   [
    "Yamaha, Rio3224-D2 firmware V1.90 notes",
    "https://usa.yamaha.com/support/updates/rio3224-d2_firm_v190.html"
   ]
  ]
 },
 {
  "id": "partsa",
  "n": "Units marked \"A\" cannot go back to old firmware",
  "who": "maker",
  "now": "design",
  "ver": "Since V1.80",
  "what": "Boxes with an A after the model number have changed parts. They cannot run versions before V1.80, and their delay differs: 18 samples more on input, 1 on output.",
  "src": [
   [
    "Yamaha, Rio3224-D2 firmware V1.90 notes",
    "https://usa.yamaha.com/support/updates/rio3224-d2_firm_v190.html"
   ]
  ]
 },
 {
  "id": "down",
  "n": "Going back to V1.82 can block the Dante module",
  "who": "maker",
  "now": "open",
  "ver": "From V1.83 or later, with Dante Domain Manager",
  "what": "The Dante module may stop working and can then not be controlled.",
  "fix": "Enroll the device again and restart it, or reset it.",
  "src": [
   [
    "Yamaha, Rio3224-D2 firmware V1.90 notes",
    "https://usa.yamaha.com/support/updates/rio3224-d2_firm_v190.html"
   ]
  ]
 }
]});

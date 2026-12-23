/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "ddm",
  "n": "Dante module can fail after going back to old firmware",
  "who": "maker",
  "now": "open",
  "ver": "From V5.80 or later to V5.70 or earlier",
  "what": "This can happen when the rack was enrolled in Dante Domain Manager.",
  "fix": "Enroll it again and restart it, or initialize it.",
  "src": [
   [
    "Yamaha, RSio64-D firmware V5.85",
    "https://usa.yamaha.com/support/updates/rsio64-d-firm.html"
   ]
  ]
 },
 {
  "id": "tcp",
  "n": "Disturbed other devices on the network",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 5.80",
  "what": "This rare fault came up with a DHCP server after devices were restarted.",
  "fix": "Update to 5.80 or later.",
  "src": [
   [
    "Yamaha, RSio64-D firmware V5.80",
    "https://usa.yamaha.com/support/updates/rsio64-d-firm-v580.html"
   ]
  ]
 },
 {
  "id": "static",
  "n": "Wrong fixed IP address",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 3.10",
  "what": "With STATIC IP (MANUAL) picked, the rack did not get the right address.",
  "fix": "Update to 3.10 or later.",
  "src": [
   [
    "Yamaha, RSio64-D firmware V3.10",
    "https://usa.yamaha.com/support/updates/rsio64-d-firm310.html"
   ]
  ]
 },
 {
  "id": "down",
  "n": "\"A\" units cannot go below V5.85",
  "who": "maker",
  "now": "design",
  "ver": "\"A\" next to the model number on the label",
  "what": "These units have another Dante module.",
  "src": [
   [
    "Yamaha, RSio64-D firmware V5.85",
    "https://usa.yamaha.com/support/updates/rsio64-d-firm.html"
   ]
  ]
 },
 {
  "id": "six",
  "n": "Up to six controllers, only four of some types",
  "who": "maker",
  "now": "design",
  "what": "Of the RIVAGE PM (HY144-D), DM7, CL and QL consoles, only four can control one rack at the same time.",
  "src": [
   [
    "Yamaha, RSio64-D firmware V5.85",
    "https://usa.yamaha.com/support/updates/rsio64-d-firm.html"
   ]
  ]
 }
]});

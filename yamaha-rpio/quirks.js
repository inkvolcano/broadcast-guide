/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "silk",
  "n": "No signal from an RY16-ML-SILK card",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 5.03",
  "what": "In rare cases the card gave no signal while the rack itself worked.",
  "fix": "Update to 5.03 or later. Before that, restarting the rack helped.",
  "src": [
   [
    "Yamaha, RIVAGE PM firmware V5.03",
    "https://usa.yamaha.com/support/updates/rivage_pm_firm_v503.html"
   ],
   [
    "Yamaha, RIVAGE PM firmware V5.01",
    "https://usa.yamaha.com/support/updates/rivage_pm_firm_v501.html"
   ]
  ]
 },
 {
  "id": "mirror",
  "n": "No sound after a DSP engine change",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 5.00",
  "what": "With mirroring on, the rack gave no sound after a change of engine by hand.",
  "fix": "Update to 5.00 or later.",
  "src": [
   [
    "Yamaha, RIVAGE PM firmware V5.03",
    "https://usa.yamaha.com/support/updates/rivage_pm_firm_v503.html"
   ]
  ]
 },
 {
  "id": "hy2",
  "n": "HY slot 2 patches not taken over",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 5.00",
  "what": "With HY slot 2 in ROUTING MODE2, output patches did not move to the standby engine.",
  "fix": "Update to 5.00 or later.",
  "src": [
   [
    "Yamaha, RIVAGE PM firmware V5.03",
    "https://usa.yamaha.com/support/updates/rivage_pm_firm_v503.html"
   ]
  ]
 },
 {
  "id": "oldfile",
  "n": "Does not sync with an old settings file",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 5.02",
  "what": "The rack did not sync by itself after loading a file made with version 4 or earlier.",
  "fix": "Update to 5.02 or later.",
  "src": [
   [
    "Yamaha, RIVAGE PM firmware V5.03",
    "https://usa.yamaha.com/support/updates/rivage_pm_firm_v503.html"
   ]
  ]
 },
 {
  "id": "unit",
  "n": "Rack with ID S1 not found at start",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 2.52",
  "what": "This happened now and then when the system started.",
  "fix": "Update to 2.52 or later.",
  "src": [
   [
    "Yamaha, RIVAGE PM firmware V2.52",
    "https://usa.yamaha.com/support/updates/rivage_pm_firm252.html"
   ]
  ]
 },
 {
  "id": "nosound",
  "n": "No signal at start",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 2.20 and 3.00",
  "what": "Yamaha solved cases of missing signals from the rack in both versions.",
  "fix": "Update to 3.00 or later.",
  "src": [
   [
    "Yamaha, RIVAGE PM firmware V2.20",
    "https://usa.yamaha.com/support/updates/rivage_pm_firm220.html"
   ],
   [
    "Yamaha, RIVAGE PM firmware V3.00",
    "https://usa.yamaha.com/support/updates/rivage-pm-firm-v300.html"
   ]
  ]
 },
 {
  "id": "update",
  "n": "Could not be updated over the main I/O network",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 7.00",
  "what": "This happened when the rack was on a sub TWINLANe network.",
  "fix": "Update to 7.00 or later.",
  "src": [
   [
    "Yamaha, RIVAGE PM firmware V7.00",
    "https://usa.yamaha.com/support/updates/rivage-pm-firm-v700.html"
   ]
  ]
 }
]});

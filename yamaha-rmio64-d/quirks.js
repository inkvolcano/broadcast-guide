/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "igmp",
  "n": "Mixer cannot find the rack",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 3.11",
  "what": "CL, QL and R Remote did not find the rack when IGMP snooping was on in the network switch.",
  "fix": "Update to 3.11 or later.",
  "src": [
   [
    "Yamaha, RMio64-D firmware V3.11",
    "https://usa.yamaha.com/support/updates/rmio64-d-firm311.html"
   ]
  ]
 },
 {
  "id": "madi96",
  "n": "MADI output not at 96 kHz",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 3.11",
  "what": "The output frame could not be set to 96 kHz with only the MADI output connected.",
  "fix": "Update to 3.11 or later.",
  "src": [
   [
    "Yamaha, RMio64-D firmware V3.11",
    "https://usa.yamaha.com/support/updates/rmio64-d-firm311.html"
   ]
  ]
 },
 {
  "id": "red",
  "n": "Dante SYSTEM light flashes red without a fault",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 4.11",
  "what": "This could happen with many Dante patches, although the rack worked normally.",
  "fix": "Update to 4.11 or later.",
  "src": [
   [
    "Yamaha, RMio64-D firmware V4.11",
    "https://usa.yamaha.com/support/updates/rmio64-d-firm411.html"
   ]
  ]
 },
 {
  "id": "nuage",
  "n": "SRC control from NUAGE did not work well",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 4.10",
  "what": "Yamaha solved a problem with control from NUAGE Workgroup Manager when SRC is on.",
  "fix": "Update to 4.10 or later.",
  "src": [
   [
    "Yamaha, RMio64-D firmware V4.10",
    "https://usa.yamaha.com/support/updates/rmio64-d-firm410.html"
   ]
  ]
 },
 {
  "id": "domain",
  "n": "Reset needs an extra step after Dante Domain",
  "who": "maker",
  "now": "design",
  "ver": "Firmware 4.11 and later",
  "what": "A rack that is registered in a Dante Domain does not reset with the switches alone.",
  "fix": "Clear the domain information first, then reset with the Dante DIP switches.",
  "src": [
   [
    "Yamaha, RMio64-D firmware V5.10",
    "https://usa.yamaha.com/support/updates/rmio64-d-firm.html"
   ]
  ]
 }
]});

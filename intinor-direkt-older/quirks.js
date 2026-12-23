/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "srt",
  "n": "Two critical security holes in SRT",
  "who": "maker",
  "now": "fixed",
  "ver": "SRT library before 1.5.6",
  "what": "Intinor recommends upgrading all units. The page does not say whether these older units can run the new firmware.",
  "fix": "Ask Intinor which firmware fits your unit. The repaired versions are 4.23.4 and 4.24.0_rc9.",
  "src": [
   [
    "Intinor, Direkt release history",
    "https://intinor.com/direkt-release-history/"
   ]
  ]
 },
 {
  "id": "tls",
  "n": "Security certificate ran out on 5 April 2026",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 4.23.2",
  "what": "Intinor says that this mainly affects other software that controls a Direkt unit through its local API. The page does not name models.",
  "fix": "Firmware 4.23.2 or later makes a new certificate. Ask Intinor whether it fits your unit.",
  "src": [
   [
    "Intinor, Direkt release history",
    "https://intinor.com/direkt-release-history/"
   ]
  ]
 }
]});

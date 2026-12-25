/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "eap",
  "n": "Restarts by itself",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V2.02.30",
  "what": "This could happen with 802.1X, after a large RADIUS packet.",
  "fix": "Update to V2.02.30 or later.",
  "src": [
   [
    "Yamaha, SWR2311P-10G firmware V2.02.30 notes",
    "https://europe.yamaha.com/en/support/updates/swr2311p-firm-v20230.html"
   ]
  ]
 },
 {
  "id": "mac",
  "n": "No connection after the MAC table is cleared",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V2.02.30",
  "what": "This could happen with MAC authentication.",
  "fix": "Update to V2.02.30 or later.",
  "src": [
   [
    "Yamaha, SWR2311P-10G firmware V2.02.30 notes",
    "https://europe.yamaha.com/en/support/updates/swr2311p-firm-v20230.html"
   ]
  ]
 },
 {
  "id": "adecia",
  "n": "Communication with ADECIA fails",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V2.02.30",
  "what": "Yamaha calls it rare. It was with the security settings turned off.",
  "fix": "Update to V2.02.30 or later.",
  "src": [
   [
    "Yamaha, SWR2311P-10G firmware V2.02.30 notes",
    "https://europe.yamaha.com/en/support/updates/swr2311p-firm-v20230.html"
   ]
  ]
 }
]});

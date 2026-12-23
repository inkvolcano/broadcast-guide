/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "stream-start",
  "n": "Stream request at startup could fail",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 3.10 (2023), rare",
  "what": "In rare cases, a request for a stream that came in while the camera was starting failed.",
  "fix": "Update to 3.10.",
  "src": [
   [
    "Sony Japan, firmware 3.10 page",
    "https://www.sony.jp/remote-camera/support/download/brc-x400_srg-x400_srg-x120/"
   ]
  ]
 },
 {
  "id": "m2live",
  "n": "Connection to M2 Live could fail",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 3.10 (2023)",
  "what": "Sony fixed a problem where the connection to this service sometimes failed.",
  "fix": "Update to 3.10.",
  "src": [
   [
    "Sony Japan, firmware 3.10 page",
    "https://www.sony.jp/remote-camera/support/download/brc-x400_srg-x400_srg-x120/"
   ]
  ]
 },
 {
  "id": "dot1x",
  "n": "Update 3.10 removes 802.1X",
  "who": "maker",
  "now": "design",
  "ver": "3.10",
  "what": "This network login function is gone after the update.",
  "fix": "Check first whether your network needs it.",
  "src": [
   [
    "Sony Japan, firmware 3.10 page",
    "https://www.sony.jp/remote-camera/support/download/brc-x400_srg-x400_srg-x120/"
   ]
  ]
 }
]});

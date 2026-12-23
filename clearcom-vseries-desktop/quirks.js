/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "silent",
  "n": "No panel audio after a full restart",
  "who": "maker",
  "now": "fixed",
  "ver": "Before Eclipse HX 14.0",
  "what": "When the whole matrix restarted, the mixer settings sent to a V-Series panel could be damaged, and the panel lost its audio.",
  "fix": "Update the matrix and EHX to 14.0 or later.",
  "src": [
   [
    "Clear-Com, Eclipse HX 14.1.0A release note",
    "https://www.clearcom.com/DownloadCenter/software-firmware/EclipseHX_v14.1/EclipseHX_14.1.0A_ReleaseNote-PUB-00287C.pdf"
   ]
  ]
 },
 {
  "id": "fast",
  "n": "Fast assign accepts keys that cannot work",
  "who": "maker",
  "now": "fixed",
  "ver": "Before Eclipse HX 14.0",
  "what": "A user could put invalid targets on a key, such as trunk or transceiver ports.",
  "fix": "Update the matrix and EHX to 14.0 or later.",
  "src": [
   [
    "Clear-Com, Eclipse HX 14.1.0A release note",
    "https://www.clearcom.com/DownloadCenter/software-firmware/EclipseHX_v14.1/EclipseHX_14.1.0A_ReleaseNote-PUB-00287C.pdf"
   ]
  ]
 },
 {
  "id": "exp",
  "n": "Expansion panel keys not shown right in EHX",
  "who": "maker",
  "now": "fixed",
  "ver": "Before Eclipse HX 14.0",
  "what": "A change to the panel programming screen had broken the display of V-Series expansion panels.",
  "fix": "Update the matrix and EHX to 14.0 or later.",
  "src": [
   [
    "Clear-Com, Eclipse HX 14.1.0A release note",
    "https://www.clearcom.com/DownloadCenter/software-firmware/EclipseHX_v14.1/EclipseHX_14.1.0A_ReleaseNote-PUB-00287C.pdf"
   ]
  ]
 }
]});

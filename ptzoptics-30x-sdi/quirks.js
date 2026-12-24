/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "cve3",
  "n": "Anyone on the network can load firmware",
  "who": "maker",
  "now": "open",
  "ver": "All firmware, reported in 2026",
  "what": "PTZOptics lists no fix for this security hole (CVE-2026-75969).",
  "src": [
   [
    "PTZOptics, known vulnerabilities and fixes",
    "https://www.ptzoptics.com/known-vulnerabilities-and-fixes/"
   ]
  ]
 },
 {
  "id": "cve2",
  "n": "Same web password on every camera",
  "who": "maker",
  "now": "design",
  "ver": "All firmware",
  "what": "No firmware fixes this (CVE-2025-35452).",
  "fix": "Change the password.",
  "src": [
   [
    "PTZOptics, known vulnerabilities and fixes",
    "https://www.ptzoptics.com/known-vulnerabilities-and-fixes/"
   ]
  ]
 },
 {
  "id": "cve1",
  "n": "Known login for SSH and Telnet",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 6.3.30",
  "what": "Cameras came with default logins for these services (CVE-2025-35451).",
  "fix": "Update to firmware 6.3.30 or later.",
  "src": [
   [
    "PTZOptics, known vulnerabilities and fixes",
    "https://www.ptzoptics.com/known-vulnerabilities-and-fixes/"
   ]
  ]
 }
]});

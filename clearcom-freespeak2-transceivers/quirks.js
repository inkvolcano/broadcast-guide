/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "mix",
  "n": "IP and E1 transceivers do not mix",
  "who": "maker",
  "now": "design",
  "ver": "Page updated March 2024",
  "what": "Beltpacks cannot roam between the two types. If both use 1.9 GHz in the same area, the system can become unstable.",
  "fix": "Clear-Com suggests one type for the whole system.",
  "src": [
   [
    "Clear-Com support, E1 and IP transceivers on one frame",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/520880187"
   ]
  ]
 },
 {
  "id": "oneway",
  "n": "Sound in one direction only",
  "m": [
   "ip19"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before release 2025-01 (7.14.67.0)",
  "what": "The transceiver could send only silence to its beltpacks.",
  "fix": "Update the transceiver.",
  "src": [
   [
    "Clear-Com, FreeSpeak release note 2025-03",
    "https://www.clearcom.com/downloadcenter/software-firmware/FreeSpeakII_1.9_Beltpack_v5.25.32.0/FreeSpeakII&Icon_ReleaseNote_PUB-00312C.pdf"
   ]
  ]
 },
 {
  "id": "purple",
  "n": "Light keeps blinking purple",
  "m": [
   "ip19"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Fixed in the notes of Eclipse HX 13.1.0",
  "what": "Now and then the transceiver never became ready after power-on.",
  "fix": "Update the transceiver.",
  "src": [
   [
    "Clear-Com, Eclipse HX 13.1.0 release notes",
    "https://www.clearcom.com/DownloadCenter/manuals/EclipseHX_v13.1/EclipseHX_v13.1.0A_ReleaseNote-PUB-00241A.pdf"
   ]
  ]
 },
 {
  "id": "dhcp",
  "n": "Did not respond after a change to DHCP",
  "m": [
   "ip19"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Fixed in the notes of Eclipse HX 13.0",
  "what": "After a change from a fixed address to DHCP, you had to restart the transceiver to reach it.",
  "fix": "Update the transceiver.",
  "src": [
   [
    "Clear-Com, Eclipse HX 13.1.0 release notes",
    "https://www.clearcom.com/DownloadCenter/manuals/EclipseHX_v13.1/EclipseHX_v13.1.0A_ReleaseNote-PUB-00241A.pdf"
   ]
  ]
 },
 {
  "id": "downgrade",
  "n": "Some units cannot go back to old firmware",
  "m": [
   "ip19"
  ],
  "who": "maker",
  "now": "design",
  "ver": "Units with 64 MB storage",
  "what": "These units refuse versions older than 5.39.67.0, because those would make them unusable.",
  "src": [
   [
    "Clear-Com, Eclipse HX 13.1.0 release notes",
    "https://www.clearcom.com/DownloadCenter/manuals/EclipseHX_v13.1/EclipseHX_v13.1.0A_ReleaseNote-PUB-00241A.pdf"
   ]
  ]
 },
 {
  "id": "fans",
  "n": "Filters and fans need care",
  "m": [
   "ip19"
  ],
  "who": "maker",
  "now": "design",
  "ver": "Page updated April 2025",
  "what": "Light 1 flashes red when the transceiver gets too hot or a fan fails.",
  "fix": "Clean the internal filters every 1 to 2 months and the external filter every 18 to 24 months, and check the fans.",
  "src": [
   [
    "Clear-Com support, fans and filters",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/3694854145/Wireless+FSII+IPT+19+Fans+Filters"
   ]
  ]
 },
 {
  "id": "splitter",
  "n": "Antenna lights flash and nothing works",
  "m": [
   "tc19",
   "tc24"
  ],
  "who": "maker",
  "now": "design",
  "ver": "Page of April 2019",
  "what": "In this case the power cord of the splitter was not fully plugged in.",
  "fix": "Check the power of the splitters first, then the cables and their length.",
  "src": [
   [
    "Clear-Com support, flashing antenna status lights",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158719044/Wireless+Freespeak+II+Base+has+Flashing+Antenna+Status+LEDs+-+Antennas+not+working"
   ]
  ]
 },
 {
  "id": "eque",
  "n": "Does not connect to an old E-QUE card",
  "m": [
   "tc19",
   "tc24"
  ],
  "who": "maker",
  "now": "design",
  "ver": "E-QUE with 5.1.3 in a frame with 8.5.1",
  "what": "The transceiver only showed its green power light.",
  "fix": "The card must be upgraded for FreeSpeak II.",
  "src": [
   [
    "Clear-Com support, transceiver and E-QUE card",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158851953/Matrix+Can+t+get+a+FSII+Transceiver+Antenna+to+connect+to+a+Matrix+frame+E-QUE+card"
   ]
  ]
 }
]});

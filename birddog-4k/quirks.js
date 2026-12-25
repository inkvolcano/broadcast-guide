/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "stut",
  "n": "Interlaced video stutters",
  "m": [
   "sdi"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 5.5.273",
  "what": "BirdDog lists this for decoding. vMix also reported dropped frames.",
  "fix": "Update to firmware 5.5.273 or later.",
  "src": [
   [
    "BirdDog, 4K SDI release notes 5.5.273",
    "https://birddog.tv/wp-content/uploads/2022/01/BirdDog_4K-SDI_Release-Notes_5.5.273.pdf"
   ]
  ]
 },
 {
  "id": "loop",
  "n": "Picture flickers on the loop output",
  "m": [
   "sdi"
  ],
  "who": "maker",
  "now": "open",
  "ver": "Known issue in firmware 5.5.273",
  "what": "Some 12G sources flicker on the hardware loop output.",
  "src": [
   [
    "BirdDog, 4K SDI release notes 5.5.273",
    "https://birddog.tv/wp-content/uploads/2022/01/BirdDog_4K-SDI_Release-Notes_5.5.273.pdf"
   ]
  ]
 },
 {
  "id": "field",
  "n": "Interlaced picture looks wrong",
  "m": [
   "sdi"
  ],
  "who": "maker",
  "now": "open",
  "ver": "Known issue in firmware 5.5.273",
  "what": "The field order may not match when decoding.",
  "fix": "Change the field order on the A/V tab.",
  "src": [
   [
    "BirdDog, 4K SDI release notes 5.5.273",
    "https://birddog.tv/wp-content/uploads/2022/01/BirdDog_4K-SDI_Release-Notes_5.5.273.pdf"
   ]
  ]
 },
 {
  "id": "nic",
  "n": "Network port set to RJ45 after an update",
  "m": [
   "sdi"
  ],
  "who": "maker",
  "now": "open",
  "ver": "Known issue in firmware 4.5.208",
  "what": "The DNS name is reset as well.",
  "fix": "Check both settings after an update.",
  "src": [
   [
    "BirdDog, 4K SDI release notes 5.5.273",
    "https://birddog.tv/wp-content/uploads/2022/01/BirdDog_4K-SDI_Release-Notes_5.5.273.pdf"
   ]
  ]
 },
 {
  "id": "last",
  "n": "Freezes on the last picture",
  "m": [
   "hdmi"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 6.1.349 (15 Oct 2025)",
  "what": "A blue screen could appear on a switch, and 12G decoding could double the picture.",
  "fix": "Update to firmware 6.1.349 (15 Oct 2025) or later.",
  "src": [
   [
    "BirdDog, 4K HDMI firmware notes",
    "https://desk.birddog.tv/portal/en/kb/articles/4k-hdmi"
   ]
  ]
 },
 {
  "id": "rea",
  "n": "Sound does not come back",
  "m": [
   "hdmi"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 5.5.330 (4 Apr 2025)",
  "what": "This happened after the source restarted. The output could also be scrambled.",
  "fix": "Update to firmware 5.5.330 (4 Apr 2025) or later.",
  "src": [
   [
    "BirdDog, 4K HDMI firmware notes",
    "https://desk.birddog.tv/portal/en/kb/articles/4k-hdmi"
   ]
  ]
 },
 {
  "id": "frac",
  "n": "No output at 29.97 and 59.94",
  "m": [
   "hdmi"
  ],
  "who": "maker",
  "now": "open",
  "ver": "Known issue with 5.5.330",
  "what": "The decoder may not put out sources at these rates.",
  "fix": "Use 30 or 60.",
  "src": [
   [
    "BirdDog, 4K HDMI firmware notes",
    "https://desk.birddog.tv/portal/en/kb/articles/4k-hdmi"
   ]
  ]
 },
 {
  "id": "h264",
  "n": "4K60p is heavy in H.264",
  "m": [
   "hdmi"
  ],
  "who": "maker",
  "now": "open",
  "ver": "Known issue with 5.5.330",
  "what": "BirdDog names a performance problem.",
  "fix": "Use H.265.",
  "src": [
   [
    "BirdDog, 4K HDMI firmware notes",
    "https://desk.birddog.tv/portal/en/kb/articles/4k-hdmi"
   ]
  ]
 }
]});

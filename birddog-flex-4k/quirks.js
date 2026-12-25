/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "api",
  "n": "Some API commands fail",
  "m": [
   "in",
   "bp"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 4.5.192",
  "what": "The API is the way in which other software controls the unit.",
  "fix": "Update to firmware 4.5.192 or later.",
  "src": [
   [
    "BirdDog, Flex IN and BACKPACK release notes 4.5.192 LTS",
    "https://birddog.tv/wp-content/uploads/2022/01/BirdDog_Flex-IN_BACKPACK_Release-Notes_4.5.192-LTS.pdf"
   ]
  ]
 },
 {
  "id": "deci",
  "n": "No picture with a Decimator MD-HX",
  "m": [
   "in",
   "bp"
  ],
  "who": "maker",
  "now": "open",
  "ver": "Known issue in firmware 4.5.189",
  "what": "YUV 422 does not work with that converter at 1080i59.94, 1080p29.97, 1080p23.97 and 720p59.94.",
  "src": [
   [
    "BirdDog, Flex IN and BACKPACK release notes 4.5.192 LTS",
    "https://birddog.tv/wp-content/uploads/2022/01/BirdDog_Flex-IN_BACKPACK_Release-Notes_4.5.192-LTS.pdf"
   ]
  ]
 },
 {
  "id": "udp",
  "n": "UDP setting may send TCP",
  "m": [
   "in",
   "bp"
  ],
  "who": "maker",
  "now": "open",
  "ver": "Known issue in firmware 4.5.189",
  "what": "With UDP chosen, the unit may still send over TCP.",
  "src": [
   [
    "BirdDog, Flex IN and BACKPACK release notes 4.5.192 LTS",
    "https://birddog.tv/wp-content/uploads/2022/01/BirdDog_Flex-IN_BACKPACK_Release-Notes_4.5.192-LTS.pdf"
   ]
  ]
 },
 {
  "id": "disc",
  "n": "Source list stays empty",
  "m": [
   "in",
   "bp"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 4.5.184",
  "what": "The NDI Discovery Service did not fill the list.",
  "fix": "Update to firmware 4.5.184 or later.",
  "src": [
   [
    "BirdDog, Flex IN and BACKPACK release notes 4.5.192 LTS",
    "https://birddog.tv/wp-content/uploads/2022/01/BirdDog_Flex-IN_BACKPACK_Release-Notes_4.5.192-LTS.pdf"
   ]
  ]
 },
 {
  "id": "odisc",
  "n": "Fault with the NDI Discovery Service",
  "m": [
   "out"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 4.5.152",
  "what": "BirdDog gives no more details.",
  "fix": "Update to firmware 4.5.152 or later.",
  "src": [
   [
    "BirdDog, Flex OUT release notes 4.5.158 LTS",
    "https://birddog.tv/wp-content/uploads/2022/01/BirdDog_Flex-OUT_Release-Notes_4.5.158-LTS.pdf"
   ]
  ]
 },
 {
  "id": "oaud",
  "n": "No HDMI sound with some monitors",
  "m": [
   "out"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 21.05.131",
  "what": "The notes do not name the monitors.",
  "fix": "Update to firmware 21.05.131 or later.",
  "src": [
   [
    "BirdDog, Flex OUT release notes 4.5.158 LTS",
    "https://birddog.tv/wp-content/uploads/2022/01/BirdDog_Flex-OUT_Release-Notes_4.5.158-LTS.pdf"
   ]
  ]
 },
 {
  "id": "oint",
  "n": "Fault in interlaced outputs",
  "m": [
   "out"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 21.01.120",
  "what": "BirdDog gives no more details.",
  "fix": "Update to firmware 21.01.120 or later.",
  "src": [
   [
    "BirdDog, Flex OUT release notes 4.5.158 LTS",
    "https://birddog.tv/wp-content/uploads/2022/01/BirdDog_Flex-OUT_Release-Notes_4.5.158-LTS.pdf"
   ]
  ]
 }
]});

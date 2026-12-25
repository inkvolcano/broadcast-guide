/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "rate",
  "n": "Frame rate drops by half",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 5.5.112",
  "what": "BirdDog lists this for all its HD and 4K cameras.",
  "fix": "Update to firmware 5.5.112 or later.",
  "src": [
   [
    "BirdDog, camera release notes 5.5.112, 28 Nov 2023",
    "https://birddog.tv/wp-content/uploads/2023/11/BirdDog-General-Camera-Release-Notes_5.5.112_231128.pdf"
   ]
  ]
 },
 {
  "id": "speed",
  "n": "Wrong speed for PTZ ONLY presets",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 5.5.112",
  "what": "The recall speed did not match for presets saved as PTZ ONLY.",
  "fix": "Update to firmware 5.5.112 or later.",
  "src": [
   [
    "BirdDog, camera release notes 5.5.112, 28 Nov 2023",
    "https://birddog.tv/wp-content/uploads/2023/11/BirdDog-General-Camera-Release-Notes_5.5.112_231128.pdf"
   ]
  ]
 },
 {
  "id": "flip",
  "n": "Presets go wrong with Flip",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 5.5.089",
  "what": "Preset positions were not right when the picture was flipped.",
  "fix": "Update to firmware 5.5.089 or later.",
  "src": [
   [
    "BirdDog, camera release notes 5.5.112, 28 Nov 2023",
    "https://birddog.tv/wp-content/uploads/2023/11/BirdDog-General-Camera-Release-Notes_5.5.112_231128.pdf"
   ]
  ]
 },
 {
  "id": "back",
  "n": "No way back after 5.5.089",
  "who": "maker",
  "now": "open",
  "ver": "Firmware 5.5.089",
  "what": "BirdDog says that this version cannot be rolled back without help from its support.",
  "fix": "Ask BirdDog support before you update if you may need the older version.",
  "src": [
   [
    "BirdDog, camera release notes 5.5.112, 28 Nov 2023",
    "https://birddog.tv/wp-content/uploads/2023/11/BirdDog-General-Camera-Release-Notes_5.5.112_231128.pdf"
   ]
  ]
 },
 {
  "id": "reset",
  "n": "Factory reset keeps the presets",
  "who": "maker",
  "now": "open",
  "ver": "Known limitation in firmware 5.5.089",
  "what": "A factory reset does not clear the saved presets.",
  "src": [
   [
    "BirdDog, camera release notes 5.5.112, 28 Nov 2023",
    "https://birddog.tv/wp-content/uploads/2023/11/BirdDog-General-Camera-Release-Notes_5.5.112_231128.pdf"
   ]
  ]
 },
 {
  "id": "zoom",
  "n": "PTZ ONLY presets leave out the zoom",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 5.5.094.1",
  "what": "The zoom position was not recalled.",
  "fix": "Update to firmware 5.5.094.1 or later.",
  "src": [
   [
    "BirdDog, camera release notes 5.5.112, 28 Nov 2023",
    "https://birddog.tv/wp-content/uploads/2023/11/BirdDog-General-Camera-Release-Notes_5.5.112_231128.pdf"
   ]
  ]
 },
 {
  "id": "film",
  "n": "Wrong output at 2160p23.97",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 5.5.089",
  "what": "Interlaced video was also handled wrongly.",
  "fix": "Update to firmware 5.5.089 or later.",
  "src": [
   [
    "BirdDog, camera release notes 5.5.112, 28 Nov 2023",
    "https://birddog.tv/wp-content/uploads/2023/11/BirdDog-General-Camera-Release-Notes_5.5.112_231128.pdf"
   ]
  ]
 },
 {
  "id": "aud",
  "n": "No analog audio in some modes",
  "who": "maker",
  "now": "open",
  "ver": "Known limitation in firmware 5.5.089",
  "what": "Analog audio does not work at SDI and UHD resolutions.",
  "src": [
   [
    "BirdDog, camera release notes 5.5.112, 28 Nov 2023",
    "https://birddog.tv/wp-content/uploads/2023/11/BirdDog-General-Camera-Release-Notes_5.5.112_231128.pdf"
   ]
  ]
 },
 {
  "id": "hlc",
  "n": "HLC does not work",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 4.5.212",
  "what": "HLC is the setting that tames bright highlights.",
  "fix": "Update to firmware 4.5.212 or later.",
  "src": [
   [
    "BirdDog, P4K release notes 4.5.212 LTS",
    "https://birddog.tv/wp-content/uploads/LTS/BirdDog%20P4K%20Firmware%20Release%20Notes_4.5.212_LTS.pdf"
   ]
  ]
 },
 {
  "id": "wb",
  "n": "White balance fails in the web page",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 4.5.206",
  "what": "The analog audio output was corrected in the same version.",
  "fix": "Update to firmware 4.5.206 or later.",
  "src": [
   [
    "BirdDog, P4K release notes 4.5.212 LTS",
    "https://birddog.tv/wp-content/uploads/LTS/BirdDog%20P4K%20Firmware%20Release%20Notes_4.5.212_LTS.pdf"
   ]
  ]
 },
 {
  "id": "lost",
  "n": "Camera disappears from the network",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 21.02.178",
  "what": "This happened after several hours.",
  "fix": "Update to firmware 21.02.178 or later.",
  "src": [
   [
    "BirdDog, P4K release notes 4.5.212 LTS",
    "https://birddog.tv/wp-content/uploads/LTS/BirdDog%20P4K%20Firmware%20Release%20Notes_4.5.212_LTS.pdf"
   ]
  ]
 }
]});

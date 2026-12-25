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
  "id": "atomos",
  "n": "Interlaced SDI crashes Atomos recorders",
  "who": "maker",
  "now": "open",
  "ver": "Known limitation in firmware 5.5.089",
  "what": "Interlaced SDI from the camera can crash an Atomos monitor or recorder.",
  "src": [
   [
    "BirdDog, camera release notes 5.5.112, 28 Nov 2023",
    "https://birddog.tv/wp-content/uploads/2023/11/BirdDog-General-Camera-Release-Notes_5.5.112_231128.pdf"
   ]
  ]
 },
 {
  "id": "matrix",
  "n": "Color matrix missing from presets",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 5.5.089",
  "what": "The color matrix values were not stored.",
  "fix": "Update to firmware 5.5.089 or later.",
  "src": [
   [
    "BirdDog, camera release notes 5.5.112, 28 Nov 2023",
    "https://birddog.tv/wp-content/uploads/2023/11/BirdDog-General-Camera-Release-Notes_5.5.112_231128.pdf"
   ]
  ]
 },
 {
  "id": "delay",
  "n": "Delay in PTZ control",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 4.5.3418",
  "what": "The sharpness could also change when a preset was recalled. Save the presets again after this update.",
  "fix": "Update to firmware 4.5.3418 or later.",
  "src": [
   [
    "BirdDog, P200 release notes 4.5.3418 LTS",
    "https://birddog.tv/wp-content/uploads/LTS/BirdDog%20P200%20Firmware%20Release%20Notes_4.5.3418-LTS.pdf"
   ]
  ]
 },
 {
  "id": "fps",
  "n": "1080p25 and 1080p30 do not work well",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 4.5.3414",
  "what": "This also held for 1080p29.97. The settings could change at the start.",
  "fix": "Update to firmware 4.5.3414 or later.",
  "src": [
   [
    "BirdDog, P200 release notes 4.5.3418 LTS",
    "https://birddog.tv/wp-content/uploads/LTS/BirdDog%20P200%20Firmware%20Release%20Notes_4.5.3418-LTS.pdf"
   ]
  ]
 }
]});

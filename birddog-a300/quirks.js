/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "ptz",
  "n": "PTZ-only presets go to the wrong place",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 5.5.112",
  "what": "",
  "fix": "Update to firmware 5.5.112 or later.",
  "src": [
   [
    "BirdDog, camera release notes 5.5.112",
    "https://birddog.tv/wp-content/uploads/2023/11/BirdDog-General-Camera-Release-Notes_5.5.112_231128.pdf"
   ]
  ]
 },
 {
  "id": "stut",
  "n": "Video stutters while zooming",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 5.5.089",
  "what": "",
  "fix": "Update to firmware 5.5.089 or later.",
  "src": [
   [
    "BirdDog, camera release notes 5.5.112",
    "https://birddog.tv/wp-content/uploads/2023/11/BirdDog-General-Camera-Release-Notes_5.5.112_231128.pdf"
   ]
  ]
 },
 {
  "id": "half",
  "n": "Frame rate drops by half",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 5.5.112",
  "what": "This happened under some circumstances.",
  "fix": "Update to firmware 5.5.112 or later.",
  "src": [
   [
    "BirdDog, camera release notes 5.5.112",
    "https://birddog.tv/wp-content/uploads/2023/11/BirdDog-General-Camera-Release-Notes_5.5.112_231128.pdf"
   ]
  ]
 },
 {
  "id": "speed",
  "n": "Preset speed setting ignored",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 5.5.112",
  "what": "This was for presets of the type PTZ ONLY.",
  "fix": "Update to firmware 5.5.112 or later.",
  "src": [
   [
    "BirdDog, camera release notes 5.5.112",
    "https://birddog.tv/wp-content/uploads/2023/11/BirdDog-General-Camera-Release-Notes_5.5.112_231128.pdf"
   ]
  ]
 },
 {
  "id": "flip",
  "n": "Presets wrong with Flip on",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 5.5.089",
  "what": "",
  "fix": "Update to firmware 5.5.089 or later.",
  "src": [
   [
    "BirdDog, camera release notes 5.5.112",
    "https://birddog.tv/wp-content/uploads/2023/11/BirdDog-General-Camera-Release-Notes_5.5.112_231128.pdf"
   ]
  ]
 },
 {
  "id": "hang",
  "n": "Format change stops the receiver",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 5.5.114",
  "what": "The NDI library of the receiver could hang when you changed the video format of the camera.",
  "fix": "Update to firmware 5.5.114 or later.",
  "src": [
   [
    "BirdDog, camera firmware release notes",
    "https://desk.birddog.tv/portal/en/kb/articles/birddog-firmware-release-notes"
   ]
  ]
 },
 {
  "id": "mfzoom",
  "n": "Manual focus jumps to auto",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 5.5.114",
  "what": "This happened when you used the zoom.",
  "fix": "Update to firmware 5.5.114 or later.",
  "src": [
   [
    "BirdDog, camera firmware release notes",
    "https://desk.birddog.tv/portal/en/kb/articles/birddog-firmware-release-notes"
   ]
  ]
 },
 {
  "id": "reset",
  "n": "Factory reset keeps the presets",
  "who": "maker",
  "now": "open",
  "ver": "Known limit in firmware 5.5.089",
  "what": "",
  "src": [
   [
    "BirdDog, camera release notes 5.5.112",
    "https://birddog.tv/wp-content/uploads/2023/11/BirdDog-General-Camera-Release-Notes_5.5.112_231128.pdf"
   ]
  ]
 },
 {
  "id": "srt",
  "n": "Port 10000 does not work for SRT",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in firmware 5.5.112",
  "what": "This is for outgoing connections.",
  "fix": "Use another port.",
  "src": [
   [
    "BirdDog, camera release notes 5.5.112",
    "https://birddog.tv/wp-content/uploads/2023/11/BirdDog-General-Camera-Release-Notes_5.5.112_231128.pdf"
   ]
  ]
 }
]});

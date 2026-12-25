/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "port",
  "n": "Keyboard Port Reset does not work",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in firmware 4.5.214",
  "what": "BirdDog lists this without a fix.",
  "src": [
   [
    "BirdDog, PTZ Keyboard release notes 4.5.214 LTS",
    "https://birddog.tv/wp-content/uploads/2023/03/BirdDog-PTZ-Keyboard-Firmware-Release-Notes_fw4.5.214-LTS.pdf"
   ]
  ]
 },
 {
  "id": "multi",
  "n": "No NDI control of Multicast cameras",
  "who": "maker",
  "now": "open",
  "ver": "Known limitation in firmware 4.5.201",
  "what": "Cameras set to Multicast cannot be controlled through NDI.",
  "src": [
   [
    "BirdDog, PTZ Keyboard release notes 4.5.214 LTS",
    "https://birddog.tv/wp-content/uploads/2023/03/BirdDog-PTZ-Keyboard-Firmware-Release-Notes_fw4.5.214-LTS.pdf"
   ]
  ]
 },
 {
  "id": "joy",
  "n": "Joystick needs a move after each start",
  "who": "maker",
  "now": "design",
  "ver": "Known limitation in firmware 4.5.201",
  "what": "Move it up, down, left and right once after every start.",
  "src": [
   [
    "BirdDog, PTZ Keyboard release notes 4.5.214 LTS",
    "https://birddog.tv/wp-content/uploads/2023/03/BirdDog-PTZ-Keyboard-Firmware-Release-Notes_fw4.5.214-LTS.pdf"
   ]
  ]
 },
 {
  "id": "gpi",
  "n": "GPI terminal does not work",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 4.5.201",
  "what": "Some buttons also did the wrong thing, and some cameras of other makers did not respond.",
  "fix": "Update to firmware 4.5.201 or later.",
  "src": [
   [
    "BirdDog, PTZ Keyboard release notes 4.5.214 LTS",
    "https://birddog.tv/wp-content/uploads/2023/03/BirdDog-PTZ-Keyboard-Firmware-Release-Notes_fw4.5.214-LTS.pdf"
   ]
  ]
 },
 {
  "id": "boot",
  "n": "Restarts when you change the network",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.7",
  "what": "The keyboard restarted by itself.",
  "fix": "Update to firmware 1.7 or later.",
  "src": [
   [
    "BirdDog, PTZ Keyboard release notes 4.5.214 LTS",
    "https://birddog.tv/wp-content/uploads/2023/03/BirdDog-PTZ-Keyboard-Firmware-Release-Notes_fw4.5.214-LTS.pdf"
   ]
  ]
 }
]});

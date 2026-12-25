/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "boot",
  "n": "Console hangs at the ampersand screen",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.25",
  "what": "In certain circumstances the console did not start fully.",
  "fix": "Update to V1.25 or later.",
  "src": [
   [
    "Allen & Heath, Avantis release notes V1.30",
    "https://www.allen-heath.com/content/uploads/2023/11/Avantis-Release-Notes-V1.30.pdf"
   ]
  ]
 },
 {
  "id": "dante",
  "n": "Fan stops with a Dante V3 card",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.25",
  "what": "The console wrongly set the fan of the card to 0%.",
  "fix": "Update to V1.25 or later.",
  "src": [
   [
    "Allen & Heath, Avantis release notes V1.30",
    "https://www.allen-heath.com/content/uploads/2023/11/Avantis-Release-Notes-V1.30.pdf"
   ]
  ]
 },
 {
  "id": "hub",
  "n": "DX-Hub stuck in update mode",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.23",
  "what": "The hub may need a restart after 5 minutes when it first meets the new firmware.",
  "fix": "Update to V1.23 or later.",
  "src": [
   [
    "Allen & Heath, Avantis release notes V1.30",
    "https://www.allen-heath.com/content/uploads/2023/11/Avantis-Release-Notes-V1.30.pdf"
   ]
  ]
 },
 {
  "id": "mix",
  "n": "Noise on a stereo mix",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.22",
  "what": "A very specific mix of fader level and pan could cause it.",
  "fix": "Update to V1.22 or later.",
  "src": [
   [
    "Allen & Heath, Avantis release notes V1.30",
    "https://www.allen-heath.com/content/uploads/2023/11/Avantis-Release-Notes-V1.30.pdf"
   ]
  ]
 },
 {
  "id": "meter",
  "n": "Console freezes",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.21",
  "what": "In rare cases the meters caused it, and playback from the built-in player could too.",
  "fix": "Update to V1.21 or later.",
  "src": [
   [
    "Allen & Heath, Avantis release notes V1.30",
    "https://www.allen-heath.com/content/uploads/2023/11/Avantis-Release-Notes-V1.30.pdf"
   ]
  ]
 },
 {
  "id": "usb",
  "n": "Hangs at the start with a USB drive",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.20",
  "what": "Damaged audio files on the drive caused it.",
  "fix": "Update to V1.20 or later.",
  "src": [
   [
    "Allen & Heath, Avantis release notes V1.30",
    "https://www.allen-heath.com/content/uploads/2023/11/Avantis-Release-Notes-V1.30.pdf"
   ]
  ]
 },
 {
  "id": "red",
  "n": "No switch to the spare link",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in V1.30",
  "what": "Devices connected in redundant mode to DX2, DX3 and DX4 of a DX-Hub do not change to link B when link A fails.",
  "src": [
   [
    "Allen & Heath, Avantis release notes V1.30",
    "https://www.allen-heath.com/content/uploads/2023/11/Avantis-Release-Notes-V1.30.pdf"
   ]
  ]
 },
 {
  "id": "dyn8",
  "n": "Copy and paste unreliable on DYN8",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in V1.30",
  "what": "These functions do not always work.",
  "src": [
   [
    "Allen & Heath, Avantis release notes V1.30",
    "https://www.allen-heath.com/content/uploads/2023/11/Avantis-Release-Notes-V1.30.pdf"
   ]
  ]
 }
]});

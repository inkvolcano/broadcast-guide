/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "pop",
  "n": "Pops, pitch shift or sound out of sync",
  "who": "maker",
  "now": "fixed",
  "ver": "Before software 17.6",
  "what": "This could happen at the start of the card, or when a stream was connected again.",
  "fix": "Update to software 17.6 or later.",
  "src": [
   [
    "AJA, desktop software release notes 17.6",
    "https://www.aja.com/pdf/2025/AJA-Desktop-Software-v17.6-Installer_Windows_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "cut",
  "n": "ST 2110 streams interrupted",
  "who": "maker",
  "now": "fixed",
  "ver": "Before software 17.6",
  "what": "Enabling outputs during interlaced playback, or switching the secondary media port, could interrupt them.",
  "fix": "Update to software 17.6 or later.",
  "src": [
   [
    "AJA, desktop software release notes 17.6",
    "https://www.aja.com/pdf/2025/AJA-Desktop-Software-v17.6-Installer_Windows_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "uhd",
  "n": "No UHD on inputs 3 and 4",
  "who": "maker",
  "now": "fixed",
  "ver": "Before software 17.6",
  "what": "The card failed to take in UHD there.",
  "fix": "Update to software 17.6 or later.",
  "src": [
   [
    "AJA, desktop software release notes 17.6",
    "https://www.aja.com/pdf/2025/AJA-Desktop-Software-v17.6-Installer_Windows_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "off",
  "n": "Starts with all inputs off",
  "who": "maker",
  "now": "fixed",
  "ver": "Before software 17.6",
  "what": "This happened now and then.",
  "fix": "Update to software 17.6 or later.",
  "src": [
   [
    "AJA, desktop software release notes 17.6",
    "https://www.aja.com/pdf/2025/AJA-Desktop-Software-v17.6-Installer_Windows_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "nmos",
  "n": "Glitch when you switch NMOS or Ember+",
  "who": "maker",
  "now": "fixed",
  "ver": "Before software 17.6",
  "what": "The output stream could glitch.",
  "fix": "Update to software 17.6 or later.",
  "src": [
   [
    "AJA, desktop software release notes 17.6",
    "https://www.aja.com/pdf/2025/AJA-Desktop-Software-v17.6-Installer_Windows_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "wire",
  "n": "Garbled sound in Wirecast",
  "who": "maker",
  "now": "fixed",
  "ver": "Before software 17.6",
  "what": "Sound from the card to Wirecast was garbled and out of time.",
  "fix": "Update to software 17.6 or later.",
  "src": [
   [
    "AJA, desktop software release notes 17.6",
    "https://www.aja.com/pdf/2025/AJA-Desktop-Software-v17.6-Installer_Windows_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "boot",
  "n": "Not found at the first start",
  "who": "maker",
  "now": "open",
  "ver": "Software 17.6, macOS",
  "what": "The control panel may not see the card when the computer first starts.",
  "fix": "Restart the computer.",
  "src": [
   [
    "AJA, desktop software release notes 17.6 (macOS)",
    "https://www.aja.com/pdf/2025/AJA-Desktop-Software-v17.6-Installer_macOS_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "pcie",
  "n": "No setup over PCIe on a Mac",
  "who": "maker",
  "now": "open",
  "ver": "Software 17.6, macOS",
  "what": "AJA will add this later.",
  "fix": "Use the RJ45 connection for the setup.",
  "src": [
   [
    "AJA, desktop software release notes 17.6 (macOS)",
    "https://www.aja.com/pdf/2025/AJA-Desktop-Software-v17.6-Installer_macOS_ReleaseNotes.pdf"
   ]
  ]
 }
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "new-units",
  "n": "Newer units need newer Mini-Config",
  "who": "maker",
  "now": "design",
  "ver": "From assembly 107157-R5",
  "what": "These units work only with Mini-Config 2.26.7 or later.",
  "fix": "Look at \"Assembly\" on the Info tab, and use a new enough Mini-Config.",
  "c": "usb",
  "src": [
   [
    "AJA, Mini-Config 2.26.7 release notes",
    "https://www.aja.com/pdf/2023/AJA_Mini-Config_Release_Notes_v2.26.7.pdf"
   ]
  ]
 },
 {
  "id": "corrupt-audio",
  "n": "Audio damaged after input changes",
  "who": "maker",
  "now": "fixed",
  "ver": "Fixed in Mini-Config 2.26.7 (2023)",
  "what": "After a number of input changes, the embedded audio could get corrupted.",
  "fix": "Update the converter with Mini-Config 2.26.7 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.26.7 release notes",
    "https://www.aja.com/pdf/2023/AJA_Mini-Config_Release_Notes_v2.26.7.pdf"
   ]
  ]
 },
 {
  "id": "auto-lock",
  "n": "No lock on inputs 2 to 4 in auto mode",
  "who": "maker",
  "now": "fixed",
  "ver": "Fixed in Mini-Config 2.26.7 (2023)",
  "what": "In auto mode the converter would not lock to select inputs 2 to 4.",
  "fix": "Update the converter with Mini-Config 2.26.7 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.26.7 release notes",
    "https://www.aja.com/pdf/2023/AJA_Mini-Config_Release_Notes_v2.26.7.pdf"
   ]
  ]
 },
 {
  "id": "switch-art",
  "n": "Picture faults after switching between two sources",
  "who": "maker",
  "now": "fixed",
  "ver": "Fixed in Mini-Config 2.26.4 (2022)",
  "what": "Switching could cause long periods of visible faults in the video.",
  "fix": "Update the converter with Mini-Config 2.26.4 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.26.4 release notes",
    "https://www.aja.com/pdf/2022/AJA_Mini-Config_Release_Notes_v2.26.4.pdf"
   ]
  ]
 },
 {
  "id": "colours",
  "n": "Wrong colors with some formats",
  "who": "maker",
  "now": "fixed",
  "ver": "Fixed in Mini-Config 2.26.4 (2022)",
  "what": "Some combinations of picture format and SDI transport gave incorrect colors.",
  "fix": "Update the converter with Mini-Config 2.26.4 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.26.4 release notes",
    "https://www.aja.com/pdf/2022/AJA_Mini-Config_Release_Notes_v2.26.4.pdf"
   ]
  ]
 },
 {
  "id": "preset",
  "n": "Preset did not bring back the colorimetry",
  "who": "maker",
  "now": "fixed",
  "ver": "Fixed in Mini-Config 2.26.4 (2022)",
  "what": "A recalled preset set the colorimetry to auto instead of the saved setting.",
  "fix": "Update the converter with Mini-Config 2.26.4 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.26.4 release notes",
    "https://www.aja.com/pdf/2022/AJA_Mini-Config_Release_Notes_v2.26.4.pdf"
   ]
  ]
 },
 {
  "id": "quad-audio",
  "n": "Distorted audio from quad 3G to 12G",
  "who": "maker",
  "now": "fixed",
  "ver": "Fixed in Mini-Config 2.23.1 (2019)",
  "what": "The audio could be distorted when you converted from quad-link 3G-SDI to 12G-SDI.",
  "fix": "Update the converter with Mini-Config 2.23.1 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.23.1 release notes",
    "https://www.aja.com/pdf/2019/AJA_MiniConfig_v2.23.1_ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "compressed",
  "n": "Problems with Dolby audio and dual stream",
  "who": "maker",
  "now": "fixed",
  "ver": "Fixed in Mini-Config 2.26.5 (2023)",
  "what": "AJA fixed bugs in passing on compressed audio (AC-3 and E-AC-3) and in 3G-B dual stream.",
  "fix": "Update the converter with Mini-Config 2.26.5 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.26.5 release notes",
    "https://www.aja.com/pdf/2023/AJA_Mini-Config_Release_Notes_v2.26.5.pdf"
   ]
  ]
 },
 {
  "id": "bt2020",
  "n": "BT.709 was read as BT.2020",
  "who": "maker",
  "now": "fixed",
  "ver": "Fixed in Mini-Config 2.24.4 (2020)",
  "what": "The converter misread the color information in the SDI signal.",
  "fix": "Update the converter with Mini-Config 2.24.4 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.24.4 release notes",
    "https://www.aja.com/pdf/2020/AJA_Mini-Config_Release_Notes_v2.24.4.pdf"
   ]
  ]
 },
 {
  "id": "config-lost",
  "n": "Settings not always loaded at power-up",
  "who": "maker",
  "now": "fixed",
  "ver": "Improved in Mini-Config 2.24.4 (2020)",
  "what": "AJA changed the start of the converter so that all earlier settings load correctly.",
  "fix": "Update the converter with Mini-Config 2.24.4 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.24.4 release notes",
    "https://www.aja.com/pdf/2020/AJA_Mini-Config_Release_Notes_v2.24.4.pdf"
   ]
  ]
 },
 {
  "id": "audio-sdi1",
  "n": "Audio from inputs 2 to 4 needed a signal on SDI 1",
  "who": "maker",
  "now": "fixed",
  "ver": "Before Mini-Config 2.24.1 (2019)",
  "what": "You could use the audio of SDI input 2, 3 or 4 only with an active signal on SDI 1.",
  "fix": "Update the converter with Mini-Config 2.24.1 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.24.1 release notes",
    "https://www.aja.com/pdf/2019/AJA_Mini-Config_Release_Notes_v2.24.1.pdf"
   ]
  ]
 }
]});

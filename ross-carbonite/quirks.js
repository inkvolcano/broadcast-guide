/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "black",
  "n": "Black picture when cutting to a key",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 15.7.0",
  "what": "This was with certain media.",
  "fix": "Update to version 15.7.0 or later.",
  "src": [
   [
    "Ross, Carbonite release history to 15.7.0",
    "https://documentation.rossvideo.com/files/Manuals/Production%20Switchers/Carbonite/Upgrade%20Notes/Carbonite%20Black%20v15.7.0%20Release%20History.pdf"
   ]
  ]
 },
 {
  "id": "dis",
  "n": "Short faults in the picture",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 15.7.0",
  "what": "An internal maintenance process ran too often.",
  "fix": "Update to version 15.7.0 or later.",
  "src": [
   [
    "Ross, Carbonite release history to 15.7.0",
    "https://documentation.rossvideo.com/files/Manuals/Production%20Switchers/Carbonite/Upgrade%20Notes/Carbonite%20Black%20v15.7.0%20Release%20History.pdf"
   ]
  ]
 },
 {
  "id": "cc",
  "n": "Crash with large custom controls",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 15.5.2",
  "what": "",
  "fix": "Update to version 15.5.2 or later.",
  "src": [
   [
    "Ross, Carbonite release history to 15.7.0",
    "https://documentation.rossvideo.com/files/Manuals/Production%20Switchers/Carbonite/Upgrade%20Notes/Carbonite%20Black%20v15.7.0%20Release%20History.pdf"
   ]
  ]
 },
 {
  "id": "usb2",
  "n": "USB file removal slows or crashes it",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 15.6.0",
  "what": "This was when you removed many files at once.",
  "fix": "Update to version 15.6.0 or later.",
  "src": [
   [
    "Ross, Carbonite release history to 15.7.0",
    "https://documentation.rossvideo.com/files/Manuals/Production%20Switchers/Carbonite/Upgrade%20Notes/Carbonite%20Black%20v15.7.0%20Release%20History.pdf"
   ]
  ]
 },
 {
  "id": "mv",
  "n": "MultiViewer turns off",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 15.0.4",
  "what": "An illegal alpha source caused it.",
  "fix": "Update to version 15.0.4 or later.",
  "src": [
   [
    "Ross, Carbonite release history to 15.7.0",
    "https://documentation.rossvideo.com/files/Manuals/Production%20Switchers/Carbonite/Upgrade%20Notes/Carbonite%20Black%20v15.7.0%20Release%20History.pdf"
   ]
  ]
 },
 {
  "id": "inst",
  "n": "Installation settings are lost",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 7.3.4",
  "what": "This happened now and then at a restart.",
  "fix": "Update to version 7.3.4 or later.",
  "src": [
   [
    "Ross, Carbonite release history to 15.7.0",
    "https://documentation.rossvideo.com/files/Manuals/Production%20Switchers/Carbonite/Upgrade%20Notes/Carbonite%20Black%20v15.7.0%20Release%20History.pdf"
   ]
  ]
 },
 {
  "id": "boot",
  "n": "Does not start with a serial cable",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in version 15.7.0",
  "what": "A cable with only an RS-422/232 converter on the serial port can stop the start.",
  "fix": "Disconnect the cable, restart, and connect it again.",
  "src": [
   [
    "Ross, Carbonite 15.7.0 upgrade notes",
    "https://documentation.rossvideo.com/files/Manuals/Production%20Switchers/Carbonite/Upgrade%20Notes/Carbonite-Upgrade-Notes(4802DR-500-15.7.0).pdf"
   ]
  ]
 },
 {
  "id": "ip",
  "n": "Locked to 192.168.0.123",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in version 15.7.0",
  "what": "You cannot set a new IP address.",
  "fix": "Set DIP switch 3 inside the frame to ON (switch 1 on the Black Solo).",
  "src": [
   [
    "Ross, Carbonite 15.7.0 upgrade notes",
    "https://documentation.rossvideo.com/files/Manuals/Production%20Switchers/Carbonite/Upgrade%20Notes/Carbonite-Upgrade-Notes(4802DR-500-15.7.0).pdf"
   ]
  ]
 },
 {
  "id": "usb",
  "n": "USB stick gets damaged",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in version 15.7.0",
  "what": "This happens when you remove it while the switcher writes to it.",
  "fix": "Wait until writing is done.",
  "src": [
   [
    "Ross, Carbonite 15.7.0 upgrade notes",
    "https://documentation.rossvideo.com/files/Manuals/Production%20Switchers/Carbonite/Upgrade%20Notes/Carbonite-Upgrade-Notes(4802DR-500-15.7.0).pdf"
   ]
  ]
 },
 {
  "id": "loop",
  "n": "Timing errors on a looped signal",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in version 15.7.0",
  "what": "This can happen when an output goes back into an input.",
  "fix": "Put a frame synchronizer on that input.",
  "src": [
   [
    "Ross, Carbonite 15.7.0 upgrade notes",
    "https://documentation.rossvideo.com/files/Manuals/Production%20Switchers/Carbonite/Upgrade%20Notes/Carbonite-Upgrade-Notes(4802DR-500-15.7.0).pdf"
   ]
  ]
 }
]});

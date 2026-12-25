/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "joy",
  "n": "Joystick turned by 90 degrees",
  "who": "maker",
  "now": "fixed",
  "ver": "A small batch of Blue Pill units",
  "what": "These units left the factory with the joystick in the wrong direction.",
  "fix": "Connect the panel to the internet and update its hardware profile. SKAARHOJ must have your serial number on its list, so check with them first.",
  "src": [
   [
    "SKAARHOJ wiki, PTZ Extreme joystick",
    "https://wiki.skaarhoj.com/books/blue-pill-reactor/page/ptz-extreme-joystick-rotated-90"
   ]
  ]
 },
 {
  "id": "login",
  "n": "Login page does not let you in",
  "who": "maker",
  "now": "fixed",
  "ver": "Older Blue Pill software",
  "what": "Even with the right password, the login page can come back again and again.",
  "fix": "Use another web browser. Then update the software on the Settings tab.",
  "src": [
   [
    "SKAARHOJ wiki, Troubleshooting",
    "https://wiki.skaarhoj.com/books/blue-pill-reactor/chapter/troubleshooting"
   ]
  ]
 },
 {
  "id": "fall",
  "n": "Red message after an update",
  "who": "maker",
  "now": "open",
  "ver": "skaarOS newer than 1.3-pre1 with System Manager older than 1.0.7",
  "what": "The System Manager then runs in a fallback mode.",
  "fix": "Update system-manager and hardware-manager on the Packages page, then reboot.",
  "src": [
   [
    "SKAARHOJ wiki, Troubleshooting",
    "https://wiki.skaarhoj.com/books/blue-pill-reactor/chapter/troubleshooting"
   ]
  ]
 },
 {
  "id": "light",
  "n": "No lights on the panel",
  "who": "maker",
  "now": "design",
  "ver": "Blue Pill panels",
  "what": "The panel works, but the brightness is set too low. By default it follows the panel group.",
  "fix": "Raise the brightness in the group settings, or turn off the setting that follows the group.",
  "src": [
   [
    "SKAARHOJ wiki, Troubleshooting",
    "https://wiki.skaarhoj.com/books/blue-pill-reactor/chapter/troubleshooting"
   ]
  ]
 },
 {
  "id": "wait",
  "n": "Do not cut the power at \"Wait Please!\"",
  "who": "maker",
  "now": "design",
  "ver": "Blue Pill panels",
  "what": "The panel is then writing its start animation. Cutting the power can damage the chip for good.",
  "fix": "Wait until the panel works again.",
  "src": [
   [
    "SKAARHOJ wiki, Troubleshooting",
    "https://wiki.skaarhoj.com/books/blue-pill-reactor/chapter/troubleshooting"
   ]
  ]
 },
 {
  "id": "roll",
  "n": "No way back to an older skaarOS",
  "who": "maker",
  "now": "design",
  "ver": "Blue Pill panels",
  "what": "It is not possible, even when the whole system is written again.",
  "src": [
   [
    "SKAARHOJ wiki, Troubleshooting",
    "https://wiki.skaarhoj.com/books/blue-pill-reactor/chapter/troubleshooting"
   ]
  ]
 }
]});

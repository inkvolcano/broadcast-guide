/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "sysdwn",
  "n": "\"kernel sysdwn\" message and no control",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in V5.91",
  "what": "After an unexpected error the console can show this message and stop working. After the restart all settings are back to default, and the Dante port is on DAISY CHAIN.",
  "fix": "Back up your data regularly. With a redundant network, unplug the Dante cable before you set Dante again.",
  "src": [
   [
    "Yamaha, QL5 firmware V5.91 notes",
    "https://usa.yamaha.com/support/updates/ql5-firm.html"
   ]
  ]
 },
 {
  "id": "network",
  "n": "\"NETWORK AUDIO MODULE FAILED\" at start",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in V5.91",
  "what": "This message rarely shows when the console and other Dante devices are turned on at the same time.",
  "fix": "Restart the console.",
  "src": [
   [
    "Yamaha, QL5 firmware V5.91 notes",
    "https://usa.yamaha.com/support/updates/ql5-firm.html"
   ]
  ]
 },
 {
  "id": "dvs",
  "n": "Dante Virtual Soundcard patch is lost",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in V5.91",
  "what": "A patch made with Dante Controller may not come back correctly after a restart.",
  "fix": "Patch it again. On Windows use version 3.2.0 or later: with older versions the console cannot patch above channel 41.",
  "src": [
   [
    "Yamaha, QL5 firmware V5.91 notes",
    "https://usa.yamaha.com/support/updates/ql5-firm.html"
   ]
  ]
 },
 {
  "id": "virtual",
  "n": "Device shows as VIRTUAL",
  "who": "maker",
  "now": "open",
  "ver": "With Dante Domain Manager, V5.91",
  "what": "An enrolled device rarely shows VIRTUAL on the DEVICE MOUNT page.",
  "fix": "Press REFRESH.",
  "src": [
   [
    "Yamaha, QL5 firmware V5.91 notes",
    "https://usa.yamaha.com/support/updates/ql5-firm.html"
   ]
  ]
 },
 {
  "id": "down",
  "n": "Going back to V5.70 can block the Dante module",
  "who": "maker",
  "now": "open",
  "ver": "From V5.80 or later, with Dante Domain Manager",
  "what": "The Dante module may stop working and can then not be controlled.",
  "fix": "Enroll the device again and restart it.",
  "src": [
   [
    "Yamaha, QL5 firmware V5.91 notes",
    "https://usa.yamaha.com/support/updates/ql5-firm.html"
   ]
  ]
 },
 {
  "id": "rio",
  "n": "Synchronization with Rio boxes not completed",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V5.91",
  "what": "The console and Rio series devices might not finish their synchronization.",
  "fix": "Update to V5.91 or later.",
  "src": [
   [
    "Yamaha, QL5 firmware V5.91 notes",
    "https://usa.yamaha.com/support/updates/ql5-firm.html"
   ]
  ]
 },
 {
  "id": "mute",
  "n": "Mute override lost at a scene recall",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V5.90",
  "what": "This happened with recall safe on and channels muted by a DCA group.",
  "fix": "Update to V5.90 or later.",
  "src": [
   [
    "Yamaha, QL5 firmware V5.91 notes",
    "https://usa.yamaha.com/support/updates/ql5-firm.html"
   ]
  ]
 },
 {
  "id": "mode",
  "n": "Dante devices cannot be controlled after a mode change",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V5.90",
  "what": "This happened after switching between Daisy Chain and Redundant with several models of Dante device mounted.",
  "fix": "Update to V5.90 or later.",
  "src": [
   [
    "Yamaha, QL5 firmware V5.91 notes",
    "https://usa.yamaha.com/support/updates/ql5-firm.html"
   ]
  ]
 }
]});

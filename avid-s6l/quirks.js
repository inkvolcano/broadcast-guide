/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "usb",
  "n": "\"Not possible to restore\" message",
  "who": "maker",
  "now": "open",
  "ver": "VENUE 8.2 notes",
  "what": "Some USB drives of other brands give this error during a system restore.",
  "fix": "Use the original Avid drive. Avid also describes connecting the other drive through a USB hub.",
  "src": [
   [
    "Avid, VENUE 8.2 release notes",
    "https://api.meleven.de/out/sea/fa.2d.ba.AVIDVENUE8.2ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "down",
  "n": "Going back from VENUE 8 needs a fixed order",
  "who": "maker",
  "now": "design",
  "ver": "VENUE 8.x to 7.2.4 or earlier",
  "what": "Without the BIOS and BMC step first, the system can show \"Unrecognized VENUE System\".",
  "fix": "Avid says to start VENUE 8.x again, shut down and then restore 7.2.4.",
  "src": [
   [
    "Avid, VENUE 8.2 release notes",
    "https://api.meleven.de/out/sea/fa.2d.ba.AVIDVENUE8.2ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "waves",
  "n": "Old Waves software does not work",
  "who": "maker",
  "now": "design",
  "ver": "VENUE 7.1 and later",
  "what": "VENUE 7.1 needs Waves V14 or later, and Waves V15 needs VENUE 8.0 or later.",
  "src": [
   [
    "Avid, VENUE 8.2 release notes",
    "https://api.meleven.de/out/sea/fa.2d.ba.AVIDVENUE8.2ReleaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "ilok",
  "n": "Do not install iLok License Manager",
  "who": "maker",
  "now": "design",
  "ver": "VENUE 5.0",
  "what": "Avid says that it is not supported on the S6L.",
  "src": [
   [
    "Avid, VENUE 5.0 Read Me",
    "https://studylib.es/doc/6266654/venue-5.0-read-me"
   ]
  ]
 },
 {
  "id": "vnc",
  "n": "No mouse or keyboard over Chicken VNC",
  "who": "maker",
  "now": "open",
  "ver": "VENUE 5.0",
  "what": "With this program, ECx could not control the S6L.",
  "fix": "Connect a mouse to the S6L and use the VNC program of the Mac.",
  "src": [
   [
    "Avid, VENUE 5.0 Read Me",
    "https://studylib.es/doc/6266654/venue-5.0-read-me"
   ]
  ]
 }
]});

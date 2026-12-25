/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "sxs",
  "n": "Slow start with SxS PRO+ cards",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 11.1.1",
  "what": "Starting and stopping takes about 1 to 2 seconds longer than with an SxS PRO card.",
  "src": [
   [
    "ARRI, ALEXA Classic SUP 11.1.1 release notes",
    "https://www.Arri.com/resource/blob/76236/96f408f0b7c0f74b4e5b2cc733d956f0/alexa-classic-sup-11-1-1-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "pow",
  "n": "Damaged clip after a power loss",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 11.1.1",
  "what": "This is when the power fails during a recording.",
  "fix": "Copy the card at once and check the last clip.",
  "src": [
   [
    "ARRI, ALEXA Classic SUP 11.1.1 release notes",
    "https://www.Arri.com/resource/blob/76236/96f408f0b7c0f74b4e5b2cc733d956f0/alexa-classic-sup-11-1-1-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "tc",
  "n": "Timecode goes back to zero",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 11.1.1",
  "what": "This is after a restart, with INT FREE RUN and a sensor speed that differs from the project speed.",
  "src": [
   [
    "ARRI, ALEXA Classic SUP 11.1.1 release notes",
    "https://www.Arri.com/resource/blob/76236/96f408f0b7c0f74b4e5b2cc733d956f0/alexa-classic-sup-11-1-1-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "rec",
  "n": "REC OUT changes by itself",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 11.1.1",
  "what": "Changing the SxS recording resolution can set it back to the MON OUT copy.",
  "fix": "Set REC OUT last.",
  "src": [
   [
    "ARRI, ALEXA Classic SUP 11.1.1 release notes",
    "https://www.Arri.com/resource/blob/76236/96f408f0b7c0f74b4e5b2cc733d956f0/alexa-classic-sup-11-1-1-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "log",
  "n": "REC OUT stays in Log C",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 11.1.1",
  "what": "This is when a user button switches the MON OUT gamma and REC OUT shows its copy.",
  "fix": "Set the REC OUT gamma in the menu.",
  "src": [
   [
    "ARRI, ALEXA Classic SUP 11.1.1 release notes",
    "https://www.Arri.com/resource/blob/76236/96f408f0b7c0f74b4e5b2cc733d956f0/alexa-classic-sup-11-1-1-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "alura",
  "n": "ALURA lens data drops out",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 11.1.1",
  "what": "This happens when a ring is turned very fast.",
  "fix": "Turn the ring once at normal speed.",
  "src": [
   [
    "ARRI, ALEXA Classic SUP 11.1.1 release notes",
    "https://www.Arri.com/resource/blob/76236/96f408f0b7c0f74b4e5b2cc733d956f0/alexa-classic-sup-11-1-1-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "crop",
  "n": "2K playback is slightly cropped",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 11.1.1",
  "what": "This is in 16:9 ProRes. The recording itself is complete.",
  "src": [
   [
    "ARRI, ALEXA Classic SUP 11.1.1 release notes",
    "https://www.Arri.com/resource/blob/76236/96f408f0b7c0f74b4e5b2cc733d956f0/alexa-classic-sup-11-1-1-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "xr",
  "n": "XR Capture Drive stops responding",
  "who": "maker",
  "now": "fixed",
  "ver": "Before SUP 9.2, with the XR module",
  "what": "Some drives had to go to Codex.",
  "fix": "Later software updates the drive by itself.",
  "src": [
   [
    "ARRI, ALEXA Classic SUP 11.1 release notes",
    "https://www.Arri.com/resource/blob/76386/4f855f89c5ace85adaac6c84d0d98368/alexa-classic-sup-11-1-release-notes-data.pdf"
   ]
  ]
 }
]});

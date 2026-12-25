/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "automute",
  "n": "Timecode runs on after the start",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in version 4.60",
  "what": "The Auto-Mute timecode modes put out timecode for a few seconds after a start from a full shutdown.",
  "src": [
   [
    "Sound Devices, 664 support page",
    "https://support.sounddevices.com/hc/en-us/articles/46847819616411-664"
   ]
  ]
 },
 {
  "id": "delkin",
  "n": "Some Delkin cards give errors",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in version 4.60",
  "what": "CF 500x and 700x cards with \"KZ\" in the serial number can cause Media I/O errors. Cards with \"VB\" are approved.",
  "fix": "Do not use the \"KZ\" cards.",
  "src": [
   [
    "Sound Devices, 664 support page",
    "https://support.sounddevices.com/hc/en-us/articles/46847819616411-664"
   ]
  ]
 },
 {
  "id": "take",
  "n": "Takes disappear after renaming",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 4.60",
  "what": "This happened sometimes.",
  "fix": "Update to version 4.60 or later.",
  "src": [
   [
    "Sound Devices, 664 support page",
    "https://support.sounddevices.com/hc/en-us/articles/46847819616411-664"
   ]
  ]
 },
 {
  "id": "prog",
  "n": "Does not start with files from another mixer",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 4.50",
  "what": "Program files of the 633 or 688 could stop the 664 from starting.",
  "fix": "Update to version 4.50 or later.",
  "src": [
   [
    "Sound Devices, 664 support page",
    "https://support.sounddevices.com/hc/en-us/articles/46847819616411-664"
   ]
  ]
 },
 {
  "id": "setup",
  "n": "Locks up when restoring a setup file",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 4.00",
  "what": "",
  "fix": "Update to version 4.00 or later.",
  "src": [
   [
    "Sound Devices, 664 support page",
    "https://support.sounddevices.com/hc/en-us/articles/46847819616411-664"
   ]
  ]
 },
 {
  "id": "arm",
  "n": "CL-12 settings go back",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 3.10",
  "what": "Channel-off settings on the CL-12 reverted after a power cycle.",
  "fix": "Update to version 3.10 or later.",
  "src": [
   [
    "Sound Devices, 664 support page",
    "https://support.sounddevices.com/hc/en-us/articles/46847819616411-664"
   ]
  ]
 },
 {
  "id": "drain",
  "n": "Timecode backup battery drains",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 2.12",
  "what": "",
  "fix": "Update to version 2.12 or later.",
  "src": [
   [
    "Sound Devices, 664 support page",
    "https://support.sounddevices.com/hc/en-us/articles/46847819616411-664"
   ]
  ]
 },
 {
  "id": "meters",
  "n": "Frozen meters, then a lockup",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.04",
  "what": "",
  "fix": "Update to version 1.04 or later.",
  "src": [
   [
    "Sound Devices, 664 support page",
    "https://support.sounddevices.com/hc/en-us/articles/46847819616411-664"
   ]
  ]
 }
]});

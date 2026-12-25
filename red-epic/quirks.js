/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "ch",
  "n": "Sound channels 1 and 2 are swapped",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 6.3.47",
  "what": "RED says that this is so in all EPIC and SCARLET cameras.",
  "fix": "Update to 6.3.47 or later.",
  "src": [
   [
    "RED, switched audio channels",
    "https://support.reddigitalcinema.com/hc/en-us/articles/115009003127-DSMC-EPIC-SCARLET-CH1-and-CH2-Audio-Is-Switched-in-the-R3D-Clip"
   ]
  ]
 },
 {
  "id": "seven",
  "n": "7\" RED Touch LCD flickers",
  "who": "maker",
  "now": "open",
  "ver": "EPIC and SCARLET",
  "what": "It mostly shows as green horizontal streaks, now and then.",
  "fix": "Set the monitor output to 30 Hz.",
  "src": [
   [
    "RED, flickering 7\" LCD",
    "https://support.reddigitalcinema.com/hc/en-us/articles/360033493634-DSMC-Flickering-on-the-7-RED-Touch-LCD-for-EPIC-SCARLET"
   ]
  ]
 },
 {
  "id": "five",
  "n": "5\" RED Touch LCD does not start well",
  "who": "maker",
  "now": "open",
  "ver": "DSMC cameras",
  "what": "It can stay white, or half white and half black.",
  "fix": "Set the monitor to 30 Hz, or unplug it and plug it in again.",
  "src": [
   [
    "RED, 5.0\" LCD at startup",
    "https://support.reddigitalcinema.com/hc/en-us/articles/360034011193-DSMC-RED-Touch-5-0-LCD-Does-Not-Initialize-Properly-on-Startup"
   ]
  ]
 },
 {
  "id": "off",
  "n": "\"Improper Shutdown\" message",
  "who": "maker",
  "now": "design",
  "ver": "DSMC cameras",
  "what": "It shows when the power goes away too soon. RED says that it does not harm the camera.",
  "fix": "Wait at least 5 seconds after you turn the camera off.",
  "src": [
   [
    "RED, improper shutdown",
    "https://support.reddigitalcinema.com/hc/en-us/articles/1500008403781-DSMC-Improper-Shutdown"
   ]
  ]
 },
 {
  "id": "down",
  "n": "No way back to old firmware",
  "who": "maker",
  "now": "design",
  "ver": "Firmware 6.3.106",
  "what": "After this update the camera cannot go below 5.3.49, 6.0.44 or 6.2.25.",
  "src": [
   [
    "RED, firmware 6.3.106 notes",
    "https://www.reddigitalcinema.com/download/epic-dragon-firmware"
   ]
  ]
 }
]});

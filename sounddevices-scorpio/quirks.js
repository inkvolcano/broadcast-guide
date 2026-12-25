/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "lock",
  "n": "Locks up with Auto-Mute on Dante",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 11.00",
  "what": "This is about Dante outputs 17 to 32.",
  "fix": "Update to firmware 11.00 or later.",
  "src": [
   [
    "Sound Devices, 8-Series firmware history",
    "https://support.sounddevices.com/hc/en-us/articles/48997569964955-8-Series-Firmware"
   ]
  ]
 },
 {
  "id": "d16",
  "n": "Only 16 channels in Dante Controller",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 8.61",
  "what": "Version 8.60 hides receive channels 17 to 32.",
  "fix": "Update to firmware 8.61 or later.",
  "src": [
   [
    "Sound Devices, 8-Series firmware history",
    "https://support.sounddevices.com/hc/en-us/articles/48997569964955-8-Series-Firmware"
   ]
  ]
 },
 {
  "id": "a2",
  "n": "Output delay missing on A2",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 9.20",
  "what": "On the 10-pin A output the delay worked on one side only.",
  "fix": "Update to firmware 9.20 or later.",
  "src": [
   [
    "Sound Devices, 8-Series firmware history",
    "https://support.sounddevices.com/hc/en-us/articles/48997569964955-8-Series-Firmware"
   ]
  ]
 },
 {
  "id": "bus",
  "n": "Bus 10 routing lost",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 8.03",
  "what": "The Com Rtn routing did not survive a power cycle.",
  "fix": "Update to firmware 8.03 or later.",
  "src": [
   [
    "Sound Devices, 8-Series firmware history",
    "https://support.sounddevices.com/hc/en-us/articles/48997569964955-8-Series-Firmware"
   ]
  ]
 },
 {
  "id": "peak",
  "n": "Locks up without peak hold",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 6.10",
  "what": "The recorder stopped when peak hold of the meters was off.",
  "fix": "Update to firmware 6.10 or later.",
  "src": [
   [
    "Sound Devices, 8-Series firmware history",
    "https://support.sounddevices.com/hc/en-us/articles/48997569964955-8-Series-Firmware"
   ]
  ]
 }
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "lim",
  "n": "Limiter settings are lost",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 9.01",
  "what": "They were not kept over a power cycle.",
  "fix": "Update to firmware 9.01 or later.",
  "src": [
   [
    "Sound Devices, MixPre firmware history",
    "https://support.sounddevices.com/hc/en-us/articles/48997519712027-MixPre-Firmware"
   ]
  ]
 },
 {
  "id": "slate",
  "n": "Slate microphone mutes channels",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 9.01",
  "what": "It muted channels that were not routed.",
  "fix": "Update to firmware 9.01 or later.",
  "src": [
   [
    "Sound Devices, MixPre firmware history",
    "https://support.sounddevices.com/hc/en-us/articles/48997519712027-MixPre-Firmware"
   ]
  ]
 },
 {
  "id": "usb",
  "n": "USB outputs change in Custom mode",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 9.01",
  "what": "After a power cycle they were all set to Track L.",
  "fix": "Update to firmware 9.01 or later.",
  "src": [
   [
    "Sound Devices, MixPre firmware history",
    "https://support.sounddevices.com/hc/en-us/articles/48997519712027-MixPre-Firmware"
   ]
  ]
 },
 {
  "id": "aux",
  "n": "Aux gains change",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 9.00",
  "what": "This happened after playback or a power cycle.",
  "fix": "Update to firmware 9.00 or later.",
  "src": [
   [
    "Sound Devices, MixPre firmware history",
    "https://support.sounddevices.com/hc/en-us/articles/48997519712027-MixPre-Firmware"
   ]
  ]
 },
 {
  "id": "gap",
  "n": "Short interruptions in the sound",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 7.17",
  "what": "Sound Devices calls them rare.",
  "fix": "Update to firmware 7.17 or later.",
  "src": [
   [
    "Sound Devices, MixPre firmware history",
    "https://support.sounddevices.com/hc/en-us/articles/48997519712027-MixPre-Firmware"
   ]
  ]
 },
 {
  "id": "assist",
  "n": "MixAssist wrong after a power cycle",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 7.11",
  "what": "Sound Devices corrected how MixAssist behaves after a restart.",
  "fix": "Update to firmware 7.11 or later.",
  "src": [
   [
    "Sound Devices, MixPre firmware history",
    "https://support.sounddevices.com/hc/en-us/articles/48997519712027-MixPre-Firmware"
   ]
  ]
 },
 {
  "id": "lim32",
  "n": "Limiters wrong after a change to 32-bit float",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 7.00",
  "what": "The limiters needed a correction after the switch of bit depth.",
  "fix": "Update to firmware 7.00 or later.",
  "src": [
   [
    "Sound Devices, MixPre firmware history",
    "https://support.sounddevices.com/hc/en-us/articles/48997519712027-MixPre-Firmware"
   ]
  ]
 },
 {
  "id": "hdmi",
  "n": "HDMI trigger makes several recordings",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 6.00",
  "what": "One start signal from the camera could create multiple files.",
  "fix": "Update to firmware 6.00 or later.",
  "src": [
   [
    "Sound Devices, MixPre firmware history",
    "https://support.sounddevices.com/hc/en-us/articles/48997519712027-MixPre-Firmware"
   ]
  ]
 },
 {
  "id": "tcgap",
  "n": "Gap in LTC and timecode drift",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 4.01",
  "what": "The gap appeared where a recording was split.",
  "fix": "Update to firmware 4.01 or later.",
  "src": [
   [
    "Sound Devices, MixPre firmware history",
    "https://support.sounddevices.com/hc/en-us/articles/48997519712027-MixPre-Firmware"
   ]
  ]
 }
]});

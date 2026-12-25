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
    "Sound Devices, 633 support page",
    "https://support.sounddevices.com/hc/en-us/articles/46846939139995-633"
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
    "Sound Devices, 633 support page",
    "https://support.sounddevices.com/hc/en-us/articles/46846939139995-633"
   ]
  ]
 },
 {
  "id": "white",
  "n": "White noise with MixAssist",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 4.51",
  "what": "Sound Devices calls it rare. It was heard on the outputs and headphones.",
  "fix": "Update to version 4.51 or later.",
  "src": [
   [
    "Sound Devices, 633 support page",
    "https://support.sounddevices.com/hc/en-us/articles/46846939139995-633"
   ]
  ]
 },
 {
  "id": "take",
  "n": "Takes disappear after renaming",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 4.60",
  "what": "Sound Devices calls it rare.",
  "fix": "Update to version 4.60 or later.",
  "src": [
   [
    "Sound Devices, 633 support page",
    "https://support.sounddevices.com/hc/en-us/articles/46846939139995-633"
   ]
  ]
 },
 {
  "id": "names",
  "n": "Long file names cut off",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 4.50",
  "what": "This was on exFAT cards.",
  "fix": "Update to version 4.50 or later.",
  "src": [
   [
    "Sound Devices, 633 support page",
    "https://support.sounddevices.com/hc/en-us/articles/46846939139995-633"
   ]
  ]
 },
 {
  "id": "inf",
  "n": "Faders at the lowest point come back up",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 3.10",
  "what": "A fader set to minus infinity was not applied after a restart.",
  "fix": "Update to version 3.10 or later.",
  "src": [
   [
    "Sound Devices, 633 support page",
    "https://support.sounddevices.com/hc/en-us/articles/46846939139995-633"
   ]
  ]
 },
 {
  "id": "note",
  "n": "Locks up with a long note",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 2.11",
  "what": "The note had more than 200 characters.",
  "fix": "Update to version 2.11 or later.",
  "src": [
   [
    "Sound Devices, 633 support page",
    "https://support.sounddevices.com/hc/en-us/articles/46846939139995-633"
   ]
  ]
 },
 {
  "id": "date",
  "n": "Wrong dates on the card",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 2.11",
  "what": "This was on exFAT cards with more than 200 files.",
  "fix": "Update to version 2.11 or later.",
  "src": [
   [
    "Sound Devices, 633 support page",
    "https://support.sounddevices.com/hc/en-us/articles/46846939139995-633"
   ]
  ]
 },
 {
  "id": "sleep",
  "n": "Wrong output level after sleep",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.01",
  "what": "The level could be 10 to 20 dB too low, or sometimes too high.",
  "fix": "Update to version 1.01 or later.",
  "src": [
   [
    "Sound Devices, 633 support page",
    "https://support.sounddevices.com/hc/en-us/articles/46846939139995-633"
   ]
  ]
 }
]});

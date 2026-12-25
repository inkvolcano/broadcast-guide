/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'24 Dec 2026',items:[
 {
  "id": "reverb",
  "n": "Reverb stays on",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.24",
  "what": "This happened after a short press on AUDIO EFFECTS with ASSIGN set to REVERB and SW MODE set to MOMENTARY.",
  "fix": "Update to version 1.24.",
  "src": [
   [
    "Roland, VR-1HD version history",
    "https://proav.roland.com/de/support/by_product/vr-1hd/updates_drivers/f85d7818-5533-44f4-ace5-2a942a1137ac/"
   ]
  ]
 },
 {
  "id": "cut",
  "n": "Broken picture at 0.0 seconds",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.23",
  "what": "The video was damaged during a transition with the transition time set to 0.0 seconds.",
  "fix": "Update to version 1.23 or later.",
  "src": [
   [
    "Roland, VR-1HD version history",
    "https://proav.roland.com/de/support/by_product/vr-1hd/updates_drivers/f85d7818-5533-44f4-ace5-2a942a1137ac/"
   ]
  ]
 },
 {
  "id": "obs",
  "n": "OBS: sound drifts and drops out",
  "who": "single",
  "now": "open",
  "ver": "October 2019, Windows",
  "what": "Over long sessions the sound fell behind. OBS read the USB sound as 44.1 kHz, while Windows showed 48 kHz.",
  "fix": "The user set the OBS output to 44.1 kHz, and it held in a test of two hours.",
  "src": [
   [
    "OBS forum, 31 October 2019",
    "https://obsproject.com/forum/threads/obs-interprets-audio-sample-rate-wrongly-causes-desync.112064/latest"
   ]
  ]
 },
 {
  "id": "sync",
  "n": "Sound and picture out of sync",
  "who": "maker",
  "now": "design",
  "ver": "No version given",
  "what": "Roland explains that delay is set in two places: at each audio input, and at the AUX bus and the USB stream.",
  "fix": "Record a hand clap, measure the difference and set the matching DELAY.",
  "src": [
   [
    "Roland support, May 2023",
    "https://support.roland.com/hc/en-us/articles/360051304052-VR-1HD-How-to-Synchronize-Audio-with-Video"
   ]
  ]
 }
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "webapp",
  "n": "Settings web app needs version 2.11",
  "who": "maker",
  "now": "design",
  "ver": "From August 2025",
  "what": "The server of the web app for Stream & Record, SRT Out and SRT In settings changed. Older versions cannot keep using the web app.",
  "fix": "Update to version 2.11 or later.",
  "src": [
   [
    "Roland, SR-20HD System Program update history",
    "https://proav.roland.com/global/support/by_product/sr-20hd/updates_drivers/3f62a6ad-c6f7-4a14-9593-4212c4d6149c/"
   ]
  ]
 },
 {
  "id": "safety",
  "n": "Safety Image is reset by an update",
  "who": "maker",
  "now": "design",
  "ver": "Updates from a version before 1.20",
  "what": "After the update, the Safety Image is back to the factory picture.",
  "fix": "Import your own picture again.",
  "src": [
   [
    "Roland, SR-20HD System Program update history",
    "https://proav.roland.com/global/support/by_product/sr-20hd/updates_drivers/3f62a6ad-c6f7-4a14-9593-4212c4d6149c/"
   ]
  ]
 },
 {
  "id": "sdcard",
  "n": "SD card is not recognized",
  "who": "maker",
  "now": "part",
  "ver": "Version 2.10 and later has a setting for this",
  "what": "Roland added a second way to read the card, for when the unit does not recognize it.",
  "fix": "Press MENU, choose SD Card/USB Memory, then SD Card Access Type, and change the value. Restart the unit. Roland says that this might help.",
  "c": "sd",
  "src": [
   [
    "Roland, SR-20HD System Program update history",
    "https://proav.roland.com/global/support/by_product/sr-20hd/updates_drivers/3f62a6ad-c6f7-4a14-9593-4212c4d6149c/"
   ]
  ]
 },
 {
  "id": "quality",
  "n": "Picture quality changes every few seconds",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 2.00 (September 2024)",
  "what": "The quality of streamed or recorded video sometimes changed for a moment, at intervals of several seconds.",
  "fix": "Update to version 2.00 or later.",
  "c": "strm",
  "src": [
   [
    "Roland, SR-20HD System Program update history",
    "https://proav.roland.com/global/support/by_product/sr-20hd/updates_drivers/3f62a6ad-c6f7-4a14-9593-4212c4d6149c/"
   ]
  ]
 },
 {
  "id": "player",
  "n": "Video Player is not smooth",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 2.00 (September 2024)",
  "what": "Some video files did not play smoothly.",
  "fix": "Update to version 2.00 or later.",
  "src": [
   [
    "Roland, SR-20HD System Program update history",
    "https://proav.roland.com/global/support/by_product/sr-20hd/updates_drivers/3f62a6ad-c6f7-4a14-9593-4212c4d6149c/"
   ]
  ]
 },
 {
  "id": "loop",
  "n": "Sound loops in the stream or recording",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.31 (December 2023)",
  "what": "In rare cases, the sound was disturbed with looping.",
  "fix": "Update to version 1.31 or later.",
  "src": [
   [
    "Roland, SR-20HD System Program update history",
    "https://proav.roland.com/global/support/by_product/sr-20hd/updates_drivers/3f62a6ad-c6f7-4a14-9593-4212c4d6149c/"
   ]
  ]
 },
 {
  "id": "noise",
  "n": "Noise in the STILL 1 picture",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.20 (May 2023)",
  "what": "The picture sometimes had noise when you changed the type of STILL 1, or switched between stills and video files.",
  "fix": "Update to version 1.20 or later.",
  "src": [
   [
    "Roland, SR-20HD System Program update history",
    "https://proav.roland.com/global/support/by_product/sr-20hd/updates_drivers/3f62a6ad-c6f7-4a14-9593-4212c4d6149c/"
   ]
  ]
 }
]});

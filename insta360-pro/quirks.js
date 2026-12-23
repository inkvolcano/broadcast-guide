/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "heat",
  "n": "Can get too hot while recording",
  "who": "maker",
  "now": "design",
  "what": "Insta360 says to stop when the camera overheats. It is made for 0 to 40 °C.",
  "fix": "Put it in a place with moving air and wait until it has cooled down.",
  "src": [
   [
    "Insta360 support, Pro common problems",
    "https://onlinemanual.insta360.com/pro1/en-us/faq/others"
   ]
  ]
 },
 {
  "id": "card",
  "n": "Insufficient speed message while recording",
  "who": "maker",
  "now": "open",
  "what": "The camera can say this about the memory card during a recording.",
  "fix": "Stop recording and format the card as exFAT. From firmware V200 the camera can do that.",
  "src": [
   [
    "Insta360 support, Pro common problems",
    "https://onlinemanual.insta360.com/pro1/en-us/faq/others"
   ]
  ]
 },
 {
  "id": "mic",
  "n": "Noise or no sound from an external microphone",
  "who": "maker",
  "now": "design",
  "what": "Only microphones at mic level work, on a two-part or three-part 3.5 mm plug. A line-level device can give noise. A four-part plug is not supported.",
  "fix": "Use a microphone with a two-part or three-part plug.",
  "src": [
   [
    "Insta360 support, Pro common problems",
    "https://onlinemanual.insta360.com/pro1/en-us/faq/others"
   ]
  ]
 },
 {
  "id": "height",
  "n": "One sound channel is missing after stitching",
  "who": "maker",
  "now": "design",
  "what": "The four microphones are at the same height, so there is no vertical sound. Insta360 calls this normal.",
  "src": [
   [
    "Insta360 support, Pro common problems",
    "https://onlinemanual.insta360.com/pro1/en-us/faq/others"
   ]
  ]
 },
 {
  "id": "gps",
  "n": "GPS module finds no position",
  "who": "maker",
  "now": "design",
  "ver": "Google Street View",
  "what": "The signal is weak indoors, and other electronic devices disturb the module.",
  "fix": "Check that the module is tight, and keep it away from the camera and other electronics.",
  "src": [
   [
    "Insta360 support, Pro common problems",
    "https://onlinemanual.insta360.com/pro1/en-us/faq/others"
   ]
  ]
 },
 {
  "id": "jitter",
  "n": "Timelapse picture jitters",
  "who": "maker",
  "now": "open",
  "what": "Insta360 says that the gyro correction causes jitter in a timelapse.",
  "fix": "Without gyro correction, check for a shaking floor or tripod.",
  "src": [
   [
    "Insta360 support, Pro common problems",
    "https://onlinemanual.insta360.com/pro1/en-us/faq/others"
   ]
  ]
 },
 {
  "id": "firmware",
  "n": "Update file is not found",
  "who": "maker",
  "now": "design",
  "what": "The camera looks for a file with the name Insta360_Pro_Update.bin.",
  "fix": "Delete the old file from the card first, and do not rename the new one.",
  "src": [
   [
    "Insta360 support, Pro common problems",
    "https://onlinemanual.insta360.com/pro1/en-us/faq/others"
   ]
  ]
 }
]});

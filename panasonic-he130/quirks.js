/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "drop",
  "n": "Dropped frames with NDI|HX",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 2.31",
  "what": "Frames were dropped in the network stream in NDI|HX mode.",
  "fix": "Update to version 2.31 or later.",
  "src": [
   [
    "Panasonic, AW-HE130 firmware 2.31, June 2018",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/he130/0231he130.htm"
   ]
  ]
 },
 {
  "id": "jpeg",
  "n": "JPEG stream next to NDI|HX can drop frames",
  "who": "maker",
  "now": "design",
  "ver": "NDI|HX mode",
  "what": "Panasonic says not to connect apps or devices that use JPEG streaming when you use NDI|HX, because frames may be dropped.",
  "src": [
   [
    "Panasonic, AW-HE130 firmware 2.31, June 2018",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/he130/0231he130.htm"
   ]
  ]
 },
 {
  "id": "complex",
  "n": "NDI|HX stream fails with very complicated pictures",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 2.36",
  "what": "The stream could not finish with very complicated pictures. Panasonic says that these are rarely used.",
  "fix": "Update to version 2.36 or later.",
  "src": [
   [
    "Panasonic, AW-HE130 firmware 2.36, March 2019",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/he130/0236he130.htm"
   ]
  ]
 },
 {
  "id": "rtsp",
  "n": "Stream stops because RTSP is lost",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 2.23",
  "what": "On rare occasions the RTSP connection was lost and the video stream stopped.",
  "fix": "Update to version 2.23 or later.",
  "src": [
   [
    "Panasonic, AW-HE130 firmware 2.23, February 2018",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/he130/0223he130.htm"
   ]
  ]
 },
 {
  "id": "sync",
  "n": "HD-SDI out of sync with 720p",
  "who": "maker",
  "now": "fixed",
  "ver": "Update of April 2017",
  "what": "This happened at 720/59p or 50p, with a 720/59p tri-level reference and the horizontal phase on the plus side.",
  "fix": "Update the firmware.",
  "src": [
   [
    "Panasonic, AW-HE130 firmware of April 2017",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/he130/0201he130.htm"
   ]
  ]
 },
 {
  "id": "delay",
  "n": "Picture later than the sound when hanging",
  "who": "maker",
  "now": "fixed",
  "ver": "Update of April 2017",
  "what": "The picture came one field late with the camera in the hanging position and Smart Picture Flip on Auto.",
  "fix": "Update the firmware.",
  "src": [
   [
    "Panasonic, AW-HE130 firmware of April 2017",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/he130/0201he130.htm"
   ]
  ]
 },
 {
  "id": "ois",
  "n": "Stabilizer does not work just after the start",
  "who": "maker",
  "now": "fixed",
  "ver": "Update of April 2015",
  "what": "For some time after power on, the optical image stabilizer did not work.",
  "fix": "Update the firmware.",
  "src": [
   [
    "Panasonic, AW-HE130 firmware of April 2015",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/he130/0108he130.htm"
   ]
  ]
 },
 {
  "id": "ndi",
  "n": "NDI|HX upgrade is no longer sold",
  "who": "maker",
  "now": "design",
  "ver": "Since 31 December 2025",
  "what": "Panasonic has no free NDI firmware for this camera, and the maker of NDI stopped selling the upgrade licenses.",
  "fix": "If you already have a license, use firmware 2.23 or later.",
  "src": [
   [
    "Panasonic, AW-HE130 software updates",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/upghe130_e.htm"
   ]
  ]
 }
]});

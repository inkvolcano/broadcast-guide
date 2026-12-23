/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "usb",
  "n": "Computer does not find the camera on USB",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.47",
  "what": "With USB (Zoom) set, the computer might not find the camera after certain steps.",
  "fix": "Update to version 1.47 or later.",
  "src": [
   [
    "Panasonic, AW-UE20 and AW-HE20 firmware 1.47, January 2026",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ue20/0147_ue20.htm"
   ]
  ]
 },
 {
  "id": "domain",
  "n": "Web screen does not work with a domain name",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.27",
  "what": "This could happen when the camera had a domain name in place of an IP address.",
  "fix": "Update to version 1.27 or later.",
  "src": [
   [
    "Panasonic, AW-UE20 and AW-HE20 firmware 1.27, June 2024",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ue20/0127_ue20.htm"
   ]
  ]
 },
 {
  "id": "busy",
  "n": "Busy error with pan, tilt and zoom commands",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.25",
  "what": "A command sent while the camera was working could get a busy error.",
  "fix": "Update to version 1.25 or later.",
  "src": [
   [
    "Panasonic, AW-UE20 and AW-HE20 firmware 1.25, September 2023",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ue20/0125_ue20.htm"
   ]
  ]
 },
 {
  "id": "mjpeg",
  "n": "M-JPEG commands fail in Edge or Chrome",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.25",
  "what": "The CGI commands for M-JPEG might not work in certain browsers.",
  "fix": "Update to version 1.25 or later.",
  "src": [
   [
    "Panasonic, AW-UE20 and AW-HE20 firmware 1.25, September 2023",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ue20/0125_ue20.htm"
   ]
  ]
 },
 {
  "id": "update104",
  "n": "Update from version 1.04 does not finish",
  "who": "maker",
  "now": "part",
  "ver": "Updates from version 1.04",
  "what": "The update may not end normally. A recovery was added in version 1.22.",
  "fix": "Unplug the power cable and plug it in again. Then wait 7 to 8 minutes for the recovery.",
  "src": [
   [
    "Panasonic, AW-UE20 and AW-HE20 firmware 1.22, February 2023",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ue20/0122_ue20.htm"
   ]
  ]
 },
 {
  "id": "rtmp",
  "n": "Update deletes the RTMP address and stream key",
  "who": "maker",
  "now": "design",
  "ver": "Every update from the web page",
  "what": "The camera does not keep them.",
  "fix": "Write both down before you update.",
  "src": [
   [
    "Panasonic, AW-UE20 and AW-HE20 update notice",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ue20_note_e.htm"
   ]
  ]
 },
 {
  "id": "speed",
  "n": "Slower movement after a settings reset",
  "who": "maker",
  "now": "design",
  "ver": "Version 1.16 and later",
  "what": "After a reset, PT Speed Mode is Slow and Preset Speed is 14. Before, it was the same as Fast, and 20.",
  "fix": "Set PT Speed Mode to Fast.",
  "src": [
   [
    "Panasonic, AW-UE20 and AW-HE20 firmware 1.16, August 2022",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ue20/0116_ue20.htm"
   ]
  ]
 },
 {
  "id": "edges",
  "n": "Dark edges in the picture",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.16",
  "what": "The outer edges could be darker than the center. Panasonic says this was improved.",
  "fix": "Update to version 1.16 or later.",
  "src": [
   [
    "Panasonic, AW-UE20 and AW-HE20 firmware 1.16, August 2022",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ue20/0116_ue20.htm"
   ]
  ]
 },
 {
  "id": "lr",
  "n": "Left and right sound swapped when hanging",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.16",
  "what": "The left and right line input could be swapped with the Hanging setting.",
  "fix": "Update to version 1.16 or later.",
  "src": [
   [
    "Panasonic, AW-UE20 and AW-HE20 firmware 1.16, August 2022",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ue20/0116_ue20.htm"
   ]
  ]
 }
]});

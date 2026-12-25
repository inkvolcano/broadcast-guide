/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'24 Dec 2026',items:[
 {
  "id": "usb",
  "n": "USB picture stops after a while",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.57",
  "what": "At 59.94 Hz some programs, such as Skype for Business, also got no picture.",
  "fix": "Update to version 1.57 or later.",
  "src": [
   [
    "Panasonic, AW-UE4 version 1.57",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ue4/0157_ue4.htm"
   ]
  ]
 },
 {
  "id": "web",
  "n": "Can stop while you use its web page",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.57",
  "what": "Operating the web screen could make the camera stop working.",
  "fix": "Update to version 1.57 or later.",
  "src": [
   [
    "Panasonic, AW-UE4 version 1.57",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ue4/0157_ue4.htm"
   ]
  ]
 },
 {
  "id": "upd",
  "n": "May not work well after an update",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 1.33",
  "what": "This fault came from the firmware update itself.",
  "fix": "Update to version 1.33 or later.",
  "src": [
   [
    "Panasonic, AW-UE4 version 1.33",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ue4/0133_ue4.htm"
   ]
  ]
 },
 {
  "id": "lag",
  "n": "Two to three seconds behind in OBS",
  "who": "single",
  "now": "fixed",
  "ver": "OBS 26.1.0 on Ubuntu 20.04, USB, August 2021",
  "what": "The picture over HDMI had no such delay.",
  "fix": "The user switched on Close when inactive for this camera in OBS.",
  "src": [
   [
    "OBS forum, 7 August 2021",
    "https://obsproject.com/forum/threads/usb-connected-panasonic-aw-ue4-camera-lags-inside-obs.147035/"
   ]
  ]
 }
]});

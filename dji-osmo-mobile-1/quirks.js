/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "drift",
  "n": "Gimbal drifts in a motion timelapse",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 1.6.0.80",
  "what": "It could also center itself too early, and shake at the end of its tilt or pan range.",
  "fix": "Update to firmware 1.6.0.80 or later.",
  "src": [
   [
    "DJI release notes, 5 June 2017",
    "https://forum.dji.com/thread-99292-1-1.html"
   ]
  ]
 },
 {
  "id": "app",
  "n": "App crashes while recording",
  "who": "several",
  "now": "fixed",
  "ver": "DJI GO 3.0.0, October 2016",
  "what": "Video and timelapse recording could crash the app.",
  "fix": "Update to DJI GO 3.0.1. One user confirms that this solved the video crashes.",
  "src": [
   [
    "DJI forum, October 2016",
    "https://forum.dji.com/thread-67011-1-1.html"
   ]
  ]
 },
 {
  "id": "black",
  "n": "Black phone is not detected",
  "who": "several",
  "now": "design",
  "ver": "No version given",
  "what": "iFixit lists black phones and cases as a known problem for the phone sensor.",
  "fix": "Cover the sensor with white paper or use a lighter case.",
  "src": [
   [
    "iFixit, Osmo Mobile troubleshooting",
    "https://www.ifixit.com/Wiki/Osmo_Mobile_Camera_Stabilizer_Troubleshooting"
   ]
  ]
 }
]});

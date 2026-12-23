/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "self-stop",
  "n": "Starts and stops recording by itself",
  "who": "maker",
  "now": "open",
  "ver": "Firmware not given",
  "what": "Dust or dirt in the USB port can make the camera think that a device is connected.",
  "fix": "Check that the USB port is clean.",
  "src": [
   [
    "Insta360 support, camera stops recording",
    "https://onlinemanual.insta360.com/x3/en-us/troubleshooting/recording-issue/stop-recording"
   ]
  ]
 },
 {
  "id": "voice-gesture",
  "n": "Recording stops unexpectedly",
  "who": "maker",
  "now": "open",
  "ver": "Firmware not given",
  "what": "Insta360 lists heat as the first thing to check.",
  "fix": "Update the firmware, then turn off Voice Control and Gesture Control. The last step is a factory reset.",
  "src": [
   [
    "Insta360 support, camera stops recording",
    "https://onlinemanual.insta360.com/x3/en-us/troubleshooting/recording-issue/stop-recording"
   ]
  ]
 },
 {
  "id": "heat",
  "n": "Can stop recording when hot",
  "who": "maker",
  "now": "design",
  "ver": "Hot places, or used while charging",
  "what": "The camera stops recording to protect itself. Using it while it charges adds heat.",
  "fix": "Record in moving air, and avoid long use in hot places.",
  "src": [
   [
    "Insta360 support, heating and overheating",
    "https://onlinemanual.insta360.com/x3/en-us/troubleshooting/heating/over-heating"
   ]
  ]
 },
 {
  "id": "bike",
  "n": "Crashes only while cycling",
  "who": "maker",
  "now": "open",
  "ver": "Firmware not given",
  "what": "Insta360 describes cameras that crash on a bike and work normally elsewhere.",
  "fix": "Check that the card is UHS-I, V30 or faster and exFAT, format it, and try another battery. If that does not help, Insta360 asks you to send the camera in, with the vibration damper if you use one.",
  "src": [
   [
    "Insta360 support, camera crashing",
    "https://onlinemanual.insta360.com/x3/en-us/troubleshooting/freezing/camera"
   ]
  ]
 },
 {
  "id": "preview-blur",
  "n": "Preview looks blurry, export is sharp",
  "who": "maker",
  "now": "design",
  "ver": "Firmware not given",
  "what": "The camera compresses the picture for playback. Your recording keeps its quality.",
  "fix": "Judge the exported file.",
  "src": [
   [
    "Insta360 support, blurry media",
    "https://onlinemanual.insta360.com/x3/en-us/troubleshooting/image/blurry"
   ]
  ]
 },
 {
  "id": "guard-mode",
  "n": "Visible seam in the camera preview",
  "who": "maker",
  "now": "design",
  "ver": "With or without lens guards",
  "what": "The two halves may not join well on the camera screen when the Lens Guards Mode does not match what is on the camera.",
  "fix": "Check Lens Guards Mode in the shortcut menu. The app and Insta360 Studio join the picture better than the camera does.",
  "src": [
   [
    "Insta360 support, stitching issues",
    "https://onlinemanual.insta360.com/x3/en-us/troubleshooting/image/stitching"
   ]
  ]
 },
 {
  "id": "stiff",
  "n": "Buttons are harder to press in the cold",
  "who": "maker",
  "now": "design",
  "ver": "Cold weather",
  "what": "The waterproof material behind the buttons gets a little stiffer. It goes away when the camera is out of the cold.",
  "fix": "Press on the icon, or a little downward.",
  "src": [
   [
    "Insta360 support, buttons",
    "https://onlinemanual.insta360.com/x3/en-us/troubleshooting/button-screen/failure"
   ]
  ]
 },
 {
  "id": "wifi-5g",
  "n": "Phone does not find the camera's Wi-Fi",
  "who": "maker",
  "now": "design",
  "ver": "Phones without 5 GHz Wi-Fi",
  "what": "The phone may not be able to see 5 GHz Wi-Fi signals.",
  "fix": "Insta360 describes how to change the Wi-Fi frequency of the camera on its support page.",
  "src": [
   [
    "Insta360 support, X3 troubleshooting",
    "https://onlinemanual.insta360.com/x3/en-us/faq/troubleshooting"
   ]
  ]
 },
 {
  "id": "err-10000",
  "n": "\"Recording Stopped\" with code -10000",
  "who": "single",
  "now": "open",
  "ver": "After an update, version not given",
  "what": "One user says that recordings are interrupted with this message since a software update. The file is saved.",
  "fix": "Restarting the camera sometimes helped this user.",
  "src": [
   [
    "Insta360 forum, date not shown",
    "https://forums.insta360.com/section/14/post/45435/"
   ]
  ]
 },
 {
  "id": "gyro-serial",
  "n": "Settings lost, gyroscope error, no serial number",
  "who": "single",
  "now": "open",
  "ver": "After an update, version not given",
  "what": "One user has to set up the camera again after each restart, gets a gyroscope calibration error and sees an unknown serial number. A factory reset did not help.",
  "src": [
   [
    "Insta360 forum, date not shown",
    "https://forums.insta360.com/section/14/post/43504"
   ]
  ]
 }
]});

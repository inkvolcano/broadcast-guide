/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "busy",
  "n": "Other programs say the camera is in use",
  "who": "maker",
  "now": "design",
  "ver": "Windows; written for the Link series",
  "what": "While the preview in Link Controller is on, other programs may not see the camera, or say that it is in use.",
  "fix": "Turn off the preview in Link Controller. For effects, choose \"Insta360 Virtual Camera\" in the other program.",
  "src": [
   [
    "Insta360 support, camera cannot be added",
    "https://onlinemanual.insta360.com/link2/en-us/troubleshooting/connect/third-party-cannot-add"
   ]
  ]
 },
 {
  "id": "obs",
  "n": "Picture missing after a restart of OBS",
  "who": "maker",
  "now": "open",
  "ver": "Firmware not given; written for the Link series",
  "what": "OBS may not find the camera again by itself after each restart.",
  "fix": "Select the camera in its settings in OBS and click Activate.",
  "src": [
   [
    "Insta360 support, camera not recognized",
    "https://onlinemanual.insta360.com/link2/en-us/troubleshooting/connect/camera-cannot-detect"
   ]
  ]
 },
 {
  "id": "dock",
  "n": "Computer does not see the camera",
  "who": "maker",
  "now": "open",
  "ver": "Firmware not given; written for the Link series",
  "what": "Insta360 names the connection as the first thing to check.",
  "fix": "Connect it directly with the original cable, not through a dock. Try a USB 3.0 port, or on a desktop computer a USB 2.0 port at the back.",
  "src": [
   [
    "Insta360 support, common questions",
    "https://onlinemanual.insta360.com/link2pro/en-us/faq/common-usage-faqs"
   ]
  ]
 },
 {
  "id": "red",
  "n": "Light stays red",
  "who": "maker",
  "now": "open",
  "ver": "Firmware not given; written for the Link series",
  "what": "The camera may be too hot after long use, the gimbal may be blocked, or a part may be broken.",
  "fix": "Disconnect it and let it cool down, and check that nothing blocks the gimbal. Then try another USB port.",
  "src": [
   [
    "Insta360 support, solid red light",
    "https://onlinemanual.insta360.com/link/en-us/troubleshooting/indicator-light/red-light"
   ],
   [
    "Insta360 support, common questions",
    "https://onlinemanual.insta360.com/link2pro/en-us/faq/common-usage-faqs"
   ]
  ]
 },
 {
  "id": "virus",
  "n": "Antivirus program can block the virtual camera",
  "who": "maker",
  "now": "open",
  "ver": "Windows; written for the Link series",
  "what": "The driver of the virtual camera can be seen as a threat, and then the installation fails.",
  "fix": "Add Insta360 Link Controller to the list of trusted programs and install it again.",
  "src": [
   [
    "Insta360 support, virtual camera cannot be installed",
    "https://onlinemanual.insta360.com/link2/en-us/troubleshooting/virtual-camera/unable-install"
   ]
  ]
 },
 {
  "id": "sync",
  "n": "Sound and picture out of sync",
  "who": "maker",
  "now": "open",
  "ver": "Firmware not given; written for the Link series",
  "what": "This can happen in recordings, for example when the virtual camera needs more power than the computer has.",
  "fix": "Close other programs and use 1080p or 720p. Also try another video player.",
  "src": [
   [
    "Insta360 support, audio out of sync",
    "https://onlinemanual.insta360.com/link/en-us/troubleshooting/recording/out-of-sync"
   ]
  ]
 },
 {
  "id": "noise",
  "n": "More noise in 4K, HDR or with a filter",
  "who": "maker",
  "now": "design",
  "ver": "Firmware not given; written for the Link series",
  "what": "4K uses more sharpening and HDR brightens dark parts, so noise is easier to see. The default sharpening can also look too strong.",
  "fix": "Use more light, turn off HDR and filters, or lower Sharpness in Link Controller.",
  "src": [
   [
    "Insta360 support, poor picture quality",
    "https://onlinemanual.insta360.com/link/en-us/troubleshooting/recording/poor-image-quality"
   ]
  ]
 }
]});

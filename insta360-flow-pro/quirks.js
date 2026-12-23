/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "lights",
  "n": "All four lights flash quickly",
  "who": "maker",
  "now": "design",
  "what": "The gimbal was blocked, or the motor got too hot because the phone is not centered.",
  "fix": "Press any button after a block. Center the phone in the clamp.",
  "src": [
   [
    "Insta360 support, indicator lights",
    "https://onlinemanual.insta360.com/flow2pro/en-us/troubleshooting/indicator-light/gimbal"
   ]
  ]
 },
 {
  "id": "fpv",
  "n": "Slight tilt in FPV mode",
  "who": "maker",
  "now": "design",
  "what": "Insta360 calls a small tilt after some time normal in this mode.",
  "fix": "Use AUTO mode for a level picture.",
  "src": [
   [
    "Insta360 support, tilted gimbal",
    "https://onlinemanual.insta360.com/flow2pro/en-us/troubleshooting/gimbal/tilt"
   ]
  ]
 },
 {
  "id": "buttons",
  "n": "Some buttons do nothing in other camera apps",
  "who": "maker",
  "now": "design",
  "what": "On an iPhone, iOS blocks some gimbal buttons in the phone’s own camera app and in other apps. On Android it differs per phone.",
  "fix": "Use the Insta360 app, or check the compatibility list of Insta360.",
  "src": [
   [
    "Insta360 support, buttons",
    "https://onlinemanual.insta360.com/flow/en-us/troubleshooting/smart-wheel/failure"
   ]
  ]
 },
 {
  "id": "nfc",
  "n": "NFC pairing fails",
  "who": "maker",
  "now": "open",
  "ver": "iOS 18.3.0 and phones with a case",
  "what": "Insta360 names a fault in iOS 18.3.0. A thick case or metal near the sticker can also disturb pairing.",
  "fix": "Update iOS, and take the case off before pairing.",
  "src": [
   [
    "Insta360 support, NFC connection",
    "https://onlinemanual.insta360.com/flow2pro/en-us/troubleshooting/connect/nfc"
   ]
  ]
 },
 {
  "id": "se",
  "n": "iPhone SE is not supported for NFC pairing and tracking",
  "who": "maker",
  "now": "design",
  "what": "Insta360 asks for an iPhone 12 or newer. The SE series does not support this feature.",
  "src": [
   [
    "Insta360 support, NFC connection",
    "https://onlinemanual.insta360.com/flow2pro/en-us/troubleshooting/connect/nfc"
   ],
   [
    "Insta360 support, tracking with DockKit",
    "https://onlinemanual.insta360.com/flowpro/en-us/troubleshooting/track/tracking-anomalies"
   ]
  ]
 },
 {
  "id": "apps",
  "n": "No tracking in some apps",
  "who": "maker",
  "now": "design",
  "ver": "DockKit tracking",
  "what": "Tracking only works in apps on the DockKit list of Insta360.",
  "fix": "Check the list, or use the Insta360 app.",
  "src": [
   [
    "Insta360 support, tracking with DockKit",
    "https://onlinemanual.insta360.com/flowpro/en-us/troubleshooting/track/tracking-anomalies"
   ]
  ]
 }
]});

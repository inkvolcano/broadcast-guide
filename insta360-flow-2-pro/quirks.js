/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "modes",
  "n": "iPhone camera tracks only in Video mode",
  "who": "maker",
  "now": "design",
  "ver": "iOS 17",
  "what": "Photo, Portrait, Cinematic and Slow Motion modes need iOS 18.",
  "fix": "Set the camera to Video, or update the iPhone.",
  "src": [
   [
    "Insta360 support, tracking with DockKit",
    "https://onlinemanual.insta360.com/flow2pro/en-us/troubleshooting/track/abnormal"
   ],
   [
    "Insta360 support, third-party apps",
    "https://onlinemanual.insta360.com/flow2pro/en-us/operating-tutorials/compatibility/third-party"
   ]
  ]
 },
 {
  "id": "se",
  "n": "iPhone SE cannot track with DockKit",
  "who": "maker",
  "now": "design",
  "what": "The iPhone must be a 12 or newer, with iOS 17 or later. The SE series is not supported.",
  "src": [
   [
    "Insta360 support, tracking with DockKit",
    "https://onlinemanual.insta360.com/flow2pro/en-us/troubleshooting/track/abnormal"
   ]
  ]
 },
 {
  "id": "nfc",
  "n": "No pop-up when pairing by NFC",
  "who": "maker",
  "now": "fixed",
  "ver": "iOS 18.3.0",
  "what": "Insta360 says that this is a fault in iOS.",
  "fix": "Update iOS.",
  "src": [
   [
    "Insta360 support, NFC connection",
    "https://onlinemanual.insta360.com/flow2pro/en-us/troubleshooting/connect/nfc"
   ]
  ]
 },
 {
  "id": "case",
  "n": "NFC pairing blocked by a phone case",
  "who": "maker",
  "now": "design",
  "what": "A thick case or metal near the sticker can disturb it.",
  "fix": "Take the case off before pairing.",
  "src": [
   [
    "Insta360 support, NFC connection",
    "https://onlinemanual.insta360.com/flow2pro/en-us/troubleshooting/connect/nfc"
   ]
  ]
 },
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
  "id": "ai",
  "n": "AI Tracker does not follow or respond",
  "who": "maker",
  "now": "design",
  "ver": "With the AI Tracker",
  "what": "Insta360 says that the app must not be connected at the same time.",
  "fix": "Close the Insta360 app fully and check Bluetooth.",
  "src": [
   [
    "Insta360 support, AI Tracker",
    "https://onlinemanual.insta360.com/flow2pro/en-us/troubleshooting/track/ai"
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
  "id": "one",
  "n": "Phone cannot find the gimbal",
  "who": "maker",
  "now": "design",
  "what": "The gimbal connects to one phone at a time. Other phones do not see it then.",
  "fix": "Disconnect the first phone. To reset Bluetooth, hold the trigger and shutter buttons for three seconds.",
  "src": [
   [
    "Insta360 support, Bluetooth connection",
    "https://onlinemanual.insta360.com/flow2pro/en-us/troubleshooting/connect/bluetooth"
   ]
  ]
 },
 {
  "id": "yaw",
  "n": "Reported angle drifts after a while",
  "who": "single",
  "now": "open",
  "ver": "DockKit apps",
  "what": "An app developer saw the reported yaw go wrong by up to 45 degrees or more.",
  "fix": "The developer got it right again by turning the gimbal off and on.",
  "src": [
   [
    "Apple developer forum",
    "https://developer.apple.com/forums/thread/776713"
   ]
  ]
 },
 {
  "id": "samsung",
  "n": "Shaky with a Samsung phone",
  "who": "single",
  "now": "open",
  "ver": "Buyer review",
  "what": "One buyer calls it very jittery, also after calibration.",
  "src": [
   [
    "Best Buy, buyer reviews",
    "https://www.bestbuy.com/site/reviews/insta360-flow2-pro-gimbal-stabilizer-for-smartphones-with-built-in-selfie-stick-and-tripod-gray/6599487?page=5"
   ]
  ]
 }
]});

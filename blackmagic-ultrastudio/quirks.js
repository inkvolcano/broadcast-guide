/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "mac-ext",
  "n": "Mac does not find the device",
  "m": [
   "express-monitor-3g",
   "express-recorder-3g",
   "4k-mini"
  ],
  "who": "several",
  "now": "open",
  "ver": "Desktop Video 14.2 to 14.5 on macOS Sonoma and Sequoia, 2024 and 2025",
  "what": "Desktop Video Setup says that no device is detected, although the Mac itself sees it. Users name it for the UltraStudio Monitor 3G, Recorder 3G and 4K Mini.",
  "fix": "In System Settings, General, Login Items & Extensions, turn on the Driver Extensions and Camera Extensions of Desktop Video. This helped many users, but not all.",
  "src": [
   [
    "Blackmagic forum, topic of 2024 and 2025, Monitor 3G",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=1113584"
   ],
   [
    "Blackmagic forum, topic of 2024 and 2025, more models",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=1108662"
   ],
   [
    "Blackmagic forum, topic of 2024 and 2025, HD Mini and 4K Mini",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=1114087"
   ]
  ]
 },
 {
  "id": "v145",
  "n": "Desktop Video 14.5 did not see the 4K Mini",
  "m": [
   "4k-mini"
  ],
  "who": "several",
  "now": "open",
  "ver": "Desktop Video 14.5, March and April 2025",
  "what": "Two users could not use the 4K Mini with this version on a Mac.",
  "fix": "Both removed 14.5 and installed 14.3. One says that Blackmagic gave this advice.",
  "src": [
   [
    "Blackmagic forum, March and April 2025",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=1136175"
   ]
  ]
 },
 {
  "id": "freeze",
  "n": "Monitor 3G freezes on the first picture",
  "m": [
   "express-monitor-3g"
  ],
  "who": "several",
  "now": "open",
  "ver": "Desktop Video 14.4, also reported with 14.5",
  "what": "On a Mac the device was found, but the picture froze after the first frame.",
  "fix": "One user went back to Desktop Video 14.2.1.",
  "src": [
   [
    "Blackmagic forum, December 2024 to April 2025",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=1143124"
   ]
  ]
 },
 {
  "id": "cable",
  "n": "A normal USB-C cable does not work",
  "m": [
   "express-monitor-3g",
   "express-recorder-3g"
  ],
  "who": "several",
  "now": "design",
  "ver": "2021",
  "what": "Users got \"No Desktop Video Device Detected\" because they used a USB-C cable that was not a Thunderbolt cable.",
  "fix": "Use a real Thunderbolt 3 cable.",
  "c": "pc",
  "src": [
   [
    "Blackmagic forum, topic of 2020 and 2021",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=771953"
   ]
  ]
 },
 {
  "id": "rec-audio",
  "n": "No sound from HDMI in Windows",
  "m": [
   "express-recorder-3g"
  ],
  "who": "single",
  "now": "open",
  "ver": "Windows 11, May 2025",
  "what": "One user could choose the Recorder 3G as sound source, but got no sound. A camera set to PAL was also shown as NTSC.",
  "src": [
   [
    "Blackmagic forum, May 2025",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=1149699"
   ]
  ]
 }
]});

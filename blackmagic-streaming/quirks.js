/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "magenta",
  "n": "Wrong colours in the stream",
  "m": [
   "web-presenter-hd"
  ],
  "who": "several",
  "now": "open",
  "ver": "Firmware 2.0 to 3.0, 2021 and 2022",
  "what": "Users saw a green or grey cast on the stream. After the update to 2.1 or 3.0 it became a strong magenta cast. Firmware 2.1 says it improves work with Rec. 2020 video.",
  "src": [
   [
    "Blackmagic forum, topic of March 2021 to December 2022",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=910222"
   ]
  ]
 },
 {
  "id": "on-air",
  "n": "On Air, but nothing arrives at YouTube",
  "m": [
   "web-presenter-hd"
  ],
  "who": "several",
  "now": "open",
  "ver": "Firmware 2.1, 2021",
  "what": "Users say the unit stays On Air while the cache fills up and the stream does not appear. A factory reset did not help one of them.",
  "src": [
   [
    "Blackmagic forum, topic of March 2021 to December 2022",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=910222"
   ]
  ]
 },
 {
  "id": "eth-dead",
  "n": "Ethernet port not seen",
  "m": [
   "web-presenter-hd",
   "web-presenter-4k"
  ],
  "who": "several",
  "now": "open",
  "ver": "Firmware 3.5, June to August 2024",
  "what": "One user gets no Ethernet icon when the cable is connected, even after a factory reset. Another had this on a Web Presenter 4K.",
  "fix": "The second user solved it by unscrewing the unit from the rack. That did not help the first one.",
  "src": [
   [
    "Blackmagic forum, topic of June to August 2024",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=1071858"
   ]
  ]
 },
 {
  "id": "slow-connect",
  "n": "Slow to connect to an own RTMP server",
  "m": [
   "web-presenter-4k"
  ],
  "who": "single",
  "now": "open",
  "ver": "2024, server on Ubuntu 24.04",
  "what": "After a server update, one user saw the unit retry several times while the cache filled before it connected.",
  "src": [
   [
    "Blackmagic forum, 2024",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=1068547"
   ]
  ]
 },
 {
  "id": "tearing",
  "n": "Torn picture from Premiere Pro",
  "m": [
   "encoder-4k",
   "web-presenter-4k",
   "web-presenter-hd"
  ],
  "who": "single",
  "now": "open",
  "ver": "Premiere Pro 25 and 26 on Windows 11, February 2026",
  "what": "One user sees horizontal tearing in the stream when Premiere plays to the Streaming Encoder 4K, and also with a Web Presenter (model not given). DaVinci Resolve works well. Adobe points to the Blackmagic plug-in.",
  "fix": "No full solution yet. An output of 60 Hz stopped the tearing, but made motion less smooth.",
  "src": [
   [
    "Adobe community, February to August 2026",
    "https://community.adobe.com/bug-reports-728/image-tearing-when-live-streaming-from-black-magic-streaming-encoder-4k-premiere-pro-25-26-1551337"
   ]
  ]
 }
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "tally",
  "n": "Tally only from an ATEM switcher",
  "m": [
   "camera"
  ],
  "who": "maker",
  "now": "design",
  "ver": "Statement of August 2011",
  "what": "Blackmagic Design confirmed on a forum that tally works only with ATEM switchers.",
  "src": [
   [
    "Creative COW forum, August 2011",
    "https://creativecow.net/forums/thread/atem-camera-converter/"
   ]
  ]
 },
 {
  "id": "silent",
  "n": "Director no longer hears the camera operators",
  "m": [
   "talkback"
  ],
  "who": "single",
  "now": "open",
  "ver": "May 2024, with an ATEM Constellation 8K",
  "what": "A user reports this after an update of the cameras and the switcher. The operators still heard the director. The thread ends without a solution.",
  "fix": "Blackmagic Design advised to use the talkback of the converter or of the Constellation, not both, and to check channels 15 and 16 for sound.",
  "src": [
   [
    "Blackmagic forum, May 2024",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=1047135"
   ]
  ]
 }
]});

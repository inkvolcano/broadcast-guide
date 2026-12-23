/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "cfast",
  "n": "Card may need formatting after a power loss",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 6.1.2",
  "what": "Losing power or taking the card out during a recording can make it necessary to format a CFast 2.0 card again.",
  "src": [
   [
    "ARRI, ALEXA Mini SUP 6.1.2 release notes",
    "https://www.arri.com:443/resource/blob/263084/c32248e1ef6574c538ff2e8361497afb/alexa-mini-sup-6-1-2-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "reels",
  "n": "Card limited to 15 reels",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 6.1.2",
  "what": "This applies to ProRes and ARRIRAW in MXF.",
  "src": [
   [
    "ARRI, ALEXA Mini SUP 6.1.2 release notes",
    "https://www.arri.com:443/resource/blob/263084/c32248e1ef6574c538ff2e8361497afb/alexa-mini-sup-6-1-2-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "stop",
  "n": "\"Maximum clip size reached\"",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 6.1.2",
  "what": "In rare cases a recording stops with this message, mainly in ProRes LT with little detail in the picture.",
  "src": [
   [
    "ARRI, ALEXA Mini SUP 6.1.2 release notes",
    "https://www.arri.com:443/resource/blob/263084/c32248e1ef6574c538ff2e8361497afb/alexa-mini-sup-6-1-2-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "nr",
  "n": "Artifacts with strong noise reduction",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 6.1.2",
  "what": "They can show on objects that move fast.",
  "src": [
   [
    "ARRI, ALEXA Mini SUP 6.1.2 release notes",
    "https://www.arri.com:443/resource/blob/263084/c32248e1ef6574c538ff2e8361497afb/alexa-mini-sup-6-1-2-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "look",
  "n": "Two looks in one frame",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 6.1.2",
  "what": "This can happen when you change exposure index or white balance during a recording.",
  "src": [
   [
    "ARRI, ALEXA Mini SUP 6.1.2 release notes",
    "https://www.arri.com:443/resource/blob/263084/c32248e1ef6574c538ff2e8361497afb/alexa-mini-sup-6-1-2-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "sync",
  "n": "Timecode off by one frame",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 6.1.2",
  "what": "This can happen between synced cameras above 30 fps.",
  "src": [
   [
    "ARRI, ALEXA Mini SUP 6.1.2 release notes",
    "https://www.arri.com:443/resource/blob/263084/c32248e1ef6574c538ff2e8361497afb/alexa-mini-sup-6-1-2-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "jam",
  "n": "No jam sync together with genlock",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 6.1.2",
  "what": "The two cannot be used at the same time.",
  "src": [
   [
    "ARRI, ALEXA Mini SUP 6.1.2 release notes",
    "https://www.arri.com:443/resource/blob/263084/c32248e1ef6574c538ff2e8361497afb/alexa-mini-sup-6-1-2-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "multi",
  "n": "A multicast address stops the camera",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 6.1.2",
  "what": "With a network address from 224.0.0.0 to 239.255.255.255 the camera stops working.",
  "fix": "Use another address.",
  "src": [
   [
    "ARRI, ALEXA Mini SUP 6.1.2 release notes",
    "https://www.arri.com:443/resource/blob/263084/c32248e1ef6574c538ff2e8361497afb/alexa-mini-sup-6-1-2-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "setup",
  "n": "Old user setups do not load",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 6.1.2",
  "what": "Setups from SUP 5 or earlier do not load on SUP 6.1.",
  "src": [
   [
    "ARRI, ALEXA Mini SUP 6.1.2 release notes",
    "https://www.arri.com:443/resource/blob/263084/c32248e1ef6574c538ff2e8361497afb/alexa-mini-sup-6-1-2-release-notes-data.pdf"
   ]
  ]
 }
]});

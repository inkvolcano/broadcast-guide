/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "lan",
  "n": "Some streams only on LAN 1",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in version 2.10",
  "what": "RTSP, RTP and RTMP only work on the first network port.",
  "fix": "Use LAN 1 for these.",
  "src": [
   [
    "Matrox, Monarch EDGE release notes 2.10, 24 Feb 2026",
    "https://ftp.matrox.com/pub/video/doc/Matrox%20Monarch%20EDGE%20Release%20Notes_v.2.10.pdf"
   ]
  ]
 },
 {
  "id": "bf",
  "n": "Interlaced streams with B frames do not play",
  "m": [
   "d4"
  ],
  "who": "maker",
  "now": "open",
  "ver": "Known issue in version 2.10",
  "what": "The decoder cannot decode 1080i streams at 25 or 29.97 with B frames.",
  "fix": "Turn off B frames in the encoder.",
  "src": [
   [
    "Matrox, Monarch EDGE release notes 2.10, 24 Feb 2026",
    "https://ftp.matrox.com/pub/video/doc/Matrox%20Monarch%20EDGE%20Release%20Notes_v.2.10.pdf"
   ]
  ]
 },
 {
  "id": "cbr",
  "n": "CBR may fail without sound",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in version 2.10",
  "what": "This is for streams that carry video only.",
  "src": [
   [
    "Matrox, Monarch EDGE release notes 2.10, 24 Feb 2026",
    "https://ftp.matrox.com/pub/video/doc/Matrox%20Monarch%20EDGE%20Release%20Notes_v.2.10.pdf"
   ]
  ]
 },
 {
  "id": "rtmp",
  "n": "RTMP stream does not come back",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in version 2.10",
  "what": "This happens after you turn the SDI input off and on.",
  "fix": "Set the audio source again.",
  "src": [
   [
    "Matrox, Monarch EDGE release notes 2.10, 24 Feb 2026",
    "https://ftp.matrox.com/pub/video/doc/Matrox%20Monarch%20EDGE%20Release%20Notes_v.2.10.pdf"
   ]
  ]
 },
 {
  "id": "gen",
  "n": "Genlock goes back to internal",
  "m": [
   "d4"
  ],
  "who": "maker",
  "now": "open",
  "ver": "Known issue in version 2.10",
  "what": "External genlock may change to internal after a restart.",
  "fix": "Check the setting after each restart.",
  "src": [
   [
    "Matrox, Monarch EDGE release notes 2.10, 24 Feb 2026",
    "https://ftp.matrox.com/pub/video/doc/Matrox%20Monarch%20EDGE%20Release%20Notes_v.2.10.pdf"
   ]
  ]
 },
 {
  "id": "aud",
  "n": "New audio source needs a restart",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in version 2.10",
  "what": "A change of audio source only works after the stream is restarted.",
  "fix": "Restart the stream.",
  "src": [
   [
    "Matrox, Monarch EDGE release notes 2.10, 24 Feb 2026",
    "https://ftp.matrox.com/pub/video/doc/Matrox%20Monarch%20EDGE%20Release%20Notes_v.2.10.pdf"
   ]
  ]
 }
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "crash",
  "n": "vMix and other receivers crash",
  "who": "several",
  "now": "fixed",
  "ver": "Before firmware 3.6",
  "what": "The Mini could send incomplete pictures when the video changed. Users in the vMix forum had crashes.",
  "fix": "Update to firmware 3.6 or later.",
  "src": [
   [
    "BirdDog, Mini release notes 20.11.367",
    "https://birddog.tv/wp-content/uploads/2022/01/BirdDog_Mini_20.11.367_Release_Notes.pdf"
   ],
   [
    "vMix forum, Mini crash thread, Sep 2020",
    "https://forums.vmix.com/posts/m82301-vMix-crashing-w-o-event-log-with-BirdDog-Mini"
   ]
  ]
 },
 {
  "id": "dist",
  "n": "Sound distorts at 720p",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 3.4",
  "what": "This was when decoding.",
  "fix": "Update to firmware 3.4 or later.",
  "src": [
   [
    "BirdDog, Mini release notes 20.11.367",
    "https://birddog.tv/wp-content/uploads/2022/01/BirdDog_Mini_20.11.367_Release_Notes.pdf"
   ]
  ]
 },
 {
  "id": "find",
  "n": "Mini does not show up in vMix",
  "who": "several",
  "now": "open",
  "ver": "Thread of 2022",
  "what": "One cause was a Mini that was set as a decoder. For one user the source list only worked in Chrome, not in Firefox.",
  "fix": "Set it to encode, or reset it.",
  "src": [
   [
    "vMix forum, Mini to NDI thread, 2022",
    "https://forums.vmix.com/posts/t29568-Birddog-mini---to-NDI---to-Vmix--dont--work"
   ]
  ]
 }
]});

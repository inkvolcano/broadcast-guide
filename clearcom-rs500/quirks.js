/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "crack",
  "n": "Crackle when you press talk",
  "who": "single",
  "now": "part",
  "ver": "RS-501, thread of Jan 2016",
  "what": "Three of eight older beltpacks did this and one was dead. A reply names a loose ribbon cable, a broken solder joint or a worn talk button.",
  "fix": "Test the beltpacks one by one, and check those three parts.",
  "src": [
   [
    "ControlBooth forum, RS501 thread, Jan 2016",
    "https://www.controlbooth.com/threads/clearcom-rs501-ps232-problems.39358/"
   ]
  ]
 },
 {
  "id": "howl",
  "n": "Howling on two-channel beltpacks",
  "who": "maker",
  "now": "design",
  "ver": "Wired beltpacks in general",
  "what": "Clear-Com names two causes: a line without termination, and a headset that feeds its own sound back.",
  "fix": "Each channel needs one termination switch at the main station. Also check the wiring of the headset.",
  "src": [
   [
    "Clear-Com support, howling beltpacks",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158810230"
   ]
  ]
 }
]});

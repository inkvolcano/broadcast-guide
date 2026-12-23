/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "preset",
  "n": "Focus moved after the head in presets",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 2.10 (August 2020)",
  "what": "When you recalled a preset with manual focus, the focus did not move at the same time as pan and tilt.",
  "fix": "Update to 2.10.",
  "src": [
   [
    "Sony, BRC-X1000 firmware 2.10 page",
    "https://www.sony-asia.com/electronics/support/ptz-and-remote-cameras-ptz-cameras/brc-x1000/software/00241732"
   ]
  ]
 },
 {
  "id": "drift",
  "n": "Virtual set slides during movement",
  "who": "single",
  "now": "open",
  "ver": "Three cameras at 1080p50, date not shown",
  "what": "With Aximmetry the tracking matched at rest but slid while the camera moved.",
  "fix": "Aximmetry staff suggest RAMP CURVE at MODE1, P/T SLOW MODE off and P/T SPEED TYPE at NORMAL.",
  "src": [
   [
    "Aximmetry forum",
    "https://my.aximmetry.com/post/5005-cant-find-precise-tracking-delay"
   ]
  ]
 }
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "sixty",
  "n": "HDMI stays at 60 fps with wrong colors",
  "who": "single",
  "now": "open",
  "ver": "Review of Jun 2026",
  "what": "A user on the Blackmagic forum reported it, whatever the camera app was set to. The reviewer could not check it.",
  "fix": "In the iPhone display settings, open the Blackmagic Camera item, choose \"Allow monitor changes\", and pick SDR instead of HDR.",
  "src": [
   [
    "Digital Production, ProDock review, Jun 2026",
    "https://digitalproduction.com/2026/06/29/docking-an-iphone-prodock/"
   ]
  ]
 },
 {
  "id": "sdi",
  "n": "Timecode inside SDI video is not read",
  "who": "single",
  "now": "design",
  "ver": "Review of Jun 2026",
  "what": "The BNC inputs only take a separate sync or timecode signal.",
  "fix": "Use a timecode or sync generator.",
  "src": [
   [
    "Digital Production, ProDock review, Jun 2026",
    "https://digitalproduction.com/2026/06/29/docking-an-iphone-prodock/"
   ]
  ]
 }
]});

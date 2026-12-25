/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "batt",
  "n": "Does not switch to batteries",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 6.40",
  "what": "With power on EXT DC IN, the recorder did not change to its batteries when that voltage dropped below the shutdown value.",
  "fix": "Update to firmware 6.40 or later.",
  "src": [
   [
    "Newsshooter, Zoom F8, F8n and F8n Pro firmware, Apr 2025",
    "https://www.newsshooter.com/2025/04/11/zoom-firmware-updates-for-the-f8-f8n-f8n-pro/"
   ]
  ]
 },
 {
  "id": "sub",
  "n": "SUB OUT silent as an audio interface",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 6.20 (20 Apr 2021)",
  "what": "This was with tracks 1 to 4 sent to SUB OUT 1.",
  "fix": "Update to firmware 6.20 (20 Apr 2021) or later.",
  "src": [
   [
    "Zoom, F8n and F8 firmware news",
    "https://zoomcorp.com/en/de/news/f8update"
   ]
  ]
 }
]});

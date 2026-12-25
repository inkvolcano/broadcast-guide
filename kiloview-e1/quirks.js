/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "del",
  "n": "All recordings can be deleted",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 4.8.2554 (12 Apr 2023)",
  "what": "With \"overwrite old files\" on, the encoder could erase all videos on the card or USB drive and stop recording.",
  "fix": "Update to firmware 4.8.2554 (12 Apr 2023) or later.",
  "src": [
   [
    "Kiloview, E1 firmware page",
    "https://kiloview.com/en/support/download/e1-encoder"
   ]
  ]
 },
 {
  "id": "srt",
  "n": "SRT stream loses packets",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 4.7.2511 (19 Jul 2021)",
  "what": "",
  "fix": "Update to firmware 4.7.2511 (19 Jul 2021) or later.",
  "src": [
   [
    "Kiloview, E1 firmware page",
    "https://kiloview.com/en/support/download/e1-encoder"
   ]
  ]
 },
 {
  "id": "yt",
  "n": "Sound fault on YouTube",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 4.7.2512 (28 Jul 2021)",
  "what": "This was over RTMP.",
  "fix": "Update to firmware 4.7.2512 (28 Jul 2021) or later.",
  "src": [
   [
    "Kiloview, E1 firmware page",
    "https://kiloview.com/en/support/download/e1-encoder"
   ]
  ]
 },
 {
  "id": "link",
  "n": "Old KiloLink servers no longer work",
  "who": "maker",
  "now": "design",
  "ver": "From firmware 4.8.2611 (21 Jun 2024)",
  "what": "KiloLink Server Free and KiloLink Server Bonding in old versions cannot connect any more.",
  "fix": "Use the new KiloLink Server Pro.",
  "src": [
   [
    "Kiloview, E1 firmware page",
    "https://kiloview.com/en/support/download/e1-encoder"
   ]
  ]
 }
]});

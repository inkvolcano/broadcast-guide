/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "three",
  "n": "Only three beltpacks work",
  "m": [
   "mb100"
  ],
  "who": "maker",
  "now": "open",
  "ver": "Seen by Clear-Com support",
  "what": "A reset of the base and new registration did not help the customer.",
  "fix": "Clear-Com advises to check the DIP switches inside the base: all off for a single or primary base, switch 4 on for a secondary base.",
  "src": [
   [
    "Clear-Com support, only 3 beltpacks working",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158844224/Wireless+DX100+Only+3+Beltpacks+are+working"
   ]
  ]
 },
 {
  "id": "pops",
  "n": "Clicks and pops with several bases",
  "m": [
   "mb100"
  ],
  "who": "maker",
  "now": "design",
  "ver": "DX series",
  "what": "Bases with overlapping areas can disturb each other. Other 2.4 GHz gear that hops between channels can do the same.",
  "fix": "Set one base to primary and the other to secondary. Bases made after March 2006 can do this.",
  "src": [
   [
    "Clear-Com support, clicks and pops in a DX system",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158751803"
   ]
  ]
 },
 {
  "id": "side",
  "n": "Distorted sound in the headset",
  "m": [
   "bp200"
  ],
  "who": "maker",
  "now": "design",
  "ver": "BP200, BP210 and BP300",
  "what": "A gain at its maximum can make the sound distort.",
  "fix": "Start at 50% for each setting.",
  "src": [
   [
    "Clear-Com support, distorted sidetone",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158689688/Wireless+DX+beltpack+-+BP200+BP210+BP300+sidetone+is+distorted"
   ]
  ]
 }
]});

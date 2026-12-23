/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "call",
  "n": "Call light of an RS-703 stays on",
  "who": "maker",
  "now": "design",
  "ver": "Article of April 2019",
  "what": "The two-channel RS-703 beltpack expects a TWC-701 or TWC-704 adapter. Straight on one channel, it takes the voltage on pin 2 for a call.",
  "fix": "Connect the beltpack through the adapter.",
  "src": [
   [
    "Clear-Com, support article",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158758038/Party-line+Why+does+my+RS-703+belt+pack+and+or+Encore+product+show+a+constant+call+light"
   ]
  ]
 },
 {
  "id": "nocall",
  "n": "Call signals do not work",
  "who": "maker",
  "now": "design",
  "ver": "Support guide, no date",
  "what": "Clear-Com names two causes: other equipment that loads the line, or more than one termination on a channel.",
  "fix": "Terminate each channel at one point only and take off the extra equipment.",
  "src": [
   [
    "Clear-Com, support guide for MS and PS stations",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158745547"
   ]
  ]
 },
 {
  "id": "hum",
  "n": "Hum or buzz",
  "who": "maker",
  "now": "design",
  "ver": "Support guide, no date",
  "what": "Causes are nearby power lines or transformers, or a broken 10 ohm resistor between the case and pin 1.",
  "fix": "Move the unit or its cables. Measure 10 ohms between the case and pin 1 of an intercom connector.",
  "src": [
   [
    "Clear-Com, support guide for MS and PS stations",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158745547"
   ]
  ]
 }
]});

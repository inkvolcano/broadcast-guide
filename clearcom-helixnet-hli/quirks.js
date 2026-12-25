/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'24 Dec 2026',items:[
 {
  "id": "slot",
  "n": "No sound from the wired side",
  "m": [
   "2w2"
  ],
  "who": "single",
  "now": "fixed",
  "ver": "Seen by Clear-Com support",
  "what": "The HelixNet side heard nothing from the two-wire intercom.",
  "fix": "The module was in slot 2. In slot 1 it worked.",
  "src": [
   [
    "Clear-Com support, HLI-2W2 without sound",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158748490/HelixNet+can+t+hear+from+2-wire+intercom+side+with+HLI-2W2+Interface+Module"
   ]
  ]
 },
 {
  "id": "reset",
  "n": "Network link drops on a call",
  "m": [
   "et2"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Main stations made before June 2019",
  "what": "It happened with the relay on the call button. Clear-Com found a weak clock signal on the main board of the station.",
  "fix": "Later stations have a changed board. For older ones, Clear-Com advises to move the module between slot 1 and slot 3.",
  "src": [
   [
    "Clear-Com support, HLI-ET2 module resetting",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/193364068/Helixnet+HLI-ET2+module+resetting"
   ]
  ]
 },
 {
  "id": "storm",
  "n": "Broadcast storm on the network",
  "m": [
   "et2"
  ],
  "who": "maker",
  "now": "design",
  "ver": "Two main stations and a switch",
  "what": "A loop arises when the stations are linked to each other and also to a switch.",
  "fix": "Connect each one to the network only once.",
  "src": [
   [
    "Clear-Com support, broadcast storm",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158687795/Helixnet+interconnection+problem+-+Broadcast+Storm"
   ]
  ]
 }
]});

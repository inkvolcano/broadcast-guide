/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "trunk-gain",
  "n": "Listen volumes ignored on a mixed trunk",
  "who": "maker",
  "now": "design",
  "ver": "ODIN 1.3.0, with volume adjust across trunking",
  "what": "If the trunk runs through a remote intercom that has not been updated, the listen gain is not used. All remote assignments are then heard at 0 dB.",
  "fix": "Update every intercom on the trunk.",
  "src": [
   [
    "RTS, application note \"Volume Adjust Across Trunking\"",
    "https://products.rtsintercoms.com/download/100561"
   ]
  ]
 }
]});

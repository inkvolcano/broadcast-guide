/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "motor",
  "n": "Motorboating noise on the party line",
  "who": "maker",
  "now": "fixed",
  "ver": "CellCom 1.5.7",
  "what": "It can start when one party line port is in a group and the other port calls that group.",
  "fix": "Set the activation of both ports to \"Talk\". From V2 on the design is different.",
  "src": [
   [
    "Clear-Com, CellCom noise",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158844257/Wireless+Why+is+my+CellCom+making+noise+motorboating+motor+boating+ground+loop"
   ]
  ]
 },
 {
  "id": "pins",
  "n": "Wrong 4-wire pinout in the manual",
  "who": "maker",
  "now": "fixed",
  "ver": "CellCom 10 manual for 1.5.7, figure 4.2",
  "what": "The output is on pins 3 and 6, the input on pins 4 and 5.",
  "fix": "Use the manual of version 2.0.",
  "src": [
   [
    "Clear-Com, 4-wire pinouts",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158684080/Wireless+4-wire+pinouts+incorrect+in+CellCom+10+version+1.5.7+manual"
   ]
  ]
 },
 {
  "id": "old",
  "n": "Old units cannot go to V2.0",
  "who": "maker",
  "now": "design",
  "ver": "Serial numbers below 1761",
  "what": "They need a PROM and SIMM set that is no longer sold.",
  "src": [
   [
    "Clear-Com, v2.0 upgrade",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158680562/Wireless+Cellcom+Freespeak+v2.0+upgrade+and+SIMM+change"
   ]
  ]
 },
 {
  "id": "bank",
  "n": "Starts with the old firmware after an update",
  "who": "maker",
  "now": "part",
  "ver": "Units that keep starting 1.5.7",
  "what": "Clear-Com suspects two flash chips, or an empty internal battery.",
  "fix": "Check battery BT1 first. If all firmware steps fail, both flash chips need replacing.",
  "src": [
   [
    "Clear-Com, upgrade issue",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158786386/Cellcom+Freespeak+upgrade+issue.+FW+Not+loaded+to+both+banks+of+RAM"
   ]
  ]
 }
]});

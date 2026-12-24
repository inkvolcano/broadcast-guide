/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "talk",
  "n": "You hear the output on the input",
  "who": "maker",
  "now": "fixed",
  "ver": "Boards of 2006",
  "what": "The sound to the matrix is heard on the input of the same channel.",
  "fix": "RTS replaced 16 resistors of 150 ohm with capacitors.",
  "src": [
   [
    "RTS, RVON-I/O release notes, March 2006",
    "https://www.manualslib.com/manual/327305/Rts-Rvon-I-O.html"
   ]
  ]
 },
 {
  "id": "cronus",
  "n": "Relay outputs do not drive a Cronus",
  "who": "maker",
  "now": "fixed",
  "ver": "Cronus master controller back card, revision A",
  "what": "The voltage loss over the output resistor is too large.",
  "fix": "RTS changed four resistors on the Cronus back card.",
  "src": [
   [
    "RTS, RVON-I/O release notes, March 2006",
    "https://www.manualslib.com/manual/327305/Rts-Rvon-I-O.html"
   ]
  ]
 },
 {
  "id": "dual",
  "n": "Outputs cannot drive two master controllers",
  "who": "maker",
  "now": "open",
  "ver": "ADAM frame with two MCIIe cards, 2006",
  "what": "The output transistor cannot handle that load.",
  "src": [
   [
    "RTS, RVON-I/O release notes, March 2006",
    "https://www.manualslib.com/manual/327305/Rts-Rvon-I-O.html"
   ]
  ]
 }
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "gpi",
  "n": "RVON-I/O cannot switch the Cronus inputs",
  "who": "maker",
  "now": "fixed",
  "ver": "RVON-I/O revision A",
  "what": "The control outputs of an RVON-I/O did not trigger the control inputs (GPI) of the Cronus, because the voltage drop was too large.",
  "fix": "The release note describes a change to the hardware (page 15 and 17).",
  "src": [
   [
    "RTS, Cronus release note rev. E, February 2006 (ManualsLib)",
    "https://www.manualslib.com/manual/327166/Rts-Cronus.html"
   ]
  ]
 },
 {
  "id": "codec",
  "n": "Distorted sound on the AIO card",
  "who": "maker",
  "now": "fixed",
  "ver": "AIO card revision B",
  "what": "The audio could distort because the converters on the card did not run in step.",
  "fix": "The release note describes the change to revision C (page 9).",
  "src": [
   [
    "RTS, Cronus release note rev. E, February 2006 (ManualsLib)",
    "https://www.manualslib.com/manual/327166/Rts-Cronus.html"
   ]
  ]
 },
 {
  "id": "rear",
  "n": "New rear card does not fit the old board",
  "who": "maker",
  "now": "design",
  "ver": "Release note of 2006",
  "what": "Signals were moved to remove noise on the party line. The new rear card does not work with the old -000 board.",
  "src": [
   [
    "RTS, Cronus release note rev. E, February 2006 (ManualsLib)",
    "https://www.manualslib.com/manual/327166/Rts-Cronus.html"
   ]
  ]
 }
]});

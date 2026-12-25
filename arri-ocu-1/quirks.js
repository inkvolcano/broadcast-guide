/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "btn",
  "n": "User buttons do nothing on a Hi-5",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in Hi-5 SUP 3.4.2",
  "what": "This is when the OCU-1 is wired to the Hi-5.",
  "src": [
   [
    "ARRI, Hi-5 release notes 3.4.2, 2 Apr 2026",
    "https://www.arri.com/resource/blob/403582/c3bd6c0c11c8e6290e654107471cba71/hi-5-hi-5-sx-sup-3-4-2-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "over",
  "n": "No override over radio",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in Hi-5 SUP 3.4.2",
  "what": "Override does not work when the OCU-1 is on a RIA-1 in client mode.",
  "src": [
   [
    "ARRI, Hi-5 release notes 3.4.2, 2 Apr 2026",
    "https://www.arri.com/resource/blob/403582/c3bd6c0c11c8e6290e654107471cba71/hi-5-hi-5-sx-sup-3-4-2-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "sxt",
  "n": "Motor limits do not work with an ALEXA SXT",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 2.0.0",
  "what": "",
  "src": [
   [
    "ARRI, OCU-1 release notes 2.0.0, 4 Dec 2018",
    "https://www.arri.com:443/resource/blob/77722/ea62b15f91c924a7ae40ed14937ad2c9/ocu-1-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "wcu",
  "n": "Override stops after a WCU-4 calibration",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 2.0.0",
  "what": "This happens now and then on an ALEXA Mini.",
  "fix": "Reconnect the OCU-1.",
  "src": [
   [
    "ARRI, OCU-1 release notes 2.0.0, 4 Dec 2018",
    "https://www.arri.com:443/resource/blob/77722/ea62b15f91c924a7ae40ed14937ad2c9/ocu-1-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "crc",
  "n": "Update error in a chain of devices",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in SUP 2.0.0",
  "what": "Updating through a chain of LBUS devices can give a CRC error.",
  "fix": "Connect the OCU-1 directly.",
  "src": [
   [
    "ARRI, OCU-1 release notes 2.0.0, 4 Dec 2018",
    "https://www.arri.com:443/resource/blob/77722/ea62b15f91c924a7ae40ed14937ad2c9/ocu-1-release-notes-data.pdf"
   ]
  ]
 }
]});

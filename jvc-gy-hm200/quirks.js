/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "slot-b",
  "n": "Update only works from card slot B",
  "m": [
   "200"
  ],
  "who": "maker",
  "now": "design",
  "ver": "GY-HM200",
  "what": "Slot A cannot be used for a firmware update.",
  "fix": "Put the card in slot B, and connect both the AC adapter and the battery.",
  "src": [
   [
    "JVC, GY-HM170 and GY-HM200 update guide",
    "https://be.jvc.com/files/images/_web/7/Pro/Firmare/GY-HM170_200_FirmwareUpdate%20E.pdf"
   ]
  ]
 },
 {
  "id": "sys-reset",
  "n": "System reset needed after an update",
  "who": "maker",
  "now": "design",
  "ver": "Every firmware update",
  "what": "JVC says that the update is only complete after a system reset.",
  "fix": "Do the reset in the System menu after the update.",
  "src": [
   [
    "JVC, GY-HM170 and GY-HM200 update guide",
    "https://be.jvc.com/files/images/_web/7/Pro/Firmare/GY-HM170_200_FirmwareUpdate%20E.pdf"
   ]
  ]
 },
 {
  "id": "wep",
  "n": "Some Wi-Fi passwords are not accepted",
  "m": [
   "200"
  ],
  "who": "single",
  "now": "open",
  "ver": "GY-HM200U, firmware 0105-0092 (May 2015)",
  "what": "One user found that the camera only accepts WEP passwords of 5 or 13 characters.",
  "fix": "Use WPA or WPA2, or change the length of the WEP password.",
  "src": [
   [
    "Creative COW forum, May 2015",
    "https://creativecow.net/?p=1151133"
   ]
  ]
 },
 {
  "id": "stream-res",
  "n": "Live streaming greyed out",
  "m": [
   "200"
  ],
  "who": "single",
  "now": "design",
  "ver": "GY-HM200U, May 2015",
  "what": "The same user says that streaming can only be chosen with certain recording resolutions.",
  "src": [
   [
    "Creative COW forum, May 2015",
    "https://creativecow.net/?p=1151133"
   ]
  ]
 }
]});

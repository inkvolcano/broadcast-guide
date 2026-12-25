/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({
 "checked": "25 Dec 2026",
 "items": [
  {
   "id": "dante",
   "n": "Distorted sound with Dante REV3",
   "who": "maker",
   "now": "fixed",
   "ver": "Before firmware 2.7.6 (16 Feb 2023)",
   "what": "The sound could distort, and devices disappeared from Wireless Workbench.",
   "fix": "Update to firmware 2.7.6 or later.",
   "src": [
    [
     "Shure, ULXD4 firmware archive",
     "https://www.shure.com/fr-BE/support/ressources/archive-du-logiciel/ulxd4-digital-wireless-receiver"
    ]
   ]
  },
  {
   "id": "group",
   "n": "Group Scan skips units with older firmware",
   "who": "maker",
   "now": "open",
   "ver": "Known issue in firmware 2.8.6",
   "what": "Group Scan Deployment and Custom Group Load may not work together with units that run older firmware.",
   "fix": "Put the same firmware on all units.",
   "src": [
    [
     "Shure, ULXD4 firmware archive",
     "https://www.shure.com/fr-BE/support/ressources/archive-du-logiciel/ulxd4-digital-wireless-receiver"
    ]
   ]
  },
  {
   "id": "ant",
   "n": "Antenna power alert does not stay",
   "who": "maker",
   "now": "fixed",
   "ver": "Before firmware 2.1.16",
   "what": "Shure changed the antenna power alert in this version, so that it stays until you clear it.",
   "fix": "Update to firmware 2.1.16 or later.",
   "src": [
    [
     "Shure, ULXD4 firmware archive",
     "https://www.shure.com/fr-BE/support/ressources/archive-du-logiciel/ulxd4-digital-wireless-receiver"
    ]
   ]
  },
  {
   "id": "drop",
   "n": "Units drop off the network",
   "who": "maker",
   "now": "fixed",
   "ver": "Before firmware 2.0.28",
   "what": "This happened in very large installations.",
   "fix": "Update to firmware 2.0.28 or later.",
   "src": [
    [
     "Shure, ULXD4 firmware archive",
     "https://www.shure.com/fr-BE/support/ressources/archive-du-logiciel/ulxd4-digital-wireless-receiver"
    ]
   ]
  },
  {
   "id": "intf",
   "n": "False interference alerts",
   "who": "maker",
   "now": "fixed",
   "ver": "Before firmware 1.4.18",
   "what": "The receiver warned of interference that was not there.",
   "fix": "Update to firmware 1.4.18 or later.",
   "src": [
    [
     "Shure, ULXD4 firmware archive",
     "https://www.shure.com/fr-BE/support/ressources/archive-du-logiciel/ulxd4-digital-wireless-receiver"
    ]
   ]
  },
  {
   "id": "irsync",
   "n": "IR sync depends on display brightness",
   "who": "maker",
   "now": "fixed",
   "ver": "Before firmware 1.0.7",
   "what": "IR sync had a problem at certain brightness settings.",
   "fix": "Update to firmware 1.0.7 or later.",
   "src": [
    [
     "Shure, ULXD4 firmware archive",
     "https://www.shure.com/fr-BE/support/ressources/archive-du-logiciel/ulxd4-digital-wireless-receiver"
    ]
   ]
  }
 ]
});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "dhcp",
  "n": "Old IP address after moving the cable",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in 4.1.0",
  "what": "The management port does not ask for a new address on another network with DHCP.",
  "fix": "Switch the setting to static and back. Clear-Com advises a fixed address for the base station.",
  "src": [
   [
    "Clear-Com, FSE-BASE 4.1.0 release notes, April 2026",
    "https://www.clearcom.com/downloadcenter/software-firmware/FreeSpeakEdge_Base_v4.1/FreeSpeak_Edge_Base_R4.1_ReleaseNote-PUB-00106-21T.pdf"
   ]
  ]
 },
 {
  "id": "roam",
  "n": "Beltpacks do not roam between IP and E1",
  "who": "maker",
  "now": "design",
  "ver": "Known issue in 4.1.0",
  "what": "This concerns 1.9 GHz beltpacks. IP and E1 transceivers use other audio codecs and timing.",
  "fix": "Do not use both kinds in the same area.",
  "src": [
   [
    "Clear-Com, FSE-BASE 4.1.0 release notes, April 2026",
    "https://www.clearcom.com/downloadcenter/software-firmware/FreeSpeakEdge_Base_v4.1/FreeSpeak_Edge_Base_R4.1_ReleaseNote-PUB-00106-21T.pdf"
   ]
  ]
 },
 {
  "id": "busy",
  "n": "Do not update during a show",
  "who": "maker",
  "now": "design",
  "ver": "Known issue in 4.1.0",
  "what": "Clear-Com says that an update or collecting support info disturbs the whole system.",
  "fix": "Do both when the system is not in use.",
  "src": [
   [
    "Clear-Com, FSE-BASE 4.1.0 release notes, April 2026",
    "https://www.clearcom.com/downloadcenter/software-firmware/FreeSpeakEdge_Base_v4.1/FreeSpeak_Edge_Base_R4.1_ReleaseNote-PUB-00106-21T.pdf"
   ]
  ]
 },
 {
  "id": "back",
  "n": "Saved setups do not go back",
  "who": "maker",
  "now": "design",
  "what": "After an update, a setup cannot be loaded on older firmware.",
  "fix": "Keep a copy from before the update.",
  "src": [
   [
    "Clear-Com, FSE-BASE 4.1.0 release notes, April 2026",
    "https://www.clearcom.com/downloadcenter/software-firmware/FreeSpeakEdge_Base_v4.1/FreeSpeak_Edge_Base_R4.1_ReleaseNote-PUB-00106-21T.pdf"
   ]
  ]
 },
 {
  "id": "restore",
  "n": "No error with a wrong setup file",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in 4.1.0",
  "what": "If you restore a file from another product at the front panel, nothing happens and no error appears.",
  "src": [
   [
    "Clear-Com, FSE-BASE 4.1.0 release notes, April 2026",
    "https://www.clearcom.com/downloadcenter/software-firmware/FreeSpeakEdge_Base_v4.1/FreeSpeak_Edge_Base_R4.1_ReleaseNote-PUB-00106-21T.pdf"
   ]
  ]
 },
 {
  "id": "pass",
  "n": "Restore also brings back the password",
  "who": "maker",
  "now": "design",
  "ver": "Known issue in 4.1.0",
  "what": "The web page password is stored in the setup file.",
  "src": [
   [
    "Clear-Com, FSE-BASE 4.1.0 release notes, April 2026",
    "https://www.clearcom.com/downloadcenter/software-firmware/FreeSpeakEdge_Base_v4.1/FreeSpeak_Edge_Base_R4.1_ReleaseNote-PUB-00106-21T.pdf"
   ]
  ]
 },
 {
  "id": "space",
  "n": "Saving to USB fails with a space in the name",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 4.1.0",
  "what": "This happened at the front panel when the hostname had a space. The same notes still list it as a known issue too.",
  "fix": "Update to version 4.1.0 or later. If it still fails, take the space out.",
  "src": [
   [
    "Clear-Com, FSE-BASE 4.1.0 release notes, April 2026",
    "https://www.clearcom.com/downloadcenter/software-firmware/FreeSpeakEdge_Base_v4.1/FreeSpeak_Edge_Base_R4.1_ReleaseNote-PUB-00106-21T.pdf"
   ]
  ]
 },
 {
  "id": "keys",
  "n": "Front keys sometimes missing after power on",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 4.0.1",
  "what": "The base station now and then started without its front panel keys.",
  "fix": "Update to version 4.0.1 or later.",
  "src": [
   [
    "Clear-Com, FSE-BASE 4.1.0 release notes, April 2026",
    "https://www.clearcom.com/downloadcenter/software-firmware/FreeSpeakEdge_Base_v4.1/FreeSpeak_Edge_Base_R4.1_ReleaseNote-PUB-00106-21T.pdf"
   ]
  ]
 },
 {
  "id": "leak",
  "n": "Front display uses up memory",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 4.0.2",
  "what": "Clear-Com solved a memory leak in the front panel display.",
  "fix": "Update to version 4.0.2 or later.",
  "src": [
   [
    "Clear-Com, FSE-BASE 4.1.0 release notes, April 2026",
    "https://www.clearcom.com/downloadcenter/software-firmware/FreeSpeakEdge_Base_v4.1/FreeSpeak_Edge_Base_R4.1_ReleaseNote-PUB-00106-21T.pdf"
   ]
  ]
 },
 {
  "id": "start",
  "n": "Not everything connects at start",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 3.0.0",
  "what": "This could happen when the switches, transceivers and stations all started at the same time.",
  "fix": "Update to version 3.0.0 or later.",
  "src": [
   [
    "Clear-Com, FSE-BASE 4.1.0 release notes, April 2026",
    "https://www.clearcom.com/downloadcenter/software-firmware/FreeSpeakEdge_Base_v4.1/FreeSpeak_Edge_Base_R4.1_ReleaseNote-PUB-00106-21T.pdf"
   ]
  ]
 },
 {
  "id": "down",
  "n": "Some units cannot go back to older firmware",
  "who": "maker",
  "now": "design",
  "ver": "Units with newer parts",
  "what": "Clear-Com used other hardware parts from releases 2.1 and 2.3.2.",
  "src": [
   [
    "Clear-Com, FSE-BASE 4.1.0 release notes, April 2026",
    "https://www.clearcom.com/downloadcenter/software-firmware/FreeSpeakEdge_Base_v4.1/FreeSpeak_Edge_Base_R4.1_ReleaseNote-PUB-00106-21T.pdf"
   ]
  ]
 }
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "fragment-crash",
  "n": "CPU card could crash on some networks",
  "who": "maker",
  "now": "fixed",
  "ver": "Before Eclipse HX 13.1.0",
  "what": "The CPU card crashed in one network where it received split-up data packets.",
  "fix": "Update to 13.1.0 or later.",
  "src": [
   [
    "Clear-Com, Eclipse HX 13.1.0 release notes",
    "https://www.clearcom.com/DownloadCenter/manuals/EclipseHX_v13.1/EclipseHX_v13.1.0A_ReleaseNote-PUB-00241A.pdf"
   ]
  ]
 },
 {
  "id": "ip-clash",
  "n": "IVC-32 card can reset when two devices share an IP address",
  "who": "maker",
  "now": "open",
  "ver": "Eclipse HX 13.1.0; written for all Eclipse HX frames",
  "what": "An address clash between this card and another device on the network can make the card reset. IP panels can reset for the same reason.",
  "fix": "Clear-Com advises leaving the panels on DHCP.",
  "src": [
   [
    "Clear-Com, Eclipse HX 13.1.0 release notes",
    "https://www.clearcom.com/DownloadCenter/manuals/EclipseHX_v13.1/EclipseHX_v13.1.0A_ReleaseNote-PUB-00241A.pdf"
   ]
  ]
 },
 {
  "id": "ivc-drop",
  "n": "IP panels drop out for a moment after a change",
  "who": "maker",
  "now": "open",
  "ver": "Eclipse HX 13.1.0; written for all Eclipse HX frames",
  "what": "This happens to panels on an IVC-32 card when their own connection type is not DEFAULT and differs from the setting in EHX.",
  "fix": "Set the type in EHX and leave the panel on DEFAULT.",
  "src": [
   [
    "Clear-Com, Eclipse HX 13.1.0 release notes",
    "https://www.clearcom.com/DownloadCenter/manuals/EclipseHX_v13.1/EclipseHX_v13.1.0A_ReleaseNote-PUB-00241A.pdf"
   ]
  ]
 },
 {
  "id": "equ-audio",
  "n": "No audio on the first wireless port of an E-QUE card",
  "who": "maker",
  "now": "fixed",
  "ver": "Before Eclipse HX 13.0",
  "what": "A fault caused a loss of audio on the first port.",
  "fix": "Update to 13.0 or later.",
  "src": [
   [
    "Clear-Com, Eclipse HX 13.1.0 release notes",
    "https://www.clearcom.com/DownloadCenter/manuals/EclipseHX_v13.1/EclipseHX_v13.1.0A_ReleaseNote-PUB-00241A.pdf"
   ]
  ]
 },
 {
  "id": "ipa-usb",
  "n": "E-IPA card can crash when it writes large log files to USB",
  "who": "maker",
  "now": "open",
  "ver": "Eclipse HX 13.1.0; written for all Eclipse HX frames",
  "what": "The card also does not let go of the USB stick correctly when you remove it.",
  "fix": "Do not record logs to USB for a long time, and reset the card after you remove the stick.",
  "src": [
   [
    "Clear-Com, Eclipse HX 13.1.0 release notes",
    "https://www.clearcom.com/DownloadCenter/manuals/EclipseHX_v13.1/EclipseHX_v13.1.0A_ReleaseNote-PUB-00241A.pdf"
   ]
  ]
 },
 {
  "id": "ipa-standby",
  "n": "System switched to the backup E-IPA card too early",
  "who": "maker",
  "now": "fixed",
  "ver": "Before Eclipse HX 13.1.0",
  "what": "Wrong alarm information at startup sometimes made the system change to the redundant card.",
  "fix": "Update to 13.1.0 or later.",
  "src": [
   [
    "Clear-Com, Eclipse HX 13.1.0 release notes",
    "https://www.clearcom.com/DownloadCenter/manuals/EclipseHX_v13.1/EclipseHX_v13.1.0A_ReleaseNote-PUB-00241A.pdf"
   ]
  ]
 },
 {
  "id": "macros",
  "n": "Download to the matrix fails with old control macros",
  "who": "maker",
  "now": "open",
  "ver": "Eclipse HX 13.1.0; written for all Eclipse HX frames",
  "what": "A setup with the older scripted macros, not Logic Maestro, can stop building although it worked before.",
  "fix": "Restart the computer. That fixes it for the current session.",
  "src": [
   [
    "Clear-Com, Eclipse HX 13.1.0 release notes",
    "https://www.clearcom.com/DownloadCenter/manuals/EclipseHX_v13.1/EclipseHX_v13.1.0A_ReleaseNote-PUB-00241A.pdf"
   ]
  ]
 },
 {
  "id": "remote-group",
  "n": "Wrong group appears when you assign a remote group online",
  "who": "maker",
  "now": "open",
  "ver": "Eclipse HX 13.1.0; written for all Eclipse HX frames, linked systems",
  "what": "The panel gets a group of the local system instead.",
  "fix": "Make the assignment offline and download it.",
  "src": [
   [
    "Clear-Com, Eclipse HX 13.1.0 release notes",
    "https://www.clearcom.com/DownloadCenter/manuals/EclipseHX_v13.1/EclipseHX_v13.1.0A_ReleaseNote-PUB-00241A.pdf"
   ]
  ]
 },
 {
  "id": "battery",
  "n": "An empty battery can erase the IP settings",
  "who": "maker",
  "now": "design",
  "ver": "Versions before 4.2",
  "what": "With an empty CPU battery, the frame does a full reset after a power cycle and loses its IP settings. From 4.2 it keeps them and shows a battery message at the start.",
  "fix": "Replace the battery.",
  "src": [
   [
    "Clear-Com support, empty battery in an Eclipse frame",
    "https://clear-com.atlassian.net/wiki/x/1FN1CQ"
   ]
  ]
 },
 {
  "id": "gpi-order",
  "n": "GPI-6 modules must come before RLY-6 modules",
  "who": "maker",
  "now": "design",
  "ver": "Eclipse HX 13.1.0",
  "what": "Connect the GPI-6 modules to the frame first, one after the other, and the RLY-6 modules after them.",
  "fix": "Without GPI-6 modules, connect the RLY-6 module straight to the frame.",
  "src": [
   [
    "Clear-Com, Eclipse HX 13.1.0 release notes",
    "https://www.clearcom.com/DownloadCenter/manuals/EclipseHX_v13.1/EclipseHX_v13.1.0A_ReleaseNote-PUB-00241A.pdf"
   ]
  ]
 }
]});

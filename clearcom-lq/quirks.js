/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "stuck",
  "n": "Stays in \"configuring\" after an update",
  "who": "maker",
  "now": "fixed",
  "ver": "Update from 5.0.x to 5.1.20",
  "what": "This sometimes happened while the LQ was connected to Gen-IC.",
  "fix": "Use 5.1.23 instead.",
  "src": [
   [
    "Clear-Com, LQ 5.1.23 release notes, April 2025",
    "https://www.clearcom.com/downloadcenter/software-firmware/LQSeriesv5.1.23/LQ_ReleaseNote_v5.1.23-PUB-00293B.pdf"
   ]
  ]
 },
 {
  "id": "versions",
  "n": "5.1 needs matching systems",
  "who": "maker",
  "now": "design",
  "ver": "Firmware 5.1",
  "what": "It works only with Gen-IC 1.1 or later, and with HelixNet HMS-4X version 5.1.",
  "fix": "Update the other systems too.",
  "src": [
   [
    "Clear-Com, LQ 5.1.23 release notes, April 2025",
    "https://www.clearcom.com/downloadcenter/software-firmware/LQSeriesv5.1.23/LQ_ReleaseNote_v5.1.23-PUB-00293B.pdf"
   ]
  ]
 },
 {
  "id": "ip",
  "n": "New fixed IP address not accepted at once",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 5.1.20",
  "what": "It could take more than one try from the front panel menu.",
  "fix": "Update to firmware 5.1.20 or later.",
  "src": [
   [
    "Clear-Com, LQ 5.1.23 release notes, April 2025",
    "https://www.clearcom.com/downloadcenter/software-firmware/LQSeriesv5.1.23/LQ_ReleaseNote_v5.1.23-PUB-00293B.pdf"
   ]
  ]
 },
 {
  "id": "sip",
  "n": "Stops trying to reach the SIP server",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 5.1",
  "what": "This happened when a server that was still starting answered \"user not found\".",
  "fix": "Update to firmware 5.1 or later.",
  "src": [
   [
    "Clear-Com, LQ 5.1.23 release notes, April 2025",
    "https://www.clearcom.com/downloadcenter/software-firmware/LQSeriesv5.1.23/LQ_ReleaseNote_v5.1.23-PUB-00293B.pdf"
   ]
  ]
 },
 {
  "id": "genic",
  "n": "Wrong warning about Gen-IC and HTTPS",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in firmware 5.1.23",
  "what": "With Forced HTTPS on, the overview page wrongly says that the connection to Gen-IC is not protected.",
  "fix": "No action needed. Clear-Com calls it information only.",
  "src": [
   [
    "Clear-Com, LQ 5.1.23 release notes, April 2025",
    "https://www.clearcom.com/downloadcenter/software-firmware/LQSeriesv5.1.23/LQ_ReleaseNote_v5.1.23-PUB-00293B.pdf"
   ]
  ]
 },
 {
  "id": "sipaudio",
  "n": "No sound on a SIP call",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 4.2.7",
  "what": "Clear-Com solved a fault where the LQ did not pass audio on a call.",
  "fix": "Update to firmware 4.2.7 or later.",
  "src": [
   [
    "Clear-Com, LQ 4.2.30 release notes",
    "https://www.clearcom.com/downloadcenter/software-firmware/LQSeriesv4.2.30/LQ_ReleaseNote_v4.2.30.pdf"
   ]
  ]
 },
 {
  "id": "usb",
  "n": "Update from a USB stick fails",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 4.0.52",
  "what": "Updating from the USB port on the front panel did not work.",
  "fix": "Update to firmware 4.0.52 or later.",
  "src": [
   [
    "Clear-Com, LQ 4.2.30 release notes",
    "https://www.clearcom.com/downloadcenter/software-firmware/LQSeriesv4.2.30/LQ_ReleaseNote_v4.2.30.pdf"
   ]
  ]
 },
 {
  "id": "link",
  "n": "Linking fails with Force HTTPS",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in firmware 4.2.30",
  "what": "This happens if you link with an http:// host name while the Link Master has Force HTTPS on. The 5.1.23 notes do not mention it.",
  "src": [
   [
    "Clear-Com, LQ 4.2.30 release notes",
    "https://www.clearcom.com/downloadcenter/software-firmware/LQSeriesv4.2.30/LQ_ReleaseNote_v4.2.30.pdf"
   ]
  ]
 },
 {
  "id": "refresh",
  "n": "Page needs a refresh after linking again",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in firmware 4.2.30",
  "what": "This can happen after you unlink and link again. The 5.1.23 notes do not mention it.",
  "fix": "Refresh the browser page.",
  "src": [
   [
    "Clear-Com, LQ 4.2.30 release notes",
    "https://www.clearcom.com/downloadcenter/software-firmware/LQSeriesv4.2.30/LQ_ReleaseNote_v4.2.30.pdf"
   ]
  ]
 }
]});

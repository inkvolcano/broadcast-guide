/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "nofile",
  "n": "Update says \"no file\"",
  "who": "several",
  "now": "part",
  "ver": "Firmware 1.20, 2015",
  "what": "The camera did not find the update on the SxS card. One owner had a damaged download.",
  "fix": "Download it again. On some exFAT cards the file must be inside the XDROOT folder.",
  "src": [
   [
    "DVinfo.net, PXW-X200 firmware 1.20 thread, 2015",
    "https://www.dvinfo.net/forum/sony-xdcam-ex-pro-handhelds/527987-pxw-x200-firmware-1-20-out-if-only-would-update.html"
   ]
  ]
 },
 {
  "id": "net",
  "n": "Wi-Fi stops working after an update",
  "who": "single",
  "now": "fixed",
  "ver": "Firmware 1.20, 2015",
  "what": "The network part is a separate update, and Sony had not put it online yet.",
  "fix": "Install the network update too.",
  "src": [
   [
    "DVinfo.net, PXW-X200 firmware 1.20 thread, 2015",
    "https://www.dvinfo.net/forum/sony-xdcam-ex-pro-handhelds/527987-pxw-x200-firmware-1-20-out-if-only-would-update.html"
   ]
  ]
 },
 {
  "id": "e31",
  "n": "Error E-31001 after an update",
  "who": "maker",
  "now": "design",
  "ver": "Release note V2.7",
  "what": "It can show when you leave the camera on after \"Upgrade/OK\". The update is complete.",
  "fix": "Turn the camera off and on.",
  "src": [
   [
    "Sony, PXW-X200/X280 release note V2.7",
    "https://sony.jp/xdcam/update/pdf/X200_2.70_ReleaseNote.pdf"
   ]
  ]
 },
 {
  "id": "sd",
  "n": "Recording on SD cards can go wrong",
  "who": "maker",
  "now": "design",
  "ver": "Release note V2.7",
  "what": "Sony names XAVC-I and Slow & Quick Motion. It depends on the card.",
  "fix": "Use an SxS PRO or SxS PRO+ card.",
  "src": [
   [
    "Sony, PXW-X200/X280 release note V2.7",
    "https://sony.jp/xdcam/update/pdf/X200_2.70_ReleaseNote.pdf"
   ]
  ]
 }
]});

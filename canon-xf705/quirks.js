/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "freeze",
  "n": "Camera froze after an update",
  "who": "several",
  "now": "fixed",
  "ver": "Firmware 1.0.3.1 (May 2020)",
  "what": "The camera could freeze after settings from a camera with older firmware were loaded. One user had to take out the battery, and Canon repaired the camera free of charge.",
  "fix": "Update to 1.0.4.1. Canon withdrew 1.0.3.1.",
  "src": [
   [
    "Canon, notice about 1.0.4.1",
    "https://www.usa.canon.com/support/canon-product-advisories/firmware-notice-xf705-firmware-version-1-0-4-1"
   ],
   [
    "Canon, notice of June 2020",
    "https://www.cla.canon.com/en/support/product-advisories/adv-xf705-fw1031-freezing"
   ],
   [
    "DVInfo forum, June to August 2020",
    "https://dvinfo.net/forum/archive/index.php/t-537465.html"
   ]
  ]
 },
 {
  "id": "settings",
  "n": "Settings do not go back to older firmware",
  "who": "maker",
  "now": "design",
  "ver": "1.0.4.1",
  "what": "Canon says not to load settings from a camera with 1.0.4.1 into one with 1.0.0.1 to 1.0.3.1. You cannot undo the update.",
  "fix": "Update all cameras before you share settings.",
  "src": [
   [
    "Canon, notice about 1.0.4.1",
    "https://www.usa.canon.com/support/canon-product-advisories/firmware-notice-xf705-firmware-version-1-0-4-1"
   ]
  ]
 },
 {
  "id": "color",
  "n": "Editing program misread the color profile",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 1.0.2.1 (February 2020)",
  "what": "Some editing software did not recognize the color profile in the metadata.",
  "fix": "Update to 1.0.2.1 or later.",
  "src": [
   [
    "Canon, notice about 1.0.2.1",
    "https://www.usa.canon.com/support/canon-product-advisories/firmware-notice-xf705-firmware-version-1-0-2-1"
   ]
  ]
 },
 {
  "id": "zoom",
  "n": "Slow zoom response",
  "who": "several",
  "now": "fixed",
  "ver": "Before 1.0.1.1 (July 2019)",
  "what": "Canon improved the zoom response and how fast focus follows a zoom. A user writes that many people had trouble with the zoom before.",
  "fix": "Update to 1.0.1.1 or later.",
  "src": [
   [
    "Canon, notice about 1.0.1.1",
    "https://www.usa.canon.com/support/canon-product-advisories/firmware-notice-xf705-firmware-version-1-0-1-1"
   ],
   [
    "DVInfo forum, October 2019",
    "https://dvinfo.net/forum/canon-xf-series-4k-hd-camcorders/536929-canon-xf705-camcorder.html?nojs=1"
   ]
  ]
 },
 {
  "id": "hevc",
  "n": "H.265 files are heavy to edit",
  "who": "several",
  "now": "design",
  "ver": "Reports of 2019 and 2020",
  "what": "Users saw slow playback in Edius and Resolve. The free version of Resolve did not open the files at that time.",
  "fix": "Users convert the files first, for example to ProRes.",
  "src": [
   [
    "DVInfo forum, March 2019 to February 2020",
    "https://www.dvinfo.net/forum/canon-xf-series-4k-hd-camcorders/536586-canon-xf705-h-265-a-2.html?nojs=1"
   ]
  ]
 }
]});

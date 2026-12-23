/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "slow",
  "n": "Network falls back to 1 Gb after a few days",
  "m": [
   "store"
  ],
  "who": "single",
  "now": "open",
  "ver": "Cloud Store, date not shown",
  "what": "One user with several Mac Studios saw all 10 Gb ports drop to 1 Gb, or the monitor picture freeze. Projects then became very slow.",
  "fix": "Restarting everything helped for two or three days.",
  "src": [
   [
    "Blackmagic forum",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=1034581"
   ]
  ]
 },
 {
  "id": "internet",
  "n": "Loses the internet, so syncing stops",
  "m": [
   "mini",
   "store"
  ],
  "who": "several",
  "now": "open",
  "ver": "February and March 2025",
  "what": "The storage was still there on the network, but Dropbox did not sync.",
  "fix": "One user had connected the modem to the switch. The modem must go to the router first. Another unplugged the unit and plugged it in again.",
  "src": [
   [
    "Blackmagic forum, February to June 2025",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=1121737"
   ]
  ]
 },
 {
  "id": "podgone",
  "n": "Disk disappears after a few minutes",
  "m": [
   "pod"
  ],
  "who": "single",
  "now": "open",
  "ver": "Cloud Pod, date not shown",
  "what": "One user, with a network repeater, lost the disk after four to five minutes. Cloud Store Setup 1.6 lost the unit too.",
  "fix": "Unplugging it for 30 seconds brought it back for a while.",
  "src": [
   [
    "Blackmagic forum",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=1147058"
   ]
  ]
 },
 {
  "id": "raid",
  "n": "No choice of RAID level",
  "m": [
   "mini"
  ],
  "who": "single",
  "now": "design",
  "ver": "Review of August 2025",
  "what": "The reviewer misses basic network storage features, such as setting the RAID level.",
  "src": [
   [
    "ServeTheHome, Cloud Store Mini review, August 2025",
    "https://www.servethehome.com/blackmagic-cloud-store-mini-review-a-m-2-ssd-nas-made-too-simple/4/"
   ]
  ]
 },
 {
  "id": "height",
  "n": "Thick disks do not fit",
  "m": [
   "dock2"
  ],
  "who": "single",
  "now": "design",
  "ver": "Comment under a review of February 2025",
  "what": "A reader reports that 15 mm disks do not fit, and that some older NVMe disks were not recognized.",
  "src": [
   [
    "ServeTheHome, Cloud Dock 2 review, February 2025",
    "https://www.servethehome.com/blackmagic-cloud-dock-2-a-dual-10gbe-nas-that-is-too-easy/2/"
   ]
  ]
 }
]});

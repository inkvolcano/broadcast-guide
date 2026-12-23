/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "freeze",
  "n": "Camera freezes",
  "who": "several",
  "now": "open",
  "ver": "Reports of 2012 and 2013",
  "what": "Several users had a camera that stopped responding. One solved it with a GoPro charger and some had the camera exchanged.",
  "fix": "Take the battery out and put it back. Sweetwater also says to turn Wi-Fi off, remove BacPacs, update the camera and format the card.",
  "src": [
   [
    "DVInfo forum, November 2012 to February 2013",
    "https://www.dvinfo.net/forum/micro-pov-camera-systems/512050-gopro-hero3-freezing-problem.html"
   ],
   [
    "Sweetwater, freezing help page",
    "https://www.sweetwater.com/sweetcare/articles/my-gopro-hero3-is-freezing-up/"
   ]
  ]
 },
 {
  "id": "timelapse",
  "n": "Fast Time Lapse photos too bright",
  "who": "several",
  "now": "part",
  "ver": "GoPro fixed an exposure lock in 03.00; the list is of 2015",
  "what": "GoPro fixed an exposure lock at 0.5 and 1 second. A later list still names overexposed photos at these intervals.",
  "fix": "Use an interval of 2 seconds or more.",
  "src": [
   [
    "GoPro release notes, copy on GitHub",
    "https://raw.githubusercontent.com/KonradIT/gopro-firmware-archive/master/data/HERO3_Black.md"
   ],
   [
    "Hypoxic, HERO3 known issues, January 2015",
    "https://gethypoxic.com/blogs/technical/16480065-gopro-hero3-problem-bugs-and-known-issues-list"
   ]
  ]
 },
 {
  "id": "card",
  "n": "Lower data rate in 4K, 2.7K and Protune",
  "who": "maker",
  "now": "design",
  "ver": "From 03.00",
  "what": "GoPro lowered the rate to 35 Mb/s in these modes so that more microSD cards work.",
  "src": [
   [
    "GoPro release notes, copy on GitHub",
    "https://raw.githubusercontent.com/KonradIT/gopro-firmware-archive/master/data/HERO3_Black.md"
   ]
  ]
 },
 {
  "id": "corrupt",
  "n": "Files damaged when turned off too soon",
  "who": "single",
  "now": "open",
  "ver": "List of January 2015",
  "what": "Hypoxic says that this can happen when you turn the camera off right after a recording.",
  "fix": "Wait 5 seconds after you stop.",
  "src": [
   [
    "Hypoxic, HERO3 known issues, January 2015",
    "https://gethypoxic.com/blogs/technical/16480065-gopro-hero3-problem-bugs-and-known-issues-list"
   ]
  ]
 },
 {
  "id": "stops",
  "n": "Recording stops by itself",
  "who": "single",
  "now": "open",
  "ver": "List of January 2015",
  "what": "Hypoxic names this as a known problem.",
  "fix": "Erase or format the card in the camera.",
  "src": [
   [
    "Hypoxic, HERO3 known issues, January 2015",
    "https://gethypoxic.com/blogs/technical/16480065-gopro-hero3-problem-bugs-and-known-issues-list"
   ]
  ]
 },
 {
  "id": "charge",
  "n": "Locks up while charging",
  "who": "single",
  "now": "open",
  "ver": "List of January 2015",
  "what": "Hypoxic links this to weak power supplies.",
  "fix": "Use a supply of at least 1000 mA. Take the battery out to reset the camera.",
  "src": [
   [
    "Hypoxic, HERO3 known issues, January 2015",
    "https://gethypoxic.com/blogs/technical/16480065-gopro-hero3-problem-bugs-and-known-issues-list"
   ]
  ]
 },
 {
  "id": "onebutton",
  "n": "One-button mode works once, then locks",
  "who": "single",
  "now": "open",
  "ver": "List of January 2015",
  "what": "Hypoxic names this as a known problem.",
  "fix": "Take the battery out and in, hold the top button while you turn the camera on, then turn the mode off.",
  "src": [
   [
    "Hypoxic, HERO3 known issues, January 2015",
    "https://gethypoxic.com/blogs/technical/16480065-gopro-hero3-problem-bugs-and-known-issues-list"
   ]
  ]
 },
 {
  "id": "tv",
  "n": "Low-resolution preview on a TV",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 03.00",
  "what": "The HDMI preview was in low resolution.",
  "fix": "Update to 03.00 or later.",
  "src": [
   [
    "GoPro release notes, copy on GitHub",
    "https://raw.githubusercontent.com/KonradIT/gopro-firmware-archive/master/data/HERO3_Black.md"
   ]
  ]
 }
]});

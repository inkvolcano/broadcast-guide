/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({
 "checked": "23 Dec 2026",
 "items": [
  {
   "id": "hdcp",
   "n": "Black picture from a player or console",
   "m": [
    "pro-4k",
    "shuttle-usb"
   ],
   "who": "several",
   "now": "design",
   "ver": "Intensity Shuttle and Pro 4K",
   "what": "Users see no picture from devices such as a PS3, a Switch or a Chromecast. Others point to copy protection (HDCP) as the cause.",
   "fix": "Use a source without HDCP, such as a camera.",
   "src": [
    [
     "Blackmagic forum, May 2018",
     "https://forum.blackmagicdesign.com/viewtopic.php?p=411756"
    ],
    [
     "OBS forum, May 2022",
     "https://obsproject.com/forum/threads/trouble-with-blackmagic-intensity-4k-capture-card.155978"
    ]
   ]
  },
  {
   "id": "p60",
   "n": "Shuttle USB 3.0: no picture at 1080p60",
   "m": [
    "shuttle-usb"
   ],
   "who": "several",
   "now": "design",
   "ver": "2018",
   "what": "Forum members say that the Shuttle does not support this format.",
   "fix": "Set the source to 1080p30 or 1080i50.",
   "src": [
    [
     "Blackmagic forum, May 2018",
     "https://forum.blackmagicdesign.com/viewtopic.php?p=411756"
    ]
   ]
  },
  {
   "id": "vhs",
   "n": "Shuttle USB 3.0: VHS picture flashes",
   "m": [
    "shuttle-usb"
   ],
   "who": "single",
   "now": "design",
   "ver": "2018",
   "what": "The picture of a video recorder changed between signal and black.",
   "fix": "Others advise a time base corrector or a frame synchronizer.",
   "src": [
    [
     "Blackmagic forum, 2018",
     "https://forum.blackmagicdesign.com/viewtopic.php?p=411756"
    ]
   ]
  },
  {
   "id": "tb",
   "n": "Shuttle Thunderbolt: HDMI not detected",
   "m": [
    "shuttle-tb"
   ],
   "who": "single",
   "now": "open",
   "ver": "February 2019",
   "what": "A user got no input with three sources and several cables. The thread has no fix.",
   "src": [
    [
     "Blackmagic forum, February 2019",
     "https://forum.blackmagicdesign.com/viewtopic.php?p=480733"
    ]
   ]
  }
 ]
});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "grey",
  "n": "Settings are greyed out on newer Macs",
  "m": [
   "dp",
   "dvi"
  ],
  "who": "several",
  "now": "part",
  "ver": "From OS X 10.11",
  "what": "Many users could not change any setting. In 2016 Blackmagic said that the last update was for 10.10.",
  "fix": "A user got it working in 2018 with the driver in a Windows virtual machine and HDLink Utility 3.5.5 on the Mac.",
  "src": [
   [
    "Blackmagic forum, May 2016 to March 2021",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=306557"
   ]
  ]
 },
 {
  "id": "edid",
  "n": "Picture forced to 60 Hz",
  "m": [
   "dp"
  ],
  "who": "single",
  "now": "design",
  "ver": "HDLink Pro 3D DisplayPort, February 2013",
  "what": "With EDID on, the unit follows the rate that the monitor prefers, which is bad for grading.",
  "fix": "Use HDLink 3.5.2 or later and choose Override EDID in Preferences.",
  "src": [
   [
    "ProVideo Coalition, 26 February 2013",
    "https://www.provideocoalition.com/why-you-must-de-activate-edid-on-your-hdlink-aka-band-aid/amp/"
   ]
  ]
 }
]});

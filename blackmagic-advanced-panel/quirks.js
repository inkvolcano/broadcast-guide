/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "linux",
  "n": "Not found after the update to Resolve 16",
  "who": "several",
  "now": "fixed",
  "ver": "Resolve 16 beta on Linux",
  "what": "The panel was ignored because its firmware had not been updated. Blackmagic confirmed the fault.",
  "fix": "Update to Resolve 16 beta 2 or later.",
  "src": [
   [
    "Blackmagic forum, April 2019 to April 2021",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=749274"
   ]
  ]
 },
 {
  "id": "mac",
  "n": "Mac: firmware update does not start",
  "who": "single",
  "now": "fixed",
  "ver": "April 2019",
  "what": "The panel was not found after the update.",
  "fix": "Set the panel to None in Preferences and restart. Then set it to Advanced and restart.",
  "src": [
   [
    "Blackmagic forum, April 2019 to April 2021",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=749274"
   ]
  ]
 },
 {
  "id": "back",
  "n": "Going back to Resolve 15 needs a Mac",
  "who": "maker",
  "now": "design",
  "ver": "After Resolve 16",
  "what": "Resolve 15 on Windows or Linux cannot put back the older panel firmware.",
  "fix": "Connect the panel to a Mac with Resolve 15.",
  "src": [
   [
    "Blackmagic forum, April 2019 to April 2021",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=749274"
   ]
  ]
 },
 {
  "id": "free",
  "n": "Does not work with the free Resolve",
  "who": "several",
  "now": "design",
  "ver": "April 2021, version 17.1",
  "what": "A user could not find the panels. The free version does not support the Advanced Panel.",
  "fix": "Use DaVinci Resolve Studio.",
  "src": [
   [
    "Blackmagic forum, April 2019 to April 2021",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=749274"
   ]
  ]
 }
]});

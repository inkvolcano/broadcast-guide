/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "slow",
  "n": "Buttons react late",
  "who": "maker",
  "now": "part",
  "ver": "CellCom and FreeSpeak beltpacks",
  "what": "Clear-Com says that the beltpack firmware is not the cause.",
  "fix": "Check the cable, splitter and antennas in that area first. If that does not help, the beltpack needs a new DECT calibration at a service center.",
  "src": [
   [
    "Clear-Com, slow button response",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158749874/Wireless+Slow+Delayed+button+response+on+FreeSpeak+CellCom+beltpacks"
   ]
  ]
 },
 {
  "id": "led",
  "n": "No charging light",
  "who": "maker",
  "now": "design",
  "ver": "Mark I beltpacks",
  "what": "Only the Mark II has this light. On a Mark II, the batteries may be missing or the wrong way round, or the charging socket is broken.",
  "fix": "Check that the sled holds NiMH batteries the right way round.",
  "src": [
   [
    "Clear-Com, charging LED",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158808774"
   ]
  ]
 },
 {
  "id": "page",
  "n": "Goes back to page 1",
  "who": "maker",
  "now": "fixed",
  "ver": "Before beltpack firmware xx215, FreeSpeak Integra",
  "what": "This happened after a restart, when the beltpack went out of range and came back.",
  "fix": "Update to version xx215.",
  "src": [
   [
    "Clear-Com, beltpack firmware 3k010215",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158681980"
   ]
  ]
 }
]});

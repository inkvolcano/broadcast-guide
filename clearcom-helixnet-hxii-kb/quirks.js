/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "unsup",
  "n": "\"Unsupported HMS. Upgrade.\"",
  "who": "maker",
  "now": "design",
  "ver": "Notice of February 2023",
  "what": "HelixNet stations built from early 2023 have a new memory part and do not run older firmware.",
  "fix": "Update the host: HMS-4X to 4.4 or later, Arcadia to 2.8 or later.",
  "src": [
   [
    "Clear-Com support, \"Unsupported\" message",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/2505768961/HelixNet+Endpoints+Display+Unsupported"
   ]
  ]
 },
 {
  "id": "empty",
  "n": "Keys are empty after power-on",
  "who": "maker",
  "now": "open",
  "ver": "Stations in Local Config",
  "what": "Clear-Com describes HelixNet stations that lose their key settings at every restart.",
  "fix": "Reset only that station to default, then assign the keys again.",
  "src": [
   [
    "Clear-Com support, key assignments after a power cycle",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158785927/Helixnet+HelixNet+endpoint+does+not+retain+key+assignments+after+powercycle"
   ]
  ]
 },
 {
  "id": "mismatch",
  "n": "\"Firmware mismatch\"",
  "who": "maker",
  "now": "design",
  "what": "The station has another version than the main station, and the main station cannot find the matching file. The page is about the older HRM and HKB-2X stations.",
  "fix": "Put the firmware files on a USB stick in the main station, restart the station and leave the stick in.",
  "src": [
   [
    "Clear-Com support, \"firmware mismatch\" message",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158751785"
   ]
  ]
 },
 {
  "id": "oneway",
  "n": "Sound in one direction only",
  "who": "maker",
  "now": "fixed",
  "ver": "Arcadia systems before release 3.0",
  "what": "Network limits could cause this on some HelixNet stations.",
  "fix": "Update Arcadia to 3.0 or later.",
  "src": [
   [
    "Clear-Com, Arcadia 4.1 release notes",
    "https://www.clearcom.com/downloadcenter/software-firmware/Arcadia_v4.1/Arcadia_Central_Station_R4.1_ReleaseNote-PUB-00108T.pdf"
   ]
  ]
 },
 {
  "id": "program",
  "n": "Program sound loses its assignment",
  "who": "maker",
  "now": "fixed",
  "ver": "Arcadia systems before release 3.0",
  "what": "This could happen after the system had been on for a long time.",
  "fix": "Update Arcadia to 3.0 or later.",
  "src": [
   [
    "Clear-Com, Arcadia 4.1 release notes",
    "https://www.clearcom.com/downloadcenter/software-firmware/Arcadia_v4.1/Arcadia_Central_Station_R4.1_ReleaseNote-PUB-00108T.pdf"
   ]
  ]
 },
 {
  "id": "toggle",
  "n": "Channel key had to be switched off and on",
  "who": "maker",
  "now": "fixed",
  "ver": "Arcadia systems before release 4.0.2",
  "what": "This was needed after a restart, or when a station lost its connection while talk was latched.",
  "fix": "Update Arcadia to 4.0.2 or later.",
  "src": [
   [
    "Clear-Com, Arcadia 4.1 release notes",
    "https://www.clearcom.com/downloadcenter/software-firmware/Arcadia_v4.1/Arcadia_Central_Station_R4.1_ReleaseNote-PUB-00108T.pdf"
   ]
  ]
 }
]});

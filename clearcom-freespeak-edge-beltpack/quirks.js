/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "chain",
  "n": "Disconnects when a linked transceiver restarts",
  "who": "maker",
  "now": "open",
  "ver": "Limitation in Eclipse HX 13.1.0",
  "what": "Restarting an Edge transceiver further down a daisy chain can disconnect beltpacks.",
  "src": [
   [
    "Clear-Com, Eclipse HX 13.1.0 release notes",
    "https://www.clearcom.com/DownloadCenter/manuals/EclipseHX_v13.1/EclipseHX_v13.1.0A_ReleaseNote-PUB-00241A.pdf"
   ]
  ]
 },
 {
  "id": "screen",
  "n": "Display froze now and then",
  "who": "maker",
  "now": "fixed",
  "ver": "Fixed in the notes of Eclipse HX 13.1.0",
  "what": "The display could freeze at random.",
  "fix": "Update the beltpack.",
  "src": [
   [
    "Clear-Com, Eclipse HX 13.1.0 release notes",
    "https://www.clearcom.com/DownloadCenter/manuals/EclipseHX_v13.1/EclipseHX_v13.1.0A_ReleaseNote-PUB-00241A.pdf"
   ]
  ]
 },
 {
  "id": "key5",
  "n": "Key 5 was overwritten",
  "who": "maker",
  "now": "fixed",
  "ver": "Fixed in the notes of Eclipse HX 13.1.0",
  "what": "Changing the reply key in the panel programming put a clear key on key 5.",
  "fix": "Update Eclipse HX.",
  "src": [
   [
    "Clear-Com, Eclipse HX 13.1.0 release notes",
    "https://www.clearcom.com/DownloadCenter/manuals/EclipseHX_v13.1/EclipseHX_v13.1.0A_ReleaseNote-PUB-00241A.pdf"
   ]
  ]
 },
 {
  "id": "dark",
  "n": "Dark Mode forgotten after a restart",
  "who": "maker",
  "now": "fixed",
  "ver": "Listed as fixed in the FSE-Base release notes",
  "what": "The Dark Mode setting of the role was lost.",
  "fix": "Update the base station.",
  "src": [
   [
    "Clear-Com, FreeSpeak Edge Base 4.1 release note",
    "https://www.clearcom.com/downloadcenter/software-firmware/FreeSpeakEdge_Base_v4.1/FreeSpeak_Edge_Base_R4.1_ReleaseNote-PUB-00106-21T.pdf"
   ]
  ]
 },
 {
  "id": "role",
  "n": "Role stayed blocked",
  "who": "maker",
  "now": "fixed",
  "ver": "Listed as fixed in the FSE-Base release notes",
  "what": "You could not choose a role after the beltpack that last used it went offline.",
  "fix": "Update the base station.",
  "src": [
   [
    "Clear-Com, FreeSpeak Edge Base 4.1 release note",
    "https://www.clearcom.com/downloadcenter/software-firmware/FreeSpeakEdge_Base_v4.1/FreeSpeak_Edge_Base_R4.1_ReleaseNote-PUB-00106-21T.pdf"
   ]
  ]
 }
]});

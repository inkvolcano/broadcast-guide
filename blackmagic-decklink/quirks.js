/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "bsod",
  "n": "Windows blue screen in BlackmagicIO.sys",
  "who": "several",
  "now": "part",
  "ver": "Desktop Video on Windows 10 and 11, 2023 to 2025",
  "what": "Blackmagic wrote in July 2023 that 12.5.1 fixes the Windows 11 blue screen, and two users confirmed it. Other users still reported blue screens in 2024 and 2025, with Duo, Quad 2 and 8K cards.",
  "fix": "Update Desktop Video. One user installed 12.8.1 and turned off the AVStream devices, but programs that use DirectShow then lose the card.",
  "src": [
   [
    "Blackmagic forum, May 2023 to October 2024",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=1088789"
   ],
   [
    "Blackmagic forum, February 2023 to April 2025",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=949369"
   ]
  ]
 },
 {
  "id": "late",
  "n": "Inputs appear minutes after start-up",
  "who": "several",
  "now": "part",
  "ver": "Two 8K cards in one computer, December 2024",
  "what": "The signals came late and the input settings were lost. Another user saw only the first input after a start.",
  "fix": "A driver change solved it for the first user. The other says that Desktop Video 14.3 fixed it.",
  "src": [
   [
    "Blackmagic forum, December 2024",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=1110165"
   ]
  ]
 },
 {
  "id": "mac",
  "n": "Mac does not see the card",
  "who": "single",
  "now": "open",
  "ver": "DeckLink 8K Pro, the model before the G2, on a Mac mini M4",
  "what": "Desktop Video Setup did not find the card until its extensions were allowed.",
  "fix": "In System Settings, General, Login Items & Extensions, turn on the extensions of Desktop Video.",
  "src": [
   [
    "Blackmagic forum, topic of 2024 and 2025",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=1108662"
   ]
  ]
 }
]});

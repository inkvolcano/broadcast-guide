/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "over",
  "n": "Cards and ports go offline",
  "who": "maker",
  "now": "fixed",
  "ver": "UIC software before 8.5.U2",
  "what": "This happened when the network card (NIC) was overloaded.",
  "fix": "Update to 8.5.2 or later.",
  "src": [
   [
    "Riedel, Artist 8.5.4 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Artist_Release_Notes_854_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "panel",
  "n": "1200 series panel does not connect",
  "who": "maker",
  "now": "fixed",
  "ver": "UIC software before 8.5.U2",
  "what": "This came up with an ST 2022-7 connection when one media port was unplugged while the subscriber card started.",
  "fix": "Update to 8.5.2 or later.",
  "src": [
   [
    "Riedel, Artist 8.5.4 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Artist_Release_Notes_854_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "level",
  "n": "Bolero level keeps changing",
  "who": "maker",
  "now": "fixed",
  "ver": "UIC software before 8.5.U2",
  "what": "This happened with several functions stacked on one Bolero key.",
  "fix": "Update to 8.5.2 or later.",
  "src": [
   [
    "Riedel, Artist 8.5.4 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Artist_Release_Notes_854_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "delay",
  "n": "Late response to a key",
  "who": "maker",
  "now": "fixed",
  "ver": "UIC software before 8.5.U3",
  "what": "In very large and busy systems, keys on 1200 series panels reacted late.",
  "fix": "Update to 8.5.4.",
  "src": [
   [
    "Riedel, Artist 8.5.4 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Artist_Release_Notes_854_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "alarm",
  "n": "False alarm in Director",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 8.5",
  "what": "This happened with Director connected to a subscriber card instead of the network card.",
  "fix": "Update to 8.5 or later.",
  "src": [
   [
    "Riedel, Artist 8.5.4 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Artist_Release_Notes_854_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "direct",
  "n": "Director cannot connect to a card without a setup",
  "who": "maker",
  "now": "design",
  "ver": "Version 8.5",
  "what": "A subscriber card (SIC) must first be set as MADI or AES67.",
  "fix": "Connect Director in another way first.",
  "src": [
   [
    "Riedel, Artist 8.5.4 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Artist_Release_Notes_854_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "none",
  "n": "No DHCP, DNS or snapshots",
  "who": "maker",
  "now": "design",
  "ver": "Version 8.5.4",
  "what": "Riedel lists these as not supported on the Artist-1024.",
  "src": [
   [
    "Riedel, Artist 8.5.4 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Artist_Release_Notes_854_JP_HIC.pdf"
   ]
  ]
 }
]});

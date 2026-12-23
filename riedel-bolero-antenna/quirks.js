/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "newhw",
  "n": "Newer antennas need firmware 3.3.1",
  "who": "maker",
  "now": "design",
  "ver": "Made from the second quarter of 2025",
  "what": "They do not work with older firmware.",
  "fix": "Use 3.3.1 or later in the whole system.",
  "src": [
   [
    "Riedel, Bolero 3.3.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Bolero_Release_Notes_3_3_1_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "down",
  "n": "Going back loses the setup",
  "who": "maker",
  "now": "design",
  "ver": "From firmware 3.3.1",
  "what": "Network space, antenna setup and IP addresses are lost. A saved setup does not load in an older version.",
  "fix": "To reach 1.x or 2.x, go to 3.0.0 first.",
  "src": [
   [
    "Riedel, Bolero 3.3.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Bolero_Release_Notes_3_3_1_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "dhcp",
  "n": "Multicast from the old address",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 3.3.1",
  "what": "With DHCP the antenna could go on asking for streams from its old address.",
  "fix": "Update to firmware 3.3.1 or later.",
  "src": [
   [
    "Riedel, Bolero 3.3.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Bolero_Release_Notes_3_3_1_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "ssh",
  "n": "Security hole in OpenSSH",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 3.3.1",
  "what": "Riedel closed CVE-2024-6387, also called regreSSHion.",
  "fix": "Update to firmware 3.3.1 or later.",
  "src": [
   [
    "Riedel, Bolero 3.3.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Bolero_Release_Notes_3_3_1_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "slow",
  "n": "Web page is slow in large systems",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 3.3.0",
  "what": "This came up with 50 or more antennas or 100 or more beltpacks.",
  "fix": "Update to firmware 3.3.0 or later.",
  "src": [
   [
    "Riedel, Bolero 3.3.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Bolero_Release_Notes_3_3_1_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "ptp",
  "n": "Artist card cannot be the clock for Bolero",
  "who": "maker",
  "now": "design",
  "ver": "Integrated mode",
  "what": "The AES67-108 card can send PTP, but Riedel says not to use it as the reference of a Bolero system.",
  "fix": "Use a Bolero antenna or another grandmaster as clock.",
  "src": [
   [
    "Riedel, Bolero 3.3.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Bolero_Release_Notes_3_3_1_JP_HIC.pdf"
   ]
  ]
 },
 {
  "id": "link",
  "n": "Standalone Link mode needs G2 hardware",
  "who": "maker",
  "now": "design",
  "what": "Antennas with hardware G1 (revision 10.xx) do not have this mode.",
  "src": [
   [
    "Riedel, Bolero 3.3.1 release notes (Japanese)",
    "https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Bolero_Release_Notes_3_3_1_JP_HIC.pdf"
   ]
  ]
 }
]});

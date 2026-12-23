/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "gateway",
  "n": "Wrong network address after start",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v4.3",
  "what": "Now and then the HELO used the address of its default gateway instead of its own fixed address.",
  "fix": "Update to v4.3 or later.",
  "src": [
   [
    "AJA, HELO v4.3 release notes",
    "https://www.aja.com/pdf/2022/AJA_HELO_Release%20Notes%20v4.3.pdf"
   ]
  ]
 },
 {
  "id": "webui",
  "n": "Web page stops responding",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v4.3",
  "what": "This could happen after a long loss of contact with the streaming platform.",
  "fix": "Update to v4.3 or later.",
  "src": [
   [
    "AJA, HELO v4.3 release notes",
    "https://www.aja.com/pdf/2022/AJA_HELO_Release%20Notes%20v4.3.pdf"
   ]
  ]
 },
 {
  "id": "dhcp",
  "n": "Recording to network storage breaks off",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v4.3",
  "what": "The recording ended when the DHCP address was renewed during the recording.",
  "fix": "Update to v4.3 or later.",
  "src": [
   [
    "AJA, HELO v4.3 release notes",
    "https://www.aja.com/pdf/2022/AJA_HELO_Release%20Notes%20v4.3.pdf"
   ]
  ]
 },
 {
  "id": "degrade",
  "n": "Stream quality drops again and again",
  "who": "maker",
  "now": "fixed",
  "ver": "Before v4.3",
  "what": "Some video content made the quality of the encoded picture drop repeatedly.",
  "fix": "Update to v4.3 or later.",
  "src": [
   [
    "AJA, HELO v4.3 release notes",
    "https://www.aja.com/pdf/2022/AJA_HELO_Release%20Notes%20v4.3.pdf"
   ]
  ]
 },
 {
  "id": "psf",
  "n": "PsF sources may not be seen",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in v4.3, SDI input",
  "what": "A PsF signal may not appear as a valid input.",
  "src": [
   [
    "AJA, HELO v4.3 release notes",
    "https://www.aja.com/pdf/2022/AJA_HELO_Release%20Notes%20v4.3.pdf"
   ]
  ]
 },
 {
  "id": "out",
  "n": "Outputs do not show the encoded program",
  "who": "maker",
  "now": "design",
  "ver": "v4.3",
  "what": "SDI OUT is a loop of SDI IN. HDMI OUT is a monitor output, and AJA says that it may not be suitable for broadcast. An HDMI input cannot be seen on SDI OUT.",
  "src": [
   [
    "AJA, HELO v4.3 release notes",
    "https://www.aja.com/pdf/2022/AJA_HELO_Release%20Notes%20v4.3.pdf"
   ]
  ]
 },
 {
  "id": "fat",
  "n": "No FAT32 for long recordings",
  "who": "maker",
  "now": "design",
  "ver": "v4.3",
  "what": "The long segment record mode does not support FAT32 media.",
  "src": [
   [
    "AJA, HELO v4.3 release notes",
    "https://www.aja.com/pdf/2022/AJA_HELO_Release%20Notes%20v4.3.pdf"
   ]
  ]
 },
 {
  "id": "chan",
  "n": "Wrong number of audio channels on the web page",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in v4.3",
  "what": "The web page can show the channel count incorrectly.",
  "src": [
   [
    "AJA, HELO v4.3 release notes",
    "https://www.aja.com/pdf/2022/AJA_HELO_Release%20Notes%20v4.3.pdf"
   ]
  ]
 }
]});

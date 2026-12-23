/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "level-b2",
  "n": "3G level B seen as interlaced",
  "m": [
   "am12",
   "ama12"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before Mini-Config 2.27.1 (2026)",
  "what": "The converter wrongly reported 3G-B signals as interlaced or PsF.",
  "fix": "Update the converter with Mini-Config 2.27.1 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.27.1 release notes",
    "https://www.aja.com/pdf/2026/AJA_Mini-Config_Release_Notes_v2.27.1.pdf"
   ]
  ]
 },
 {
  "id": "fiber-audio",
  "n": "No sound with only a fiber input",
  "m": [
   "am12"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before Mini-Config 2.27.1 (2026)",
  "what": "With fiber into the SFP, the audio outputs worked only if there was also an SDI input.",
  "fix": "Update the converter with Mini-Config 2.27.1 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.27.1 release notes",
    "https://www.aja.com/pdf/2026/AJA_Mini-Config_Release_Notes_v2.27.1.pdf"
   ]
  ]
 },
 {
  "id": "new-units",
  "n": "Newer units need newer Mini-Config",
  "m": [
   "am12",
   "ama12"
  ],
  "who": "maker",
  "now": "design",
  "ver": "12G-AM from assembly 109149-R2, 12G-AMA from assembly 108628-R3",
  "what": "These units work only with Mini-Config 2.26.6 or later.",
  "fix": "Look at \"Assembly\" on the Info tab, and use a new enough Mini-Config.",
  "c": "usb",
  "src": [
   [
    "AJA, Mini-Config 2.26.7 release notes",
    "https://www.aja.com/pdf/2023/AJA_Mini-Config_Release_Notes_v2.26.7.pdf"
   ]
  ]
 },
 {
  "id": "level-b",
  "n": "1080p level B from some devices not always recognised",
  "m": [
   "am12",
   "ama12"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Fixed in Mini-Config 2.26.6 (2023)",
  "what": "The converter did not always detect and report this signal correctly when it came from a Decimator converter or a Blackmagic ATEM.",
  "fix": "Update the converter with Mini-Config 2.26.6 or later.",
  "c": "sdi",
  "src": [
   [
    "AJA, Mini-Config 2.26.6 release notes",
    "https://www.aja.com/pdf/2023/AJA_Mini-Config_Release_Notes_v2.26.6.pdf"
   ]
  ]
 },
 {
  "id": "sample-rate",
  "n": "Audio could be marked with the wrong sample rate",
  "m": [
   "am12",
   "ama12"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Fixed in Mini-Config 2.26.6 (2023)",
  "what": "The information that goes along with the audio in the SDI output could give an incorrect sample rate.",
  "fix": "Update the converter with Mini-Config 2.26.6 or later.",
  "c": "out",
  "src": [
   [
    "AJA, Mini-Config 2.26.6 release notes",
    "https://www.aja.com/pdf/2023/AJA_Mini-Config_Release_Notes_v2.26.6.pdf"
   ]
  ]
 },
 {
  "id": "hanc",
  "n": "Channel pairs did not work properly with HANC off",
  "m": [
   "am12"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Fixed in Mini-Config 2.26.7 (2023)",
  "what": "With HANC turned off, the audio channel pairs were not operating properly.",
  "fix": "Update the converter with Mini-Config 2.26.7 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.26.7 release notes",
    "https://www.aja.com/pdf/2023/AJA_Mini-Config_Release_Notes_v2.26.7.pdf"
   ]
  ]
 },
 {
  "id": "hdr-status",
  "n": "HDR status was wrong",
  "m": [
   "am12",
   "ama12"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Fixed in Mini-Config 2.26.7 (2023)",
  "what": "The HDR transfer status was read from the wrong part of the signal data.",
  "fix": "Update the converter with Mini-Config 2.26.7 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.26.7 release notes",
    "https://www.aja.com/pdf/2023/AJA_Mini-Config_Release_Notes_v2.26.7.pdf"
   ]
  ]
 },
 {
  "id": "status-blank",
  "n": "Mini-Config did not show the format correctly",
  "m": [
   "am12",
   "ama12"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Fixed in Mini-Config 2.26.5 and 2.26.6 (2023)",
  "what": "Color space and bit depth were not reported, and video at 47.95 or 48 frames per second showed as \"??\".",
  "fix": "Update the converter with Mini-Config 2.26.6 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.26.5 release notes",
    "https://www.aja.com/pdf/2023/AJA_Mini-Config_Release_Notes_v2.26.5.pdf"
   ],
   [
    "AJA, Mini-Config 2.26.6 release notes",
    "https://www.aja.com/pdf/2023/AJA_Mini-Config_Release_Notes_v2.26.6.pdf"
   ]
  ]
 },
 {
  "id": "needs-sdi",
  "n": "Embedding needed an SDI source on older firmware",
  "m": [
   "am12",
   "ama12"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before Mini-Config 2.26.4 (2022)",
  "what": "Embedding audio did not work without a source on the SDI input. AJA added an internal signal generator for this.",
  "fix": "Update the converter with Mini-Config 2.26.4 or later.",
  "c": "sdi",
  "src": [
   [
    "AJA, Mini-Config 2.26.4 release notes",
    "https://www.aja.com/pdf/2022/AJA_Mini-Config_Release_Notes_v2.26.4.pdf"
   ]
  ]
 },
 {
  "id": "mute",
  "n": "No output at all without an SDI input",
  "m": [
   "am3",
   "ama3"
  ],
  "who": "maker",
  "now": "design",
  "ver": "From Mini-Config 2.23.3 (2019)",
  "what": "The converter mutes its video and audio outputs when it sees no active SDI video.",
  "c": "sdi",
  "src": [
   [
    "AJA, Mini-Config 2.23.3 release notes",
    "https://www.aja.com/pdf/2019/AJA_Mini-Config%E2%80%93Release%20Notes_v2.23.3.pdf"
   ]
  ]
 }
]});

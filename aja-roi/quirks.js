/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "stuck",
  "n": "Converter can stop working",
  "who": "maker",
  "now": "fixed",
  "ver": "Before Mini-Config 2.27.1 (2026)",
  "what": "Some settings could no longer be changed and the converter became unusable.",
  "fix": "Update with Mini-Config 2.27.1 or later. If it has already happened, AJA asks you to contact its support.",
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
   "dp"
  ],
  "who": "maker",
  "now": "design",
  "ver": "From assembly 105765-R2",
  "what": "These units work only with Mini-Config 2.26.7 or later.",
  "fix": "Look at \"Assembly\" on the Info tab, and use a new enough Mini-Config.",
  "src": [
   [
    "AJA, Mini-Config 2.26.7 release notes",
    "https://www.aja.com/pdf/2023/AJA_Mini-Config_Release_Notes_v2.26.7.pdf"
   ]
  ]
 },
 {
  "id": "timing",
  "n": "Newer units had other output timing",
  "m": [
   "dp"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Assembly 105765-R2 or newer, before Mini-Config 2.26.8 (2024)",
  "what": "The timing of the video output against the reference was not the same as on older units.",
  "fix": "Update with Mini-Config 2.26.8 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.26.8 release notes",
    "https://www.aja.com/pdf/2024/AJA_Mini-Config_Release_Notes_v2.26.8.pdf"
   ]
  ]
 },
 {
  "id": "preset",
  "n": "Preset did not set everything",
  "who": "maker",
  "now": "fixed",
  "ver": "Before Mini-Config 2.26.3 (2022)",
  "what": "Not all settings were restored when you recalled a preset.",
  "fix": "Update with Mini-Config 2.26.3 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.26.3 release notes",
    "https://www.aja.com/pdf/2022/AJA_Mini-Config_Release_Notes_v2.26.3.pdf"
   ]
  ]
 },
 {
  "id": "columns",
  "n": "Black edge on HDMI",
  "m": [
   "sdi"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before Mini-Config 2.26.2 (2021)",
  "what": "The last two columns of pixels were black when an interlaced source became progressive.",
  "fix": "Update with Mini-Config 2.26.2 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.26.2 release notes",
    "https://www.aja.com/pdf/2021/AJA_Mini-Config_Release_Notes_v2.26.2.pdf"
   ]
  ]
 },
 {
  "id": "sdlock",
  "n": "Weak lock on SD signals",
  "m": [
   "sdi"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before Mini-Config 2.20 (2017)",
  "what": "AJA improved how the converter locks to SD-SDI.",
  "fix": "Update with Mini-Config 2.20 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.20 release notes",
    "https://www.aja.com/pdf/2017/AJA_MiniConfig_ReleaseNotes_v2.20.pdf"
   ]
  ]
 },
 {
  "id": "dplock",
  "n": "Weak lock on DisplayPort signals",
  "m": [
   "dp"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before Mini-Config 2.19 (2017)",
  "what": "AJA improved how the converter locks to its input.",
  "fix": "Update with Mini-Config 2.19 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.19 release notes",
    "https://www.aja.com/pdf/2017/AJA_MiniConfig_ReleaseNotes_v2.19.pdf"
   ]
  ]
 },
 {
  "id": "levels",
  "n": "Wrong video levels from a DVI source",
  "m": [
   "hdmi",
   "dvi"
  ],
  "who": "maker",
  "now": "fixed",
  "ver": "Before Mini-Config 2.15.0 (2016)",
  "what": "The converter did not process the input levels of a DVI source correctly.",
  "fix": "Update with Mini-Config 2.15.0 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.15.0 release notes",
    "https://www.aja.com/pdf/2016/AJA_MiniConfig_ReleaseNotes_v2.15.0.pdf"
   ]
  ]
 },
 {
  "id": "border",
  "n": "Region border visible on the SDI output",
  "m": [
   "hdmi"
  ],
  "who": "single",
  "now": "open",
  "ver": "Review of September 2016",
  "what": "The buyer saw the border on SDI until pressing Enter. The control window was on SDI too, until it was minimized.",
  "src": [
   [
    "B&H, ROI-HDMI reviews and questions",
    "https://www.bhphotovideo.com/c/product/1186299-REG/aja_roi_hdmi_hdmi_to_sdi_mini.html"
   ]
  ]
 },
 {
  "id": "levelb",
  "n": "No 3G-SDI Level B output",
  "who": "maker",
  "now": "design",
  "ver": "Answer of AJA, August 2018",
  "what": "AJA says that the ROI family does not support it. The question was about Blackmagic equipment.",
  "src": [
   [
    "B&H, ROI-HDMI reviews and questions",
    "https://www.bhphotovideo.com/c/product/1186299-REG/aja_roi_hdmi_hdmi_to_sdi_mini.html"
   ]
  ]
 }
]});

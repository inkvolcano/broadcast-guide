/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "new-units",
  "n": "Newer units need newer Mini-Config",
  "who": "maker",
  "now": "design",
  "ver": "From assembly 103981-R5",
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
  "id": "rate",
  "n": "Output rate shown twice as high",
  "who": "maker",
  "now": "fixed",
  "ver": "Before Mini-Config 2.26.9 (2024)",
  "what": "With Enable PtoPsF on, the output formats were shown at double the frame rate.",
  "fix": "Update with Mini-Config 2.26.9 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.26.9 release notes",
    "https://www.aja.com/pdf/2024/AJA_Mini-Config_Release_Notes_v2.26.9_r1.pdf"
   ]
  ]
 },
 {
  "id": "led",
  "n": "Status light did not work",
  "who": "maker",
  "now": "fixed",
  "ver": "Mini-Config 2.25.0 (2020)",
  "what": "This version turned off the function of the light by mistake.",
  "fix": "Update with Mini-Config 2.25.1 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.25.1 release notes",
    "https://www.aja.com/pdf/2020/AJA_Mini-Config_Release_Notes_v2.25.1.pdf"
   ]
  ]
 },
 {
  "id": "scale",
  "n": "Flaws when converting from 1080p",
  "who": "maker",
  "now": "fixed",
  "ver": "Before Mini-Config 2.21.4 (2018)",
  "what": "AJA improved possible artifacts at lower resolutions, motion in 1080i and jagged edges in 525i and 625i.",
  "fix": "Update with Mini-Config 2.21.4 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.21.4 release notes",
    "https://www.aja.com/pdf/2018/AJA_MiniConfig_ReleaseNotes_v2.21.4.pdf"
   ]
  ]
 },
 {
  "id": "sync",
  "n": "Sound not in sync",
  "who": "maker",
  "now": "fixed",
  "ver": "Before Mini-Config 2.15.1 (2016)",
  "what": "The audio delay was not right in all formats. CRC errors on the SDI output were also possible.",
  "fix": "Update with Mini-Config 2.15.1 or later.",
  "src": [
   [
    "AJA, Mini-Config 2.15.1 release notes",
    "https://www.aja.com/pdf/2016/AJA_MiniConfig_ReleaseNotes_v2.15.1.pdf"
   ]
  ]
 },
 {
  "id": "frc",
  "n": "No general frame rate conversion",
  "who": "single",
  "now": "design",
  "ver": "Answer of August 2018",
  "what": "An answer on the shop page says that the unit follows the input rate, except for 23.98 to 59.94 and 24 to 60.",
  "src": [
   [
    "B&H, question of August 2018",
    "https://www.bhphotovideo.com/c/product/899164-REG/AJA_udc_Up_Down_Cross_Converter.html"
   ]
  ]
 }
]});

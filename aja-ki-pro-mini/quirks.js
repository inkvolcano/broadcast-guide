/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "heat",
  "n": "Stops recording when it gets hot",
  "who": "several",
  "now": "open",
  "ver": "Reports of November 2011",
  "what": "Two users lost recordings, one on a hot day outside and one in a warm control room. Heat was suspected, not proven.",
  "fix": "AJA advised standing the unit up for airflow, the fan setting Normal or Quiet Auto, and cards formatted in the unit.",
  "src": [
   [
    "DVinfo forum, November 2011",
    "https://www.dvinfo.net/forum/aja-io-ki-pro/502596-ki-pro-mini-heat-there-issue.html?nojs=1"
   ]
  ]
 },
 {
  "id": "lexar",
  "n": "Lexar 32 GB 600x card: nothing is recorded",
  "who": "maker",
  "now": "design",
  "ver": "Notice of March 2011",
  "what": "With this card in the slot at power-up, the unit shows that it records but writes nothing. AJA took the card off its approved list.",
  "fix": "Use another approved card, or insert this one after power-up.",
  "src": [
   [
    "AJA notice, Creative COW, 2 March 2011",
    "https://creativecow.net/forums/thread/notice-regarding-ki-pro-mini-qualified-cf-cards-2/"
   ]
  ]
 },
 {
  "id": "red",
  "n": "RED cameras: Camera Data does not work",
  "who": "maker",
  "now": "open",
  "ver": "Version 4.0",
  "what": "The setting 13.1 Camera Data does not work as expected for RED One and RED Epic.",
  "fix": "AJA advised RED users to stay on version 3.0.",
  "src": [
   [
    "AJA, Ki Pro Mini release notes 4.0",
    "https://www.aja.com/pdf/ReleaseNotes_KiProMini_v4.0.pdf"
   ]
  ]
 },
 {
  "id": "loop",
  "n": "No sound in looped playback at 1080i 25",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 4.0",
  "what": "The sound could stop while a clip played in a loop.",
  "fix": "Update to version 4.0 or later.",
  "src": [
   [
    "AJA, Ki Pro Mini release notes 4.0",
    "https://www.aja.com/pdf/ReleaseNotes_KiProMini_v4.0.pdf"
   ]
  ]
 },
 {
  "id": "fcp",
  "n": "Final Cut Pro says \"not optimized\"",
  "who": "maker",
  "now": "design",
  "ver": "Up to version 4.1",
  "what": "Some clips give this message on import. AJA says the clips are valid and can be used.",
  "src": [
   [
    "AJA, Ki Pro Mini release notes 4.1",
    "https://www.aja.com/pdf/support/AJA_Ki_Pro_Mini_ReleaseNotes_v4.1.pdf"
   ]
  ]
 }
]});

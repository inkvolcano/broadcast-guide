/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "scale",
  "n": "Encoding size resets after a restart",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 2.00.0258 (28 Aug 2023)",
  "what": "It went back to the size of the input.",
  "fix": "Update to 2.00.0258 (28 Aug 2023) or later.",
  "src": [
   [
    "Kiloview, S2 firmware page",
    "https://kiloview.com/en/support/download/s2-firmware-download"
   ]
  ]
 },
 {
  "id": "rate",
  "n": "Frame rate changes to 29",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 2.00.0258 (28 Aug 2023)",
  "what": "This was with a 4Kp29.97 input, after a power cut.",
  "fix": "Update to 2.00.0258 (28 Aug 2023) or later.",
  "src": [
   [
    "Kiloview, S2 firmware page",
    "https://kiloview.com/en/support/download/s2-firmware-download"
   ]
  ]
 },
 {
  "id": "srt",
  "n": "Encoder hangs with SRT",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 2.00.0240 (13 Jun 2022)",
  "what": "This was when empty packets were put into the stream.",
  "fix": "Update to 2.00.0240 (13 Jun 2022) or later.",
  "src": [
   [
    "Kiloview, S2 firmware page",
    "https://kiloview.com/en/support/download/s2-firmware-download"
   ]
  ]
 },
 {
  "id": "jump",
  "n": "Crash from the KiloLink Server",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 2.00.0246 (1 Jul 2022)",
  "what": "This happened when you clicked the link to the device there.",
  "fix": "Update to 2.00.0246 (1 Jul 2022) or later.",
  "src": [
   [
    "Kiloview, S2 firmware page",
    "https://kiloview.com/en/support/download/s2-firmware-download"
   ]
  ]
 }
]});

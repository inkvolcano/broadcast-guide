/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'24 Dec 2026',items:[
 {
  "id": "last",
  "n": "Last ProRes clip damaged when the card is full",
  "who": "maker",
  "now": "fixed",
  "ver": "C700 and PL: 1.0.1.1.00 to 1.0.2.1.00. GS PL: 1.0.0.1.00",
  "what": "It happens with output recording on, when recording stops because the media is full. The clip cannot be recovered.",
  "fix": "Update the C700 and PL to 1.0.3.1.00, the GS PL to 1.0.1.1.00. Until then, never fill the media.",
  "src": [
   [
    "Canon, notice on ProRes recording",
    "https://www.usa.canon.com/support/canon-product-advisories/firmware-notice-eos-c700--eos-c700-pl--eos-c700-gs-pl-notice-regarding-a-phenomenon-that-occurs-during-prores-recording-in-which-the-final-clip-cannot-be-played-back"
   ]
  ]
 },
 {
  "id": "shut",
  "n": "Browser Remote shows wrong shutter speeds",
  "who": "maker",
  "now": "fixed",
  "ver": "C700 and PL before 1.0.3.1.00",
  "what": "The list of shutter speeds had an error.",
  "fix": "Update to firmware 1.0.3.1.00 or later.",
  "src": [
   [
    "Canon, firmware 1.0.3.1.00",
    "https://www.usa.canon.com/support/canon-product-advisories/firmware-notice-eos-c700---eos-c700-pl-firmware-version-1-0-3-1-00"
   ]
  ]
 }
]});

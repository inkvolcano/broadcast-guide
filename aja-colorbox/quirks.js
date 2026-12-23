/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "sdi-anc",
  "n": "Problem with embedded audio and other SDI extra data",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 2.1.1",
  "what": "AJA fixed a fault in how the unit handles the extra data in the SDI signal, including embedded audio.",
  "fix": "Update to 2.1.1 or later.",
  "c": "sdiout",
  "src": [
   [
    "AJA, ColorBox release notes v2.1.1",
    "https://www.aja.com/pdf/2024/AJA_Colorbox_Release-Notes_v2.1.1.pdf"
   ]
  ]
 },
 {
  "id": "hdmi-audio",
  "n": "HDMI audio channels were mapped wrongly",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 3.0",
  "what": "AJA corrected the mapping of the audio channels on the HDMI output.",
  "fix": "Update to 3.0 or later.",
  "c": "hdmi",
  "src": [
   [
    "AJA, ColorBox release notes v3.0",
    "https://www.aja.com/pdf/2024/AJA_Colorbox_and_OG-ColorBox_Release-Notes_v3.0.pdf"
   ]
  ]
 },
 {
  "id": "slow-boot",
  "n": "Slow to start",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 3.0",
  "what": "Starting took about 60 seconds. With 3.0 it takes about 30 seconds.",
  "fix": "Update to 3.0 or later.",
  "src": [
   [
    "AJA, ColorBox release notes v3.0",
    "https://www.aja.com/pdf/2024/AJA_Colorbox_and_OG-ColorBox_Release-Notes_v3.0.pdf"
   ]
  ]
 },
 {
  "id": "update-bar",
  "n": "Progress bar jumps back and forth during the update",
  "who": "maker",
  "now": "design",
  "ver": "Update to 3.0 from an older version",
  "what": "AJA says this is normal and happens only this once. The update takes 2.5 minutes.",
  "fix": "Wait until it finishes.",
  "src": [
   [
    "AJA, ColorBox release notes v3.0",
    "https://www.aja.com/pdf/2024/AJA_Colorbox_and_OG-ColorBox_Release-Notes_v3.0.pdf"
   ]
  ]
 },
 {
  "id": "arri-meta",
  "n": "ARRI Alexa camera data did not pass correctly",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 2.1",
  "what": "There was a problem with passing on the metadata of ARRI Alexa cameras.",
  "fix": "Update to 2.1 or later.",
  "src": [
   [
    "AJA, ColorBox release notes v2.1",
    "https://www.aja.com/pdf/2024/AJA_ColorBox_Release-Notes_v2.1.pdf"
   ]
  ]
 },
 {
  "id": "overlay-range",
  "n": "Overlay showed the wrong range and gamut",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 2.1, Colorfront pipeline",
  "what": "The Colorfront pipeline and the overlay did not show the correct range and gamut.",
  "fix": "Update to 2.1 or later.",
  "src": [
   [
    "AJA, ColorBox release notes v2.1",
    "https://www.aja.com/pdf/2024/AJA_ColorBox_Release-Notes_v2.1.pdf"
   ]
  ]
 },
 {
  "id": "tiff",
  "n": "Some TIFF files did not work in the frame store",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 3.0",
  "what": "AJA fixed the frame store so that it accepts more kinds of TIFF files.",
  "fix": "Update to 3.0 or later.",
  "src": [
   [
    "AJA, ColorBox release notes v3.0",
    "https://www.aja.com/pdf/2024/AJA_Colorbox_and_OG-ColorBox_Release-Notes_v3.0.pdf"
   ]
  ]
 },
 {
  "id": "unity",
  "n": "Unity Bypass upload from ColourSpace stopped working",
  "who": "single",
  "now": "fixed",
  "ver": "ColorBox 3.0, December 2025",
  "what": "The upload stopped at about 10 percent. The user says that AJA confirmed a change between firmware 2 and 3 as the cause.",
  "fix": "Update ColourSpace. Its maker wrote in May 2026 that a later release fixed this.",
  "src": [
   [
    "Light Illusion forum, December 2025 to May 2026",
    "https://lightillusion.com/forums/display-calibration-8/aja-colorbox-unity-bypass-issue-1450.html"
   ]
  ]
 }
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "snap",
  "n": "Analog inputs mute on snapshot recall",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V2.0.1",
  "what": "They were silent for about 6 seconds.",
  "fix": "Update to V2.0.1 or later.",
  "src": [
   [
    "TASCAM, Sonicview firmware notes",
    "https://tascam.jp/downloads/products/tascam/sonicview/sonicview_24/e_sonicview16_24_mainfirmware_rn_vo.txt"
   ]
  ]
 },
 {
  "id": "fr",
  "n": "Factory Reset leaves the Dante settings",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V2.0.0",
  "what": "The settings of the built-in Dante were kept.",
  "fix": "Update to V2.0.0 or later.",
  "src": [
   [
    "TASCAM, Sonicview firmware notes",
    "https://tascam.jp/downloads/products/tascam/sonicview/sonicview_24/e_sonicview16_24_mainfirmware_rn_vo.txt"
   ]
  ]
 },
 {
  "id": "load",
  "n": "Error when loading older data",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V2.0.0",
  "what": "A Control Software Error could appear.",
  "fix": "Update to V2.0.0 or later.",
  "src": [
   [
    "TASCAM, Sonicview firmware notes",
    "https://tascam.jp/downloads/products/tascam/sonicview/sonicview_24/e_sonicview16_24_mainfirmware_rn_vo.txt"
   ]
  ]
 },
 {
  "id": "ctl",
  "n": "Controls stop responding",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.7.0",
  "what": "Communication timeouts were the cause.",
  "fix": "Update to V1.7.0 or later.",
  "src": [
   [
    "TASCAM, Sonicview firmware notes",
    "https://tascam.jp/downloads/products/tascam/sonicview/sonicview_24/e_sonicview16_24_mainfirmware_rn_vo.txt"
   ]
  ]
 },
 {
  "id": "mem",
  "n": "Errors from memory leaks",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.6.1",
  "what": "The Control Software could stop with an error.",
  "fix": "Update to V1.6.1 or later.",
  "src": [
   [
    "TASCAM, Sonicview firmware notes",
    "https://tascam.jp/downloads/products/tascam/sonicview/sonicview_24/e_sonicview16_24_mainfirmware_rn_vo.txt"
   ]
  ]
 },
 {
  "id": "usb",
  "n": "Noise in USB audio at 48 kHz",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.5.3",
  "what": "Noise at 96 kHz playback was fixed in V1.6.0.",
  "fix": "Update to V1.5.3 or later.",
  "src": [
   [
    "TASCAM, Sonicview firmware notes",
    "https://tascam.jp/downloads/products/tascam/sonicview/sonicview_24/e_sonicview16_24_mainfirmware_rn_vo.txt"
   ]
  ]
 },
 {
  "id": "dante",
  "n": "Dante dropouts at 48 kHz",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.5.2",
  "what": "Noise could be heard as well.",
  "fix": "Update to V1.5.2 or later.",
  "src": [
   [
    "TASCAM, Sonicview firmware notes",
    "https://tascam.jp/downloads/products/tascam/sonicview/sonicview_24/e_sonicview16_24_mainfirmware_rn_vo.txt"
   ]
  ]
 },
 {
  "id": "clk",
  "n": "Noise when the master clock changes",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V1.4.0",
  "what": "",
  "fix": "Update to V1.4.0 or later.",
  "src": [
   [
    "TASCAM, Sonicview firmware notes",
    "https://tascam.jp/downloads/products/tascam/sonicview/sonicview_24/e_sonicview16_24_mainfirmware_rn_vo.txt"
   ]
  ]
 }
]});

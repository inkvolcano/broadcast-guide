/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "ext",
  "n": "External control does not work",
  "who": "maker",
  "now": "fixed",
  "ver": "Before CAM MAIN 4.33",
  "what": "Control from an outside device over EXT I/O may have failed.",
  "fix": "Update to CAM MAIN 4.33 or later.",
  "src": [
   [
    "Panasonic, AK-HC5000 firmware notes",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/hc5000/0433hc5000.htm"
   ]
  ]
 },
 {
  "id": "menu",
  "n": "Menu does not appear",
  "who": "maker",
  "now": "fixed",
  "ver": "Before CAM MAIN 4.27",
  "what": "This could happen when you pressed the menu button again and again right after the start.",
  "fix": "Update to CAM MAIN 4.27 or later.",
  "src": [
   [
    "Panasonic, AK-HC5000 firmware notes",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/hc5000/0427hc5000.htm"
   ]
  ]
 },
 {
  "id": "shut",
  "n": "Wrong shutter value after Auto Set Up",
  "who": "maker",
  "now": "fixed",
  "ver": "Before CAM MAIN 4.27",
  "what": "The value could be wrong, and it did not follow a change between 60 and 50 Hz.",
  "fix": "Update to CAM MAIN 4.27 or later.",
  "src": [
   [
    "Panasonic, AK-HC5000 firmware notes",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/hc5000/0427hc5000.htm"
   ]
  ]
 },
 {
  "id": "ip",
  "n": "IP stream picture shifted upward",
  "who": "maker",
  "now": "fixed",
  "ver": "Before CAM MAIN 4.27",
  "what": "The streamed picture sat too high.",
  "fix": "Update to CAM MAIN 4.27 or later.",
  "src": [
   [
    "Panasonic, AK-HC5000 firmware notes",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/hc5000/0427hc5000.htm"
   ]
  ]
 },
 {
  "id": "grip",
  "n": "Grip settings swapped on screen",
  "who": "maker",
  "now": "fixed",
  "ver": "Before CAM MAIN 4.27",
  "what": "The MODE CHECK screen showed the values of GRIP RET and GRIP PTT the wrong way round.",
  "fix": "Update to CAM MAIN 4.27 or later.",
  "src": [
   [
    "Panasonic, AK-HC5000 firmware notes",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/hc5000/0427hc5000.htm"
   ]
  ]
 },
 {
  "id": "hdr",
  "n": "Blown-out highlights in SDR",
  "who": "maker",
  "now": "fixed",
  "ver": "Before CAM MAIN 4.23",
  "what": "This happened with the format set to HDR.",
  "fix": "Update to CAM MAIN 4.23 or later.",
  "src": [
   [
    "Panasonic, AK-HC5000 firmware notes",
    "https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/hc5000/0423hc5000.htm"
   ]
  ]
 }
]});

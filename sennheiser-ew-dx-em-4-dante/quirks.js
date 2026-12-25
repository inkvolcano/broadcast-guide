/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "cc",
  "n": "Control Cockpit shows a wrong status",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in firmware 4.1.0",
  "what": "After the update, Control Cockpit may time out or show a wrong status.",
  "src": [
   [
    "Sennheiser, EW-DX firmware notes 4.1.1",
    "https://www.sennheiser.com.cn/globalassets/digizuite/49204-en-ew-dx_firmware_release_notes_v4.0.0_en.pdf"
   ]
  ]
 },
 {
  "id": "gone",
  "n": "Device missing after the change from 3.x",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in firmware 4.1.0",
  "what": "The receiver may not appear in the device list after the update from a 3.x version.",
  "fix": "Refresh the device list.",
  "src": [
   [
    "Sennheiser, EW-DX firmware notes 4.1.1",
    "https://www.sennheiser.com.cn/globalassets/digizuite/49204-en-ew-dx_firmware_release_notes_v4.0.0_en.pdf"
   ]
  ]
 },
 {
  "id": "edge",
  "n": "Receiver stops at the edge of the range",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 3.0.2",
  "what": "It could stop without warning when the transmitter was at the edge of its range.",
  "fix": "Update to firmware 3.0.2 or later.",
  "src": [
   [
    "Sennheiser, EW-DX firmware notes 4.1.1",
    "https://www.sennheiser.com.cn/globalassets/digizuite/49204-en-ew-dx_firmware_release_notes_v4.0.0_en.pdf"
   ]
  ]
 },
 {
  "id": "scan",
  "n": "Frequency scan stops responding in WSM",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 3.0.2",
  "what": "This happened when several WSM programs used the receiver.",
  "fix": "Update to firmware 3.0.2 or later.",
  "src": [
   [
    "Sennheiser, EW-DX firmware notes 4.1.1",
    "https://www.sennheiser.com.cn/globalassets/digizuite/49204-en-ew-dx_firmware_release_notes_v4.0.0_en.pdf"
   ]
  ]
 },
 {
  "id": "walk",
  "n": "Walktest blocks the apps",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 3.0.3",
  "what": "The apps could not reach the receiver during a walktest.",
  "fix": "Update to firmware 3.0.3 or later.",
  "src": [
   [
    "Sennheiser, EW-DX firmware notes 4.1.1",
    "https://www.sennheiser.com.cn/globalassets/digizuite/49204-en-ew-dx_firmware_release_notes_v4.0.0_en.pdf"
   ]
  ]
 },
 {
  "id": "scm",
  "n": "Pulling the network cable stops Dante",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 4.1.0",
  "what": "In Single Cable Mode, unplugging the network cable interrupted the Dante audio and its clock.",
  "fix": "Update to firmware 4.1.0 or later.",
  "src": [
   [
    "Sennheiser, EW-DX firmware notes 4.1.1",
    "https://www.sennheiser.com.cn/globalassets/digizuite/49204-en-ew-dx_firmware_release_notes_v4.0.0_en.pdf"
   ]
  ]
 },
 {
  "id": "oldip",
  "n": "Old Dante address stays in the network",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in firmware 3.0.3",
  "what": "A manual Dante address that you have replaced can still show up.",
  "fix": "Restart the receiver.",
  "src": [
   [
    "Sennheiser, EW-DX firmware notes 4.1.1",
    "https://www.sennheiser.com.cn/globalassets/digizuite/49204-en-ew-dx_firmware_release_notes_v4.0.0_en.pdf"
   ]
  ]
 },
 {
  "id": "mute",
  "n": "Transmitter mutes by itself",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 4.0",
  "what": "After a restart of an EM 4 Dante with a CHG 70N charger, a transmitter on channel 3 or 4 could be muted.",
  "fix": "Update to firmware 4.0 or later.",
  "src": [
   [
    "Sennheiser, EW-DX firmware notes 4.1.1",
    "https://www.sennheiser.com.cn/globalassets/digizuite/49204-en-ew-dx_firmware_release_notes_v4.0.0_en.pdf"
   ]
  ]
 }
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "sysdwn",
  "n": "\"kernel sysdwn\" message and no control",
  "who": "maker",
  "now": "part",
  "ver": "Known issue in V5.91",
  "what": "After an unexpected error the console can show this message and stop working. After the restart all settings are back to default, and the Dante port is on DAISY CHAIN. Yamaha made it less likely in V5.50 and V5.70.",
  "fix": "Back up your data regularly. With a redundant network, unplug the Dante cable before you set Dante again.",
  "src": [
   [
    "Yamaha, CL5 firmware V5.91 notes",
    "https://usa.yamaha.com/support/updates/cl5-firm.html"
   ],
   [
    "Yamaha, CL5 firmware V5.70 notes",
    "https://usa.yamaha.com/support/updates/cl5_firm_v570.html"
   ]
  ]
 },
 {
  "id": "usb",
  "n": "Faulty USB stick can stop the console",
  "who": "maker",
  "now": "part",
  "ver": "Version 5.10 or earlier, less often later",
  "what": "A USB stick with corrupt data or poor contact can cause the \"kernel sysdwn\" error. V5.50 made it rarer but did not remove it.",
  "fix": "Test the stick beforehand, and do not plug it in or out during a show.",
  "src": [
   [
    "Yamaha, CL5 firmware V5.51 notes",
    "https://usa.yamaha.com/support/updates/cl5_firm_v551.html"
   ]
  ]
 },
 {
  "id": "link",
  "n": "Dante port does not link at start",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in V5.91",
  "what": "In rare cases this happens on consoles with Brooklyn3 hardware.",
  "fix": "Turn the console off and on again.",
  "src": [
   [
    "Yamaha, CL5 firmware V5.91 notes",
    "https://usa.yamaha.com/support/updates/cl5-firm.html"
   ]
  ]
 },
 {
  "id": "dvs",
  "n": "Dante Virtual Soundcard patch is lost",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in V5.91",
  "what": "A patch made with Dante Controller may not come back correctly after the console restarts.",
  "fix": "Patch Dante Virtual Soundcard again. On Windows use version 3.2.0 or later: with older versions the console cannot patch above channel 41.",
  "src": [
   [
    "Yamaha, CL5 firmware V5.91 notes",
    "https://usa.yamaha.com/support/updates/cl5-firm.html"
   ]
  ]
 },
 {
  "id": "latency",
  "n": "Dante settings wrong after an update",
  "who": "maker",
  "now": "open",
  "ver": "When Dante latency was 0.25 or 0.5 ms",
  "what": "The settings of the console and the R series stage boxes may not match after a firmware update.",
  "fix": "Set the latency to 1.0 ms on the console with ID #1, then set it back. Stage boxes that are not mounted there need Dante Controller.",
  "src": [
   [
    "Yamaha, CL5 firmware V5.91 notes",
    "https://usa.yamaha.com/support/updates/cl5-firm.html"
   ]
  ]
 },
 {
  "id": "virtual",
  "n": "Device shows as VIRTUAL",
  "who": "maker",
  "now": "open",
  "ver": "With Dante Domain Manager, V5.91",
  "what": "A device that is enrolled in Dante Domain Manager rarely shows VIRTUAL on the DEVICE MOUNT page.",
  "fix": "Press REFRESH.",
  "src": [
   [
    "Yamaha, CL5 firmware V5.91 notes",
    "https://usa.yamaha.com/support/updates/cl5-firm.html"
   ]
  ]
 },
 {
  "id": "down",
  "n": "Going back to V5.70 can block the Dante module",
  "who": "maker",
  "now": "open",
  "ver": "From V5.80 or later, with Dante Domain Manager",
  "what": "The Dante module may stop working and can then not be controlled.",
  "fix": "Enroll the device again and restart it. Yamaha also describes a full reset; back up your data first.",
  "src": [
   [
    "Yamaha, CL5 firmware V5.91 notes",
    "https://usa.yamaha.com/support/updates/cl5-firm.html"
   ]
  ]
 },
 {
  "id": "eq1a",
  "n": "EQ-1A in the Premium Rack can make noise",
  "who": "maker",
  "now": "fixed",
  "ver": "V4.02 and older",
  "what": "Moving LO BOOST could rarely cause noise, and the sound could mute.",
  "fix": "Update to V4.04 or later.",
  "src": [
   [
    "Yamaha, CL5 firmware V4.04 notes",
    "https://usa.yamaha.com/support/updates/cl5-firm404.html"
   ]
  ]
 },
 {
  "id": "fader",
  "n": "Moving a fader does not change the level",
  "who": "maker",
  "now": "fixed",
  "ver": "V4.00",
  "what": "This happened under certain conditions.",
  "fix": "Update to V4.01 or later.",
  "src": [
   [
    "Yamaha, CL5 firmware V4.04 notes",
    "https://usa.yamaha.com/support/updates/cl5-firm404.html"
   ]
  ]
 },
 {
  "id": "shure",
  "n": "Shure ULXD receiver loses its wireless link",
  "who": "maker",
  "now": "fixed",
  "ver": "V4.00 and V4.01, P51 band",
  "what": "The console could change the receiver to another frequency. Yamaha says that this band is used in Germany and China only.",
  "fix": "Update to V4.02 or later.",
  "src": [
   [
    "Yamaha, CL5 firmware V4.04 notes",
    "https://usa.yamaha.com/support/updates/cl5-firm404.html"
   ]
  ]
 },
 {
  "id": "mtx78",
  "n": "Short burst of sound on MATRIX 7/8",
  "who": "maker",
  "now": "open",
  "ver": "Reported with V4.10",
  "what": "With a DCA mute, MATRIX 7/8 can briefly output at unity gain when you press ON or CUE. I found no note that says it is fixed.",
  "fix": "Yamaha's steps: turn on USE MATRIX 7/8 AS CUE B, set both CUE B listening positions to AFL, then turn it off again.",
  "src": [
   [
    "Yamaha, CL5 firmware V4.10 notes",
    "https://usa.yamaha.com/support/updates/cl5-firm410.html"
   ]
  ]
 },
 {
  "id": "mixlink",
  "n": "Wrong MIX bus changes",
  "who": "maker",
  "now": "fixed",
  "ver": "Before V5.51",
  "what": "With a stereo MIX bus, ON and send level on the FROM MIX tab of a MATRIX changed another MIX bus.",
  "fix": "Update to V5.51 or later.",
  "src": [
   [
    "Yamaha, CL5 firmware V5.51 notes",
    "https://usa.yamaha.com/support/updates/cl5_firm_v551.html"
   ]
  ]
 }
]});

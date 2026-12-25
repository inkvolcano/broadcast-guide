/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "sched",
  "n": "Scheduled recording ends too early",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 4.24.7",
  "what": "This was when a schedule update left out the running event.",
  "fix": "Update to 4.24.7 or later.",
  "src": [
   [
    "Epiphan, Pearl-2 release notes",
    "https://www.epiphan.com/userguides/pearl-2/Content/startHere/releaseNotes/whatsNew-details.htm"
   ]
  ]
 },
 {
  "id": "prog",
  "n": "Recording stuck \"In progress\"",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 4.24.7",
  "what": "This was with special characters such as & in the title or description of the event.",
  "fix": "Update to 4.24.7 or later.",
  "src": [
   [
    "Epiphan, Pearl-2 release notes",
    "https://www.epiphan.com/userguides/pearl-2/Content/startHere/releaseNotes/whatsNew-details.htm"
   ]
  ]
 },
 {
  "id": "crc",
  "n": "Dropped network frames",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 4.24.3",
  "what": "Ethernet CRC errors were the cause.",
  "fix": "Update to 4.24.3 or later.",
  "src": [
   [
    "Epiphan, Pearl-2 release notes",
    "https://www.epiphan.com/userguides/pearl-2/Content/startHere/releaseNotes/whatsNew-details.htm"
   ]
  ]
 },
 {
  "id": "head",
  "n": "No sound in the headphones after sleep",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in the current guide",
  "what": "It can happen when you tap the dark touch screen.",
  "fix": "Go to another screen and back to the channel.",
  "src": [
   [
    "Epiphan, Pearl-2 known issues",
    "https://epiphan.com/userguides/pearl-2/Content/startHere/releaseNotes/knownIssues.htm"
   ]
  ]
 },
 {
  "id": "pow",
  "n": "Damaged file after a power cut",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in the current guide",
  "what": "This is when the power fails after a recording, before the automatic upload is done. The file on the unit and the uploaded file are both damaged.",
  "src": [
   [
    "Epiphan, Pearl-2 known issues",
    "https://epiphan.com/userguides/pearl-2/Content/startHere/releaseNotes/knownIssues.htm"
   ]
  ]
 },
 {
  "id": "down",
  "n": "Newer units cannot go back to old firmware",
  "who": "maker",
  "now": "design",
  "ver": "Units made after Nov 2022",
  "what": "Their new screen and fan need firmware 4.17.3 or later.",
  "src": [
   [
    "Epiphan, Pearl-2 known issues",
    "https://epiphan.com/userguides/pearl-2/Content/startHere/releaseNotes/knownIssues.htm"
   ]
  ]
 },
 {
  "id": "gopro",
  "n": "GoPro HERO7 can stop working with it",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in the current guide",
  "what": "Some Evertz video distribution systems do this too.",
  "fix": "Reset the EDID of the input, or put an HDMI splitter in between.",
  "src": [
   [
    "Epiphan, Pearl-2 known issues",
    "https://epiphan.com/userguides/pearl-2/Content/startHere/releaseNotes/knownIssues.htm"
   ]
  ]
 },
 {
  "id": "green",
  "n": "Green line at the top of the picture",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in the current guide",
  "what": "Interlaced SDI is sometimes shifted down.",
  "fix": "Crop the line in the layout.",
  "src": [
   [
    "Epiphan, Pearl-2 known issues",
    "https://epiphan.com/userguides/pearl-2/Content/startHere/releaseNotes/knownIssues.htm"
   ]
  ]
 },
 {
  "id": "usb",
  "n": "Black picture from an AV.io HD",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in the current guide",
  "what": "This happens now and then on a USB port.",
  "fix": "Plug the capture card in again.",
  "src": [
   [
    "Epiphan, Pearl-2 known issues",
    "https://epiphan.com/userguides/pearl-2/Content/startHere/releaseNotes/knownIssues.htm"
   ]
  ]
 },
 {
  "id": "load",
  "n": "Dropped frames and cracks in the sound",
  "who": "maker",
  "now": "open",
  "ver": "Known limit in the current guide",
  "what": "This happens when the unit has too much to do.",
  "fix": "Remove unused channels and layouts, and unplug displays that you do not use.",
  "src": [
   [
    "Epiphan, Pearl-2 known issues",
    "https://epiphan.com/userguides/pearl-2/Content/startHere/releaseNotes/knownIssues.htm"
   ]
  ]
 },
 {
  "id": "s3",
  "n": "Upload to Amazon S3 does not resume",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in the current guide",
  "what": "This is sometimes so after the network was cut.",
  "fix": "Start the upload again from the beginning.",
  "src": [
   [
    "Epiphan, Pearl-2 known issues",
    "https://epiphan.com/userguides/pearl-2/Content/startHere/releaseNotes/knownIssues.htm"
   ]
  ]
 },
 {
  "id": "avi",
  "n": "Tracks do not extract from a 64 GB AVI",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in the current guide",
  "what": "This happens now and then with a multi-track recording.",
  "fix": "Do it again.",
  "src": [
   [
    "Epiphan, Pearl-2 known issues",
    "https://epiphan.com/userguides/pearl-2/Content/startHere/releaseNotes/knownIssues.htm"
   ]
  ]
 }
]});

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
    "Epiphan, Pearl Nexus release notes",
    "https://www.epiphan.com/userguides/pearl-nexus/Content/startHere/releaseNotes/whatsNew-details.htm"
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
    "Epiphan, Pearl Nexus release notes",
    "https://www.epiphan.com/userguides/pearl-nexus/Content/startHere/releaseNotes/whatsNew-details.htm"
   ]
  ]
 },
 {
  "id": "kal",
  "n": "Uploads missing in Kaltura",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 4.24.7",
  "what": "This came with firmware 4.24.6.",
  "fix": "Update to 4.24.7 or later.",
  "src": [
   [
    "Epiphan, Pearl Nexus release notes",
    "https://www.epiphan.com/userguides/pearl-nexus/Content/startHere/releaseNotes/whatsNew-details.htm"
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
    "Epiphan, Pearl Nexus release notes",
    "https://www.epiphan.com/userguides/pearl-nexus/Content/startHere/releaseNotes/whatsNew-details.htm"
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
    "Epiphan, Pearl Nexus known issues",
    "https://epiphan.com/userguides/pearl-nexus/Content/startHere/releaseNotes/knownIssues.htm"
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
    "Epiphan, Pearl Nexus known issues",
    "https://epiphan.com/userguides/pearl-nexus/Content/startHere/releaseNotes/knownIssues.htm"
   ]
  ]
 },
 {
  "id": "name",
  "n": "Automatic uploads go wrong",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in the current guide",
  "what": "This is when two channels have the same name.",
  "fix": "Give each channel its own name.",
  "src": [
   [
    "Epiphan, Pearl Nexus known issues",
    "https://epiphan.com/userguides/pearl-nexus/Content/startHere/releaseNotes/knownIssues.htm"
   ]
  ]
 },
 {
  "id": "rate",
  "n": "Frame rate of the video output does not change",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in the current guide",
  "what": "The Frame rate field of the output has no effect.",
  "fix": "Ignore that field.",
  "src": [
   [
    "Epiphan, Pearl Nexus known issues",
    "https://epiphan.com/userguides/pearl-nexus/Content/startHere/releaseNotes/knownIssues.htm"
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
    "Epiphan, Pearl Nexus known issues",
    "https://epiphan.com/userguides/pearl-nexus/Content/startHere/releaseNotes/knownIssues.htm"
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
    "Epiphan, Pearl Nexus known issues",
    "https://epiphan.com/userguides/pearl-nexus/Content/startHere/releaseNotes/knownIssues.htm"
   ]
  ]
 }
]});

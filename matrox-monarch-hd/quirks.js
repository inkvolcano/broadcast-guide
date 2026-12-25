/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "usb",
  "n": "USB stick disturbs the stream",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in version 2.2.3",
  "what": "Plugging in or unplugging USB media while streaming can give dropped or wrong frames.",
  "fix": "Leave USB media alone while you stream.",
  "src": [
   [
    "Matrox, Monarch HD release notes 2.2.3, 25 Jan 2019",
    "https://shop.ccisolutions.com/StoreFront/jsp/pdf/MAT-MONARCHHD_releaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "split",
  "n": "Sound and picture drift slightly",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in version 2.2.3",
  "what": "This can happen when files switch at a high bit rate.",
  "fix": "Use a lower bit rate.",
  "src": [
   [
    "Matrox, Monarch HD release notes 2.2.3, 25 Jan 2019",
    "https://shop.ccisolutions.com/StoreFront/jsp/pdf/MAT-MONARCHHD_releaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "ntfs",
  "n": "Damaged files on NTFS drives",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in version 2.2.3",
  "what": "Matrox names drives that were formatted in Windows 7.",
  "fix": "Format the drive again with Disk Management.",
  "src": [
   [
    "Matrox, Monarch HD release notes 2.2.3, 25 Jan 2019",
    "https://shop.ccisolutions.com/StoreFront/jsp/pdf/MAT-MONARCHHD_releaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "vlc",
  "n": "No picture in VLC",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in version 2.2.3",
  "what": "Streams at a quarter of the frame rate may show no picture.",
  "fix": "Turn on GPU decoding in VLC.",
  "src": [
   [
    "Matrox, Monarch HD release notes 2.2.3, 25 Jan 2019",
    "https://shop.ccisolutions.com/StoreFront/jsp/pdf/MAT-MONARCHHD_releaseNotes.pdf"
   ]
  ]
 },
 {
  "id": "qt",
  "n": "QuickTime problems",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in version 2.2.3",
  "what": "Playback in QuickTime 7 on Windows can be out of sync, and QuickTime's HTTP transport is not supported.",
  "fix": "Play the file in VLC, and use UDP transport.",
  "src": [
   [
    "Matrox, Monarch HD release notes 2.2.3, 25 Jan 2019",
    "https://shop.ccisolutions.com/StoreFront/jsp/pdf/MAT-MONARCHHD_releaseNotes.pdf"
   ]
  ]
 }
]});

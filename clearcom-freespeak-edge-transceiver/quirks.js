/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "purple",
  "n": "Light keeps blinking purple",
  "who": "maker",
  "now": "fixed",
  "ver": "Fixed in the notes of Eclipse HX 13.1.0",
  "what": "Sometimes the transceiver never became ready after power-on. A channel scan could also take up to 10 minutes.",
  "fix": "Update the transceiver.",
  "src": [
   [
    "Clear-Com, Eclipse HX 13.1.0 release notes",
    "https://www.clearcom.com/DownloadCenter/manuals/EclipseHX_v13.1/EclipseHX_v13.1.0A_ReleaseNote-PUB-00241A.pdf"
   ]
  ]
 },
 {
  "id": "distort",
  "n": "Distorted sound",
  "who": "maker",
  "now": "fixed",
  "ver": "Fixed in the notes of Eclipse HX 13.1.0",
  "what": "Audio buffers in the transceiver ran over.",
  "fix": "Update the transceiver.",
  "src": [
   [
    "Clear-Com, Eclipse HX 13.1.0 release notes",
    "https://www.clearcom.com/DownloadCenter/manuals/EclipseHX_v13.1/EclipseHX_v13.1.0A_ReleaseNote-PUB-00241A.pdf"
   ]
  ]
 },
 {
  "id": "ip2",
  "n": "Two IP addresses at once",
  "who": "maker",
  "now": "fixed",
  "ver": "Fixed in the notes of Eclipse HX 13.1.0",
  "what": "In DHCP mode the transceiver sometimes took a link-local address as well.",
  "fix": "Update the transceiver.",
  "src": [
   [
    "Clear-Com, Eclipse HX 13.1.0 release notes",
    "https://www.clearcom.com/DownloadCenter/manuals/EclipseHX_v13.1/EclipseHX_v13.1.0A_ReleaseNote-PUB-00241A.pdf"
   ]
  ]
 },
 {
  "id": "upgrade",
  "n": "Could fail for good during an update",
  "who": "maker",
  "now": "fixed",
  "ver": "Fixed in the notes of Eclipse HX 13.1.0",
  "what": "Now and then an update left the transceiver in a state it could not recover from.",
  "fix": "Update the transceiver.",
  "src": [
   [
    "Clear-Com, Eclipse HX 13.1.0 release notes",
    "https://www.clearcom.com/DownloadCenter/manuals/EclipseHX_v13.1/EclipseHX_v13.1.0A_ReleaseNote-PUB-00241A.pdf"
   ]
  ]
 },
 {
  "id": "test",
  "n": "No sound after a test mode",
  "who": "maker",
  "now": "fixed",
  "ver": "Fixed in the notes of Eclipse HX 13.1.0",
  "what": "The transceiver did not work after it had been in a test mode.",
  "fix": "Update it. A reset to default also clears the fault.",
  "src": [
   [
    "Clear-Com, Eclipse HX 13.1.0 release notes",
    "https://www.clearcom.com/DownloadCenter/manuals/EclipseHX_v13.1/EclipseHX_v13.1.0A_ReleaseNote-PUB-00241A.pdf"
   ]
  ]
 },
 {
  "id": "chain",
  "n": "Restart in a daisy chain drops beltpacks",
  "who": "maker",
  "now": "open",
  "ver": "Limitation in Eclipse HX 13.1.0",
  "what": "Restarting a transceiver further down the chain can disconnect beltpacks and restart the audio.",
  "src": [
   [
    "Clear-Com, Eclipse HX 13.1.0 release notes",
    "https://www.clearcom.com/DownloadCenter/manuals/EclipseHX_v13.1/EclipseHX_v13.1.0A_ReleaseNote-PUB-00241A.pdf"
   ]
  ]
 },
 {
  "id": "heat",
  "n": "Do not cover it with a plastic bag",
  "who": "maker",
  "now": "design",
  "ver": "Page updated May 2023",
  "what": "Clear-Com warns that it can overheat. It has no fans and must be mounted upright. The light flashes red fast when it is too hot.",
  "src": [
   [
    "Clear-Com support, Edge transceiver guide for EHX",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/339673109/FS+Edge+Transceiver+-+Supplemental+Guide+for+EHX"
   ]
  ]
 },
 {
  "id": "network",
  "n": "Needs a network that is set up for it",
  "who": "maker",
  "now": "design",
  "what": "Clear-Com says that cheap switches do not perform well enough for its IP transceivers.",
  "fix": "Use AES67-capable switches with QoS, a stable PTP clock, IGMP snooping and separate VLANs.",
  "src": [
   [
    "Clear-Com support, network for IP transceivers",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/2572484609/Important+Arcadia+FSE-BASE+with+FreeSpeak+IP+Tranceivers"
   ]
  ]
 }
]});

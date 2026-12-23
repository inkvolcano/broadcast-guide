/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({
 "checked": "23 Dec 2026",
 "items": [
  {
   "id": "mac",
   "n": "OG-ROI-HDMI: wrong color with Mac Mini",
   "m": [
    "hdmi"
   ],
   "who": "maker",
   "now": "fixed",
   "ver": "Before v1.7",
   "what": "The card had a color problem (xvYCC) with Mac Mini computers of 2018 or newer.",
   "fix": "Update to v1.7 or later.",
   "src": [
    [
     "AJA, OG-ROI-HDMI v1.7 release notes",
     "https://www.aja.com/pdf/2024/AJA_OG-ROI-HDMI_ReleaseNotes_v1.7.pdf"
    ]
   ]
  },
  {
   "id": "edid",
   "n": "OG-ROI-HDMI: no picture after an update",
   "m": [
    "hdmi"
   ],
   "who": "maker",
   "now": "fixed",
   "ver": "Before v1.4.1",
   "what": "After the update to v1.3.2 the card only worked once the EDID setting had been changed in DashBoard.",
   "fix": "Update to v1.4.1 or later.",
   "src": [
    [
     "AJA, OG-ROI-HDMI v1.4.1 release notes",
     "https://www.aja.com/pdf/2021/AJA_OG-ROI-HDMI_ReleaseNotes_v1.4.1.pdf"
    ]
   ]
  },
  {
   "id": "edge",
   "n": "OG-ROI-SDI: black edge on HDMI",
   "m": [
    "sdi"
   ],
   "who": "maker",
   "now": "fixed",
   "ver": "Before v1.2.1",
   "what": "The last two columns of pixels were black when an interlaced source was made progressive.",
   "fix": "Update to v1.2.1 or later.",
   "src": [
    [
     "AJA, OG-ROI-SDI v1.3 release notes",
     "https://www.aja.com/pdf/2024/AJA_OG-ROI-SDI_ReleaseNotes_v1.3.pdf"
    ]
   ]
  }
 ]
});

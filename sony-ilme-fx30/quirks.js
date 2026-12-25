/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "loop",
  "n": "Camera restarts again and again",
  "who": "maker",
  "now": "fixed",
  "ver": "After the update of November 2022, version 1.01",
  "what": "Sony stopped the download because some updated cameras did not work properly.",
  "fix": "Do not install 1.01. Sony told owners of affected cameras to ask for a repair, and later versions correct it.",
  "src": [
   [
    "PetaPixel, 18 November 2022",
    "https://petapixel.com/2022/11/18/sony-pulls-fx30-fx3-firmware-amid-reports-it-traps-them-in-a-boot-loop/"
   ],
   [
    "Sony, ILME-FX30 software 6.01 notes",
    "https://www.sony.ca/en/electronics/support/camcorders-and-video-cameras-interchangeable-lens-camcorders/ilme-fx30/software/00292568"
   ]
  ]
 },
 {
  "id": "lut",
  "n": "Camera blocked by a user LUT",
  "who": "maker",
  "now": "fixed",
  "ver": "Versions 5.00 and 5.01",
  "what": "With a stored user LUT, the LUT did not apply or the camera could not be operated.",
  "fix": "Update to 6.01 or later. Sony advises storing the LUT again before the update.",
  "src": [
   [
    "Sony, ILME-FX30 software 6.01 notes",
    "https://www.sony.ca/en/electronics/support/camcorders-and-video-cameras-interchangeable-lens-camcorders/ilme-fx30/software/00292568"
   ]
  ]
 },
 {
  "id": "step",
  "n": "Version 6.01 gives an error on an old camera",
  "who": "maker",
  "now": "design",
  "ver": "Cameras on version 1.02 or earlier",
  "what": "The update fails if you go to 6.01 directly.",
  "fix": "Install version 1.05 first.",
  "src": [
   [
    "Sony, ILME-FX30 software 6.01 notes",
    "https://www.sony.ca/en/electronics/support/camcorders-and-video-cameras-interchangeable-lens-camcorders/ilme-fx30/software/00292568"
   ]
  ]
 }
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'24 Dec 2026',items:[
 {
  "id": "ei",
  "n": "Sensitivity jumps back when you record",
  "who": "maker",
  "now": "fixed",
  "ver": "SUP 6.0.0",
  "what": "A value set on the side display went back to the earlier one at the start of recording. ProRes clips keep the wrong value.",
  "fix": "ARRI calls SUP 6.0.2 a mandatory update.",
  "src": [
   [
    "ARRI, release notes SUP 6.0.2",
    "https://www.arri.com/resource/blob/404946/137fd18bf80732487c650ddc78b40a69/alexa-35-sup-6-0-2-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "shut",
  "n": "Artifacts when you change the shutter while recording",
  "who": "maker",
  "now": "open",
  "ver": "SUP 6.0.0",
  "what": "The chance grows with higher frame rates and larger steps.",
  "src": [
   [
    "ARRI, release notes SUP 6.0.0",
    "https://www.arri.com/resource/blob/403604/bfae6c483051f6e8320e4ce875b95b3c/alexa-35-sup-6-0-0-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "lens",
  "n": "Lens scales missing with some /i lenses",
  "who": "maker",
  "now": "open",
  "ver": "SUP 4.0.0 and 6.0.0",
  "what": "Some Cooke /i lenses send no data or wrong data.",
  "fix": "Turn the lens mount off and use lens tables.",
  "src": [
   [
    "ARRI, release notes SUP 6.0.0",
    "https://www.arri.com/resource/blob/403604/bfae6c483051f6e8320e4ce875b95b3c/alexa-35-sup-6-0-0-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "tint",
  "n": "Magenta tint in the viewfinder",
  "who": "maker",
  "now": "open",
  "ver": "SUP 4.0.0 and 6.0.0",
  "what": "In rare cases the MVF-2 shows it. SDI and the recording are not affected.",
  "src": [
   [
    "ARRI, release notes SUP 6.0.0",
    "https://www.arri.com/resource/blob/403604/bfae6c483051f6e8320e4ce875b95b3c/alexa-35-sup-6-0-0-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "loud",
  "n": "Loud, distorted headphones after a restart",
  "who": "maker",
  "now": "open",
  "ver": "SUP 6.0.0",
  "what": "This happens in rare cases on the jack of the MVF-2.",
  "fix": "Unplug the MVF-2 and connect it again.",
  "src": [
   [
    "ARRI, release notes SUP 6.0.0",
    "https://www.arri.com/resource/blob/403604/bfae6c483051f6e8320e4ce875b95b3c/alexa-35-sup-6-0-0-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "sync",
  "n": "SDI drops when genlock is unstable",
  "who": "maker",
  "now": "open",
  "ver": "SUP 6.0.0",
  "what": "A break in the signal at the sync input can disturb the SDI output.",
  "fix": "Keep the reference signal stable.",
  "src": [
   [
    "ARRI, release notes SUP 6.0.0",
    "https://www.arri.com/resource/blob/403604/bfae6c483051f6e8320e4ce875b95b3c/alexa-35-sup-6-0-0-release-notes-data.pdf"
   ]
  ]
 },
 {
  "id": "upm",
  "n": "Camera hangs on a pixel mask export",
  "who": "maker",
  "now": "open",
  "ver": "SUP 6.0.0",
  "what": "This happens when the USB stick already has a file with the same name.",
  "fix": "Restart the camera, then delete or rename the old file.",
  "src": [
   [
    "ARRI, release notes SUP 6.0.0",
    "https://www.arri.com/resource/blob/403604/bfae6c483051f6e8320e4ce875b95b3c/alexa-35-sup-6-0-0-release-notes-data.pdf"
   ]
  ]
 }
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({
 "checked": "25 Dec 2026",
 "items": [
  {
   "id": "mixpad",
   "n": "MixRack stops responding after MixPad",
   "who": "maker",
   "now": "fixed",
   "ver": "Before V2.02",
   "what": "This could happen after MixPad or OneMix connected. Only a restart of the MixRack helped.",
   "fix": "Update to V2.02 or later.",
   "src": [
    [
     "Allen & Heath, dLive release notes 2.02, Oct 2024",
     "https://www.allen-heath.com/content/uploads/2024/10/dLive-Release-Notes-V2.02.pdf"
    ]
   ]
  },
  {
   "id": "low",
   "n": "Low output after a delay",
   "who": "maker",
   "now": "fixed",
   "ver": "Before V2.01",
   "what": "Some MixRacks lowered the sound of mixes taken after the delay, and of PAFL. A reply on the maker's forum confirms that this is the \"low output\" problem that users reported.",
   "fix": "Update to V2.01 or later.",
   "src": [
    [
     "Allen & Heath, dLive release notes 2.02, Oct 2024",
     "https://www.allen-heath.com/content/uploads/2024/10/dLive-Release-Notes-V2.02.pdf"
    ],
    [
     "Allen & Heath forum, V2.01 thread, Aug 2024",
     "https://forums.allen-heath.com/t/dlive-fw-v2-01-released/15554"
    ]
   ]
  },
  {
   "id": "scene",
   "n": "Scene Update damages a scene",
   "who": "maker",
   "now": "fixed",
   "ver": "Before V2.01",
   "what": "This happened with a specific mixer configuration.",
   "fix": "Update to V2.01 or later.",
   "src": [
    [
     "Allen & Heath, dLive release notes 2.02, Oct 2024",
     "https://www.allen-heath.com/content/uploads/2024/10/dLive-Release-Notes-V2.02.pdf"
    ]
   ]
  },
  {
   "id": "first",
   "n": "No connection after the step to V2",
   "who": "maker",
   "now": "open",
   "ver": "Update from V1.9A or lower to V2.00 or higher",
   "what": "The surface may fail to connect to the MixRack.",
   "fix": "Turn the MixRack and the surface off and on again.",
   "src": [
    [
     "Allen & Heath, dLive release notes 2.02, Oct 2024",
     "https://www.allen-heath.com/content/uploads/2024/10/dLive-Release-Notes-V2.02.pdf"
    ]
   ]
  },
  {
   "id": "touch",
   "n": "Two touchscreens at once",
   "who": "maker",
   "now": "open",
   "ver": "Known issue in V2.02",
   "what": "Touching both screens at the same time can make some menus work wrongly.",
   "src": [
    [
     "Allen & Heath, dLive release notes 2.02, Oct 2024",
     "https://www.allen-heath.com/content/uploads/2024/10/dLive-Release-Notes-V2.02.pdf"
    ]
   ]
  },
  {
   "id": "pafl",
   "n": "PAFL delay is reset",
   "who": "maker",
   "now": "open",
   "ver": "Known issue in V2.02",
   "what": "This happens after a change of the Mixer Config.",
   "fix": "Set the delay again.",
   "src": [
    [
     "Allen & Heath, dLive release notes 2.02, Oct 2024",
     "https://www.allen-heath.com/content/uploads/2024/10/dLive-Release-Notes-V2.02.pdf"
    ]
   ]
  },
  {
   "id": "midi",
   "n": "Role filters ignored over MIDI",
   "who": "maker",
   "now": "open",
   "ver": "Known issue in V2.02",
   "what": "A Scene Recall message to the MixRack ignores the role filters when several surfaces are connected.",
   "src": [
    [
     "Allen & Heath, dLive release notes 2.02, Oct 2024",
     "https://www.allen-heath.com/content/uploads/2024/10/dLive-Release-Notes-V2.02.pdf"
    ]
   ]
  },
  {
   "id": "hub",
   "n": "Sockets 32, 64 and 96 silent on a DX-Hub",
   "who": "maker",
   "now": "fixed",
   "ver": "Before V1.99",
   "what": "These input sockets did not pass sound.",
   "fix": "Update to V1.99 or later.",
   "src": [
    [
     "Allen & Heath, dLive release notes 1.99, Dec 2023",
     "https://www.allen-heath.com/content/uploads/2023/12/dLive-Release-Notes-V1.99.pdf"
    ]
   ]
  },
  {
   "id": "flick",
   "n": "Screens flicker",
   "m": [
    "c3500"
   ],
   "who": "maker",
   "now": "fixed",
   "ver": "Before V1.99",
   "what": "Screens could flicker for a moment during use.",
   "fix": "Update to V1.99 or later.",
   "src": [
    [
     "Allen & Heath, dLive release notes 1.99, Dec 2023",
     "https://www.allen-heath.com/content/uploads/2023/12/dLive-Release-Notes-V1.99.pdf"
    ]
   ]
  },
  {
   "id": "fader",
   "n": "Neighboring faders show a wrong position",
   "who": "maker",
   "now": "fixed",
   "ver": "Before V1.98",
   "what": "This could happen with a fader at the very top, at +10 dB.",
   "fix": "Update to V1.98 or later.",
   "src": [
    [
     "Allen & Heath, dLive release notes 1.99, Dec 2023",
     "https://www.allen-heath.com/content/uploads/2023/12/dLive-Release-Notes-V1.99.pdf"
    ]
   ]
  }
 ]
});

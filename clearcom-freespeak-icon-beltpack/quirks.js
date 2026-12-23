/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "base2",
  "n": "Does not work with the FreeSpeak II Base II",
  "who": "maker",
  "now": "design",
  "ver": "Release 2025-03",
  "what": "Clear-Com says that this base station does not support the Icon beltpack.",
  "fix": "Clear-Com lists Eclipse HX, Arcadia and FSE-Base as tested systems.",
  "src": [
   [
    "Clear-Com, FreeSpeak release note 2025-03",
    "https://www.clearcom.com/downloadcenter/software-firmware/FreeSpeakII_1.9_Beltpack_v5.25.32.0/FreeSpeakII&Icon_ReleaseNote_PUB-00312C.pdf"
   ]
  ]
 },
 {
  "id": "lowbat",
  "n": "Loudspeaker can stop on a nearly empty battery",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in release 2025-03",
  "what": "Below 5% battery the loudspeaker can disconnect.",
  "fix": "Charge the battery before it gets that low.",
  "src": [
   [
    "Clear-Com, FreeSpeak release note 2025-03",
    "https://www.clearcom.com/downloadcenter/software-firmware/FreeSpeakII_1.9_Beltpack_v5.25.32.0/FreeSpeakII&Icon_ReleaseNote_PUB-00312C.pdf"
   ]
  ]
 },
 {
  "id": "reset",
  "n": "Trouble connecting after Reset to Default",
  "who": "maker",
  "now": "open",
  "ver": "Known issue in release 2025-03",
  "what": "The beltpack may not connect to its system by itself.",
  "fix": "Open the System Connect menu and choose the system.",
  "src": [
   [
    "Clear-Com, FreeSpeak release note 2025-03",
    "https://www.clearcom.com/downloadcenter/software-firmware/FreeSpeakII_1.9_Beltpack_v5.25.32.0/FreeSpeakII&Icon_ReleaseNote_PUB-00312C.pdf"
   ]
  ]
 },
 {
  "id": "loud",
  "n": "Sound broke up at high volume",
  "who": "maker",
  "now": "fixed",
  "ver": "Before release 2025-02 (1.24.93.0)",
  "what": "Clear-Com calls this a long-standing issue.",
  "fix": "Update the beltpack.",
  "src": [
   [
    "Clear-Com, FreeSpeak release note 2025-03",
    "https://www.clearcom.com/downloadcenter/software-firmware/FreeSpeakII_1.9_Beltpack_v5.25.32.0/FreeSpeakII&Icon_ReleaseNote_PUB-00312C.pdf"
   ]
  ]
 },
 {
  "id": "bt",
  "n": "Bluetooth headset slow to reconnect",
  "who": "maker",
  "now": "fixed",
  "ver": "Before release 2025-02 (1.24.93.0)",
  "what": "After you turned the beltpack off and on, it took 120 seconds.",
  "fix": "Update the beltpack.",
  "src": [
   [
    "Clear-Com, FreeSpeak release note 2025-03",
    "https://www.clearcom.com/downloadcenter/software-firmware/FreeSpeakII_1.9_Beltpack_v5.25.32.0/FreeSpeakII&Icon_ReleaseNote_PUB-00312C.pdf"
   ]
  ]
 },
 {
  "id": "leds",
  "n": "Key lights of the previous role stayed on",
  "who": "maker",
  "now": "fixed",
  "ver": "Before release 2025-02 (1.24.93.0)",
  "what": "After you changed roles, the lights still showed the state of the old role.",
  "fix": "Update the beltpack.",
  "src": [
   [
    "Clear-Com, FreeSpeak release note 2025-03",
    "https://www.clearcom.com/downloadcenter/software-firmware/FreeSpeakII_1.9_Beltpack_v5.25.32.0/FreeSpeakII&Icon_ReleaseNote_PUB-00312C.pdf"
   ]
  ]
 },
 {
  "id": "spk",
  "n": "Speaker key went back to the wrong headset",
  "who": "maker",
  "now": "fixed",
  "ver": "Before release 2025-02 (1.24.93.0)",
  "what": "It always went back to the wired headset, even if you came from a Bluetooth headset.",
  "fix": "Update the beltpack.",
  "src": [
   [
    "Clear-Com, FreeSpeak release note 2025-03",
    "https://www.clearcom.com/downloadcenter/software-firmware/FreeSpeakII_1.9_Beltpack_v5.25.32.0/FreeSpeakII&Icon_ReleaseNote_PUB-00312C.pdf"
   ]
  ]
 }
]});

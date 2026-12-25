/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "near",
  "n": "Beltpack is slow to log in, or does not",
  "who": "maker",
  "now": "open",
  "ver": "No firmware given",
  "what": "Clear-Com says that another Tempest base nearby probably uses a similar network number and lockout code. Every system leaves the factory with 00 and 255.",
  "fix": "Keep the network numbers at least 4 apart, and change the lockout code.",
  "src": [
   [
    "Clear-Com, Beltpacks won't register consistently",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158790544/Wireless+Tempest+Beltpacks+won+t+register+consistantly+with+paired+Base+Station"
   ]
  ]
 },
 {
  "id": "swap",
  "n": "Beltpack does not change to the other base",
  "who": "maker",
  "now": "open",
  "ver": "Tempest 2400",
  "what": "This happens when both bases have the same network number and lockout code. Their radio signals then disturb each other.",
  "fix": "Give one base another number and code, and pair the beltpacks again.",
  "src": [
   [
    "Clear-Com, Problems switching between base stations",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158750137/Wireless+Tempest+2400+beltpacks+having+problems+switching+between+base+stations"
   ]
  ]
 },
 {
  "id": "roam",
  "n": "Roaming cannot be switched on",
  "who": "maker",
  "now": "part",
  "ver": "After the update from 2.10 to 3.0, Tempest 2400",
  "what": "The beltpack shows no check mark at the roaming option.",
  "fix": "Do Clear Memory and Factory Default in the Tech Menu on all beltpacks and bases, set the numbers again and pair again.",
  "src": [
   [
    "Clear-Com, Issues after upgrade to version 3.00",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158782769/Wireless+Having+issues+with+Tempest+beltpack+operation+after+upgrade+to+version+3.00"
   ]
  ]
 },
 {
  "id": "ver",
  "n": "Beltpack does not pair",
  "who": "maker",
  "now": "design",
  "ver": "Mixed firmware",
  "what": "A beltpack and a base with different firmware may not pair. Clear-Com does not support mixed versions.",
  "fix": "Put the same version on all parts. Charge the beltpack first, because the update can fail on a low battery.",
  "src": [
   [
    "Clear-Com, Beltpack won't pair",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158747327/Wireless%3A++Tempest+2+Ch+beltpack+won%27t+pair+with+Tempest+base+station"
   ]
  ]
 },
 {
  "id": "band",
  "n": "\"Band err\" when pairing",
  "who": "maker",
  "now": "design",
  "ver": "Any firmware",
  "what": "The beltpack and the base work in different bands, for example 900 and 2400 MHz.",
  "src": [
   [
    "Clear-Com, Band err message",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158689438/Wireless+I+get+a+Band+err+message+when+pairing+my+tempest+beltpac"
   ]
  ]
 }
]});

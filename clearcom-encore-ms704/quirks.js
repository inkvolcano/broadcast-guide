/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "short",
  "n": "Red short light flashes",
  "who": "maker",
  "now": "design",
  "what": "Clear-Com says that a channel has a short circuit, or too many beltpacks and stations on one line.",
  "fix": "Unplug all XLR cables at the back. If the light stops, look for the bad cable, usually between pins 1 and 2. If it still flashes after a restart, the station needs service.",
  "src": [
   [
    "Clear-Com support, short light on MS-702 and MS-704",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/2598797317/Partyline+Short+LED+is+flashing+red+on+my+MS-702+MS-704"
   ]
  ]
 },
 {
  "id": "hum",
  "n": "Hum or buzz",
  "who": "maker",
  "now": "design",
  "ver": "Written for Encore main stations and power supplies",
  "what": "Clear-Com names nearby power lines or transformers as causes, or a broken ground resistor inside.",
  "fix": "Move the station or the cables. Then measure between the chassis and pin 1 of an intercom connector: it should be 10 ohms.",
  "src": [
   [
    "Clear-Com support, PL PRO and Encore troubleshooting",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158745547"
   ]
  ]
 },
 {
  "id": "calls",
  "n": "Call signals do not work",
  "who": "maker",
  "now": "design",
  "ver": "Written for Encore main stations and power supplies",
  "what": "Other equipment on the line can load it too much, or a channel is terminated in more than one place.",
  "fix": "Remove the extra equipment and terminate each channel at one point only.",
  "src": [
   [
    "Clear-Com support, PL PRO and Encore troubleshooting",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158745547"
   ]
  ]
 }
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "four",
  "n": "No more than four people can talk at once",
  "who": "maker",
  "now": "design",
  "ver": "DX100, DX200, DX210, DX300 and DX410",
  "what": "The fifth person hears \"system busy\" and has to wait. In dual mode the limit is three.",
  "src": [
   [
    "Clear-Com support, system busy on DX",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158754489/Wireless+I+get+a+system+busy+prompt+when+we+try+to+talk+from+a+beltpack+on+a+DX+beltpack."
   ]
  ]
 },
 {
  "id": "busy",
  "n": "\"System busy\" while nobody is talking",
  "who": "maker",
  "now": "design",
  "ver": "Page of April 2019, no model named",
  "what": "Clear-Com says that a crowded 2.4 GHz band can cause this. Another page also names reflections and being too far from the base.",
  "src": [
   [
    "Clear-Com support, system busy message",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158812017/Wireless+Why+do+we+occasionally+get+a+system+busy+message+on+headsets+when+no-one+is+actually+talking+at+the+time"
   ],
   [
    "Clear-Com support, system busy on DX",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158754489/Wireless+I+get+a+system+busy+prompt+when+we+try+to+talk+from+a+beltpack+on+a+DX+beltpack."
   ]
  ]
 },
 {
  "id": "primary",
  "n": "Primary/secondary switch does nothing",
  "who": "maker",
  "now": "open",
  "ver": "Page without a date",
  "what": "Clear-Com says that this switch does not work yet on the DX410. On other DX bases it helps against interference between two bases.",
  "src": [
   [
    "Clear-Com support, primary and secondary mode",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158847395/DX+Bases+Primary+and+Secondary+Mode"
   ]
  ]
 },
 {
  "id": "wifi",
  "n": "Shares its band with Wi-Fi",
  "who": "maker",
  "now": "design",
  "ver": "Page of April 2019",
  "what": "The radio jumps between channels. The EU base station also looks for occupied channels and avoids them.",
  "src": [
   [
    "Clear-Com support, DX410 and Wi-Fi",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158719023/Wireless%3A++How+does+DX410+work+in+the+crowded+2.4Ghz+WiFi+RF+sprecturm"
   ]
  ]
 }
]});

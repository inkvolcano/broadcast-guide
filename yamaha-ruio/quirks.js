/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "match",
  "n": "Rack and console firmware must match",
  "who": "maker",
  "now": "design",
  "what": "Yamaha warns that a combination it does not support can cause unexpected behavior.",
  "fix": "Check the compatibility list on the firmware page.",
  "src": [
   [
    "Yamaha, RUio1608SB-D firmware 2.00",
    "https://usa.yamaha.com/support/updates/ruio1608sb-d_firm.html"
   ],
   [
    "Yamaha, RUio0804-D firmware 2.00",
    "https://usa.yamaha.com/support/updates/ruio0804-d_firm.html"
   ],
   [
    "Yamaha, RUio16FLX-D firmware 2.00",
    "https://usa.yamaha.com/support/updates/ruio16flx-d_firm.html"
   ]
  ]
 },
 {
  "id": "remote",
  "n": "Update needs a recent R Remote",
  "who": "maker",
  "now": "design",
  "ver": "Firmware 2.00",
  "what": "The update works only with R Remote 7.0.0 or later. This also updates the Dante firmware.",
  "src": [
   [
    "Yamaha, RUio1608SB-D firmware 2.00",
    "https://usa.yamaha.com/support/updates/ruio1608sb-d_firm.html"
   ],
   [
    "Yamaha, RUio0804-D firmware 2.00",
    "https://usa.yamaha.com/support/updates/ruio0804-d_firm.html"
   ],
   [
    "Yamaha, RUio16FLX-D firmware 2.00",
    "https://usa.yamaha.com/support/updates/ruio16flx-d_firm.html"
   ]
  ]
 },
 {
  "id": "limit",
  "n": "Limit on the number of controllers",
  "who": "maker",
  "now": "design",
  "what": "Up to six devices can control one rack, counting DM3 consoles and computers with R Remote. On top of that come up to four RIVAGE PM, DM7 or DM5 consoles.",
  "src": [
   [
    "Yamaha, RUio1608SB-D firmware 2.00",
    "https://usa.yamaha.com/support/updates/ruio1608sb-d_firm.html"
   ],
   [
    "Yamaha, RUio0804-D firmware 2.00",
    "https://usa.yamaha.com/support/updates/ruio0804-d_firm.html"
   ],
   [
    "Yamaha, RUio16FLX-D firmware 2.00",
    "https://usa.yamaha.com/support/updates/ruio16flx-d_firm.html"
   ]
  ]
 },
 {
  "id": "label",
  "n": "Consoles find the rack by its Dante name",
  "who": "maker",
  "now": "design",
  "ver": "RIVAGE PM, DM7, DM5, CL and QL",
  "what": "The name must start with Y, three hexadecimal digits and a hyphen. The digits are the unit ID.",
  "fix": "Give every R series rack its own unit ID.",
  "src": [
   [
    "Yamaha, RUio1608SB-D firmware 2.00",
    "https://usa.yamaha.com/support/updates/ruio1608sb-d_firm.html"
   ],
   [
    "Yamaha, RUio0804-D firmware 2.00",
    "https://usa.yamaha.com/support/updates/ruio0804-d_firm.html"
   ],
   [
    "Yamaha, RUio16FLX-D firmware 2.00",
    "https://usa.yamaha.com/support/updates/ruio16flx-d_firm.html"
   ]
  ]
 },
 {
  "id": "latency",
  "n": "The slowest latency counts",
  "who": "maker",
  "now": "design",
  "what": "If sender and receiver have different latency settings in Dante Controller, the largest one is used.",
  "src": [
   [
    "Yamaha, RUio1608SB-D firmware 2.00",
    "https://usa.yamaha.com/support/updates/ruio1608sb-d_firm.html"
   ],
   [
    "Yamaha, RUio0804-D firmware 2.00",
    "https://usa.yamaha.com/support/updates/ruio0804-d_firm.html"
   ],
   [
    "Yamaha, RUio16FLX-D firmware 2.00",
    "https://usa.yamaha.com/support/updates/ruio16flx-d_firm.html"
   ]
  ]
 }
]});

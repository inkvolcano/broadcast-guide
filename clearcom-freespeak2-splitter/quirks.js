/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "power",
  "n": "Always needs its own power",
  "who": "maker",
  "now": "design",
  "ver": "Page of April 2019",
  "what": "Clear-Com says that the splitter must be powered locally. The base may not supply enough.",
  "fix": "Connect the power supply of the splitter and check that the cord is fully in. A loose cord made the antenna lights flash in one case.",
  "src": [
   [
    "Clear-Com support, splitter power",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158813809"
   ],
   [
    "Clear-Com support, flashing antenna status lights",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158719044/Wireless+Freespeak+II+Base+has+Flashing+Antenna+Status+LEDs+-+Antennas+not+working"
   ]
  ]
 },
 {
  "id": "length",
  "n": "Two different cable limits for powered antennas",
  "who": "maker",
  "now": "design",
  "ver": "Pages of Clear-Com support",
  "what": "A page updated in December 2025 gives 100 m between splitter and antenna. Another page, without a date, gives 250 m.",
  "fix": "Power the antennas locally, as Clear-Com recommends.",
  "src": [
   [
    "Clear-Com support, maximum cable length",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158720284"
   ],
   [
    "Clear-Com support, flashing yellow antenna lights",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158724263/Wireless+Freespeak+II+Base+has+Flashing+Yellow+Antenna+LEDs+-+Antennas+not+working"
   ]
  ]
 },
 {
  "id": "fiber",
  "n": "Fiber counts as 200 m extra",
  "who": "maker",
  "now": "design",
  "ver": "Page updated October 2020",
  "what": "The change from fiber to CAT5 delays the sync signal.",
  "fix": "Add 200 m once to the total cable length when you set the compensation.",
  "src": [
   [
    "Clear-Com support, cable length compensation",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158786807/Wireless+How+to+calculate+the+antenna+cable+length+compensation+value+when+using+FSII-SPL+splitter"
   ]
  ]
 }
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "wait",
  "n": "Wait 15 minutes between two updates",
  "who": "maker",
  "now": "design",
  "what": "A second update or downgrade within 15 minutes can leave the unit at \"Starting Software...\".",
  "fix": "If it hangs there, restart the Core from Kairos Creator.",
  "src": [
   [
    "Panasonic, KAIROS FAQ",
    "https://eww.pass.panasonic.co.jp/pav-ks/support/content/open/EN/faq_e.html"
   ]
  ]
 },
 {
  "id": "ps",
  "n": "Power supply numbers do not match AC1 and AC2",
  "m": [
   "c200",
   "c1000",
   "c2000"
  ],
  "who": "maker",
  "now": "design",
  "ver": "FAQ of February 2024",
  "what": "AC1 is PS2 and AC2 is PS1 on the AT-KC200, AT-KC1000 and AT-KC2000.",
  "fix": "Keep this in mind when a warning names PS1 or PS2.",
  "src": [
   [
    "Panasonic, KAIROS FAQ",
    "https://eww.pass.panasonic.co.jp/pav-ks/support/content/open/EN/faq_e.html"
   ]
  ]
 },
 {
  "id": "fan",
  "n": "A stopped fan gives only a warning",
  "m": [
   "c200",
   "c2000"
  ],
  "who": "maker",
  "now": "design",
  "ver": "FAQ of July 2024",
  "what": "A fan that stops is shown as a warning, not as a fatal error.",
  "fix": "Read the warning messages.",
  "src": [
   [
    "Panasonic, KAIROS FAQ",
    "https://eww.pass.panasonic.co.jp/pav-ks/support/content/open/EN/faq_e.html"
   ]
  ]
 },
 {
  "id": "sdi",
  "n": "No more than 4 SDI terminals with ST 2110",
  "m": [
   "c100"
  ],
  "who": "maker",
  "now": "design",
  "ver": "FAQ of December 2021",
  "what": "With SDI and ST 2110 together, only 4 of the 8 SDI terminals can be used.",
  "src": [
   [
    "Panasonic, KAIROS FAQ",
    "https://eww.pass.panasonic.co.jp/pav-ks/support/content/open/EN/faq_e.html"
   ]
  ]
 },
 {
  "id": "odd",
  "n": "Odd delay swaps the fields",
  "who": "maker",
  "now": "design",
  "ver": "FAQ of December 2021",
  "what": "An odd delay value on interlaced video turns the field order around.",
  "fix": "Use an even value.",
  "src": [
   [
    "Panasonic, KAIROS FAQ",
    "https://eww.pass.panasonic.co.jp/pav-ks/support/content/open/EN/faq_e.html"
   ]
  ]
 },
 {
  "id": "delay",
  "n": "Delay is counted differently on X1 and S2 units",
  "m": [
   "c200",
   "c2000"
  ],
  "who": "maker",
  "now": "design",
  "ver": "FAQ of September 2026",
  "what": "The AT-KC200X1 and AT-KC2000X1/S2 count delay in frames. The AT-KC200/L1 and AT-KC2000/S1 count in fields. The same number can give about twice the delay.",
  "fix": "Check the delay settings when you move a setup.",
  "src": [
   [
    "Panasonic, KAIROS FAQ",
    "https://eww.pass.panasonic.co.jp/pav-ks/support/content/open/EN/faq_e.html"
   ]
  ]
 },
 {
  "id": "ptp",
  "n": "PTP is slow to start",
  "m": [
   "c200",
   "c2000"
  ],
  "who": "maker",
  "now": "design",
  "ver": "FAQ of September 2026",
  "what": "On the AT-KC200X1 and AT-KC2000X1/S2, spanning tree on the network switch can hold up PTP.",
  "fix": "Set the switch port as an Edge Port.",
  "src": [
   [
    "Panasonic, KAIROS FAQ",
    "https://eww.pass.panasonic.co.jp/pav-ks/support/content/open/EN/faq_e.html"
   ]
  ]
 },
 {
  "id": "mixed",
  "n": "Mixed picture sizes not guaranteed",
  "m": [
   "c200",
   "c2000"
  ],
  "who": "maker",
  "now": "design",
  "ver": "KAIROS 1.6.1",
  "what": "With the AT-KC20M1 SDI board, Panasonic does not guarantee inputs and outputs of different resolutions together.",
  "src": [
   [
    "Panasonic, KAIROS FAQ",
    "https://eww.pass.panasonic.co.jp/pav-ks/support/content/open/EN/faq_e.html"
   ]
  ]
 },
 {
  "id": "hdmi",
  "n": "Slow 4K picture on HDMI",
  "who": "maker",
  "now": "design",
  "ver": "FAQ of November 2025",
  "what": "A 4K picture can take tens of seconds to appear.",
  "fix": "Wait about a minute.",
  "src": [
   [
    "Panasonic, KAIROS FAQ",
    "https://eww.pass.panasonic.co.jp/pav-ks/support/content/open/EN/faq_e.html"
   ]
  ]
 },
 {
  "id": "edid",
  "n": "\"Invalid EDID\" just after start",
  "who": "maker",
  "now": "design",
  "ver": "FAQ of November 2025",
  "what": "The Core may fail to read the screen data and then gives no picture on HDMI.",
  "fix": "Plug the cable in again, then turn the HDMI output off and on.",
  "src": [
   [
    "Panasonic, KAIROS FAQ",
    "https://eww.pass.panasonic.co.jp/pav-ks/support/content/open/EN/faq_e.html"
   ]
  ]
 },
 {
  "id": "clip",
  "n": "Clips can drop frames",
  "who": "maker",
  "now": "design",
  "ver": "FAQ of September 2021",
  "what": "It depends on the codec, the resolution and the processor of the Core. Compressed files on two players can also disturb NDI outputs.",
  "fix": "Test your files before the show.",
  "src": [
   [
    "Panasonic, KAIROS FAQ",
    "https://eww.pass.panasonic.co.jp/pav-ks/support/content/open/EN/faq_e.html"
   ]
  ]
 },
 {
  "id": "ptpdown",
  "n": "PTP settings can change after a downgrade",
  "who": "maker",
  "now": "design",
  "ver": "FAQ of July 2024",
  "what": "Depending on the version, a downgrade can put back other PTP settings.",
  "fix": "Check them after a downgrade.",
  "src": [
   [
    "Panasonic, KAIROS FAQ",
    "https://eww.pass.panasonic.co.jp/pav-ks/support/content/open/EN/faq_e.html"
   ]
  ]
 },
 {
  "id": "zone",
  "n": "Time zone changes by itself",
  "who": "maker",
  "now": "design",
  "ver": "FAQ of July 2024",
  "what": "\"US/East-Indiana\" becomes \"America/Adak\" after a restart.",
  "fix": "Use \"America/Indiana/Indianapolis\".",
  "src": [
   [
    "Panasonic, KAIROS FAQ",
    "https://eww.pass.panasonic.co.jp/pav-ks/support/content/open/EN/faq_e.html"
   ]
  ]
 }
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "leap",
  "n": "Clock runs one second ahead",
  "who": "maker",
  "now": "fixed",
  "ver": "Older firmware, with a Trimble Acutime GG antenna",
  "what": "The antenna read the notice of a coming leap second as if it had already happened.",
  "fix": "Contact Evertz to update the clock to 2.7 B 5 and the antenna to 1.9.",
  "src": [
   [
    "Evertz, 5601MSC firmware advisory",
    "https://evertz.com/resources/5601MSC%20Firmware%20Advisory.pdf"
   ]
  ]
 },
 {
  "id": "week",
  "n": "GPS week number rollover",
  "who": "maker",
  "now": "fixed",
  "ver": "Before 2.9 build 4",
  "what": "Later firmware corrects the date until 2035.",
  "fix": "Update to 2.9 build 4 or later, and keep the antenna firmware up to date.",
  "src": [
   [
    "Evertz, master clock advisory",
    "https://cn.evertz.com/resources/MSC%20GPSD%20Bug%20Advisory.pdf"
   ]
  ]
 }
]});

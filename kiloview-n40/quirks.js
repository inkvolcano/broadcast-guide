/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "cve",
  "n": "Access without a login token",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 2.02.0227 (19 Jul 2023)",
  "what": "Two security holes in the API, CVE-2024-2161 and CVE-2024-2162.",
  "fix": "Update to firmware 2.02.0227 (19 Jul 2023) or later.",
  "src": [
   [
    "Kiloview, N40 firmware page",
    "https://www.kiloview.com/en/support/download/n40"
   ]
  ]
 },
 {
  "id": "stut",
  "n": "4K multicast stutters",
  "who": "maker",
  "now": "fixed",
  "ver": "Before firmware 2.02.0229 (15 Jan 2024)",
  "what": "",
  "fix": "Update to firmware 2.02.0229 (15 Jan 2024) or later.",
  "src": [
   [
    "Kiloview, N40 firmware page",
    "https://www.kiloview.com/en/support/download/n40"
   ]
  ]
 },
 {
  "id": "link",
  "n": "Old KiloLink servers no longer work",
  "who": "maker",
  "now": "design",
  "ver": "From firmware 2.02.0246 (21 Jun 2024)",
  "what": "KiloLink Server Free and KiloLink Server Bonding in old versions cannot connect any more.",
  "fix": "Use the new KiloLink Server Pro.",
  "src": [
   [
    "Kiloview, N40 firmware page",
    "https://www.kiloview.com/en/support/download/n40"
   ]
  ]
 }
]});

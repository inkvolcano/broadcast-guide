/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'25 Dec 2026',items:[
 {
  "id": "nd",
  "n": "Correction wrong with variable ND filters",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 26.10.2",
  "what": "Cyanview corrected what happens when you adjust the filter.",
  "fix": "Update to version 26.10.2 or later.",
  "src": [
   [
    "Cyanview, release notes",
    "https://support-next.cyanview.com/docs/releases/release-notes"
   ]
  ]
 },
 {
  "id": "pana",
  "n": "Panasonic PTZ control restarts",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 26.10.2",
  "what": "The driver restarted after a preset was saved.",
  "fix": "Update to version 26.10.2 or later.",
  "src": [
   [
    "Cyanview, release notes",
    "https://support-next.cyanview.com/docs/releases/release-notes"
   ]
  ]
 },
 {
  "id": "bmd",
  "n": "No connection with newer Blackmagic cameras",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 26.6.2",
  "what": "This was over IP. The connection status of the ATEM was corrected too.",
  "fix": "Update to version 26.6.2 or later.",
  "src": [
   [
    "Cyanview, release notes",
    "https://support-next.cyanview.com/docs/releases/release-notes"
   ]
  ]
 },
 {
  "id": "sec",
  "n": "Security holes in the dashboard",
  "who": "maker",
  "now": "fixed",
  "ver": "Before version 26.11.1rc4 (experimental)",
  "what": "The dashboard on port 5000 allowed command injection and cross-site scripting.",
  "fix": "Update to version 26.11.1rc4 (experimental) or later.",
  "src": [
   [
    "Cyanview, release notes",
    "https://support-next.cyanview.com/docs/releases/release-notes"
   ]
  ]
 }
]});

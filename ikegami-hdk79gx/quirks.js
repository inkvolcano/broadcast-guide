/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "plug",
  "n": "Remote control plug is hard to find",
  "who": "single",
  "now": "open",
  "what": "Cyanview, which makes remote camera control, says that the 8-pin plug for the RS-422 port is expensive and difficult to source.",
  "fix": "Cyanview says to ask Ikegami for the plug, type PRC05-PB8M.",
  "src": [
   [
    "Cyanview, Ikegami ICPP integration page",
    "https://support-next.cyanview.com/docs/camera-integrations/ikegami/icpp"
   ]
  ]
 },
 {
  "id": "command",
  "n": "Check COMMAND MODE after a firmware update",
  "who": "single",
  "now": "open",
  "what": "For Cyanview remote control, COMMAND MODE in the Engineering Menu must be U4(38400). Cyanview says to check it again after each firmware update.",
  "fix": "Set it back to U4(38400) if it has changed.",
  "src": [
   [
    "Cyanview, Ikegami ICPP integration page",
    "https://support-next.cyanview.com/docs/camera-integrations/ikegami/icpp"
   ]
  ]
 }
]});

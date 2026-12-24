/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({
 "checked": "23 Dec 2026",
 "items": [
  {
   "id": "sd",
   "n": "Can hang while playing from SD",
   "who": "maker",
   "now": "fixed",
   "ver": "Before firmware 3.30",
   "what": "Yamaha lists this for all three devices.",
   "fix": "Update to firmware 3.30 or later.",
   "src": [
    [
     "Yamaha, MTX and MRX firmware V3.30",
     "https://usa.yamaha.com/support/updates/mtx_mrx_edit_v330_firm_v330.html"
    ]
   ]
  },
  {
   "id": "recall",
   "n": "Presets cannot be recalled",
   "who": "maker",
   "now": "fixed",
   "ver": "Before firmware 3.30",
   "what": "It was rare, with a Tio1608-D (V1.0.0) or a NEXO NXAMPmk2 on the same network.",
   "fix": "Update to firmware 3.30 or later.",
   "src": [
    [
     "Yamaha, MTX and MRX firmware V3.30",
     "https://usa.yamaha.com/support/updates/mtx_mrx_edit_v330_firm_v330.html"
    ]
   ]
  },
  {
   "id": "a42",
   "n": "Alert 42 keeps coming back",
   "who": "maker",
   "now": "fixed",
   "ver": "Before firmware 3.30",
   "what": "It showed after a restart of an R series box, and in large systems.",
   "fix": "Update to firmware 3.30 or later.",
   "src": [
    [
     "Yamaha, MTX and MRX firmware V3.30",
     "https://usa.yamaha.com/support/updates/mtx_mrx_edit_v330_firm_v330.html"
    ]
   ]
  },
  {
   "id": "eee",
   "n": "Dante trouble with energy saving switches",
   "who": "maker",
   "now": "design",
   "ver": "All versions",
   "what": "Some network switches do not handle Energy Efficient Ethernet well.",
   "fix": "Turn EEE off, or use a switch without it.",
   "src": [
    [
     "Yamaha, MTX and MRX firmware V3.30",
     "https://usa.yamaha.com/support/updates/mtx_mrx_edit_v330_firm_v330.html"
    ]
   ]
  },
  {
   "id": "dist",
   "n": "Distorted sound after a Dante update",
   "m": [
    "mtx5",
    "mrx7"
   ],
   "who": "maker",
   "now": "open",
   "ver": "Dante firmware before 3.8.0.24, latency under 1 ms",
   "what": "This can happen on devices with Dante when you update that firmware.",
   "fix": "Initialize the device, or change the latency once and reset.",
   "src": [
    [
     "Yamaha, MTX and MRX firmware V3.30",
     "https://usa.yamaha.com/support/updates/mtx_mrx_edit_v330_firm_v330.html"
    ]
   ]
  }
 ]
});

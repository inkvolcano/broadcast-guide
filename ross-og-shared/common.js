/* Texts and rows that many Ross openGear cards share, for their DashBoard copies (used with ogdb.js). ONLY = shown where a real card gives its own number. */
const OGC={ONLY:'(only on a real card)',G:'#22d64a',R:'#ff2a1c',A:'#ff9a1a',
 perm:p=>`Edit Permission | sel Unlocked*, Locked | perm | Locks the settings against changes. | Unlocked: every setting can be changed; Locked: only this setting can still be changed | @${p}`,
 perms:p=>OGC.perm(p).replace('Permission','Permissions'),
 reset:p=>`Factory Defaults | btn Reset | reset | Puts every setting back at the factory value. | @${p}`,
 /* Hardware tab. hw = with the line about the rear module */
 hard:(p,hw,x='')=>`#hw Hardware @${p} Measured values of the card itself.
${hw?`HW Status | ro | hwst | Shows if the card and its rear module fit together. | OK: the rear module is supported; Incomp Rear Module: wrong rear module, or the card is in the wrong slot | @${p}\n`:''}Voltage (mV) | ro | only | Supply voltage. | @${p}
Current (mA) | ro | only | How much current the card uses. | @${p}
${x}CPU Headroom | ro | only | Processing power that is still free. | @${p}
RAM Available | ro | only | Working memory of the card. | @${p}`,
 up:p=>`Uptime (h) | ro | only | Hours since the last restart. | @${p}`,bank:p=>`Configuration Bank | ro | only | The manual only calls this a storage count. | @${p}`,
 prod:(p,n,x='')=>`#prod Product @${p} Tells which card this is.
Product | ro | product | The model of the card. | @${p}
Supplier | ro | supplier | The maker. | @${p}
Board Rev | ro | only | Version of the circuit board. | @${p}
${n||'Board S/N'} | ro | only | Serial number of the card. | @${p}
Software Rev | ro | only | Version of the software on the card. | @${p}
${x}`};

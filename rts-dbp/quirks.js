/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'update-chain',n:'Firmware update cuts power to beltpacks further down the chain',who:'single',now:'open',
 what:'CT Group, a company that works with these beltpacks, warns that a beltpack restarts during the update. Beltpacks connected after it then lose power, and that can damage them.',
 fix:'Do not chain beltpacks during an update. Connect and update them one by one.',
 src:[['CT Group knowledge base, September 2023','https://kb.ct-group.com/firmware-updating-rts-digital-beltpacks/']]},
{id:'false-failed',n:'Update tool says "Failed" although the update worked',who:'single',now:'open',
 what:'CT Group reports that the Firmware Upload Tool often does this.',
 fix:'Check the version in Dante Controller or IP Edit.',
 src:[['CT Group knowledge base, September 2023','https://kb.ct-group.com/firmware-updating-rts-digital-beltpacks/']]}
]});

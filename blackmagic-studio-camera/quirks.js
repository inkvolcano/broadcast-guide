/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'fan-runs',n:'Fan starts at power-on and never stops',m:['4kplus'],who:'several',now:'part',ver:'After updating to 8.0',
 what:'Two users had a camera whose fan ran all the time.',
 fix:'One of them had it solved by Blackmagic support with a firmware recovery.',
 src:[['Blackmagic Forum, 2023 to 2025','https://forum.blackmagicdesign.com/viewtopic.php?p=1123486']]},
{id:'iris-jumps',n:'Remote iris moves in jumps',m:['4kpro'],who:'single',now:'part',ver:'Camera firmware 8',
 what:'Closing the iris step by step made it jump or go up and down.',
 fix:'With firmware 7 it worked well, but that version misses later functions such as LUTs.',
 src:[['Blackmagic Forum','https://forum.blackmagicdesign.com/viewtopic.php?p=1083947']]}
]});

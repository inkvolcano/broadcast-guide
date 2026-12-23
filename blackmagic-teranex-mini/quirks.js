/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'psu',n:'Power supply fails',m:['hdmi-sdi','sdi-hdmi'],who:'several',now:'part',
 what:'About six users had units go dead or start ticking, both on mains and on power over Ethernet.',
 fix:'Users advise mains power instead of power over Ethernet, and room for air. One repaired units with three new capacitors.',
 src:[['Blackmagic Forum, 2019 to 2025','https://forum.blackmagicdesign.com/viewtopic.php?p=1058264']]},
{id:'lut-on',n:'Dark, wrong colours after touching the front',m:['sdi-hdmi'],who:'single',now:'part',
 what:'The picture looked distorted on a TV. A button on the front had switched on a LUT, a colour correction.',
 fix:'Switching the LUT off.',
 src:[['Blackmagic Forum, May 2021','https://forum.blackmagicdesign.com/viewtopic.php?p=760907']]}
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'no-downgrade',n:'No way back to older firmware',who:'maker',now:'design',ver:'Firmware 3.0.12',
 what:'JVC warns that you cannot go back to the previous firmware after you update to the latest version.',
 src:[['JVC firmware notes, 3.0.12','https://manuals.jvckenwood.com/download/files/B5A-4617-01.pdf']]},
{id:'old-presets',n:'Preset positions from older firmware cannot be restored',who:'maker',now:'design',ver:'Firmware 3.0.12',
 what:'A settings file exported from a camera with firmware older than 3.0.12 does not bring back the preset positions.',
 src:[['JVC firmware notes, 3.0.12','https://manuals.jvckenwood.com/download/files/B5A-4617-01.pdf']]},
{id:'tracking-setup',n:'Auto tracking may not work',who:'maker',now:'part',ver:'Firmware 3.0.12',
 what:'JVC writes that tracking may fail depending on where the left edge, the right edge and the tracking start position are set. The surroundings of the person can also be a cause.',
 fix:'Set the left edge, right edge and tracking start position first. Turn tracking on after that.',
 src:[['JVC firmware notes, 3.0.12','https://manuals.jvckenwood.com/download/files/B5A-4617-01.pdf']]}
]});

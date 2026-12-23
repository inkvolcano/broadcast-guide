/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'black-sun',n:'Black spot in the middle of very bright lights',m:['cc','ccpl'],who:'several',now:'open',ver:'Reported with firmware 1.1 (November 2012), again in September 2013',
 what:'Owners saw a black spot in the centre of the sun or another very bright point. One saw it on the camera screen and in the raw files. Another also saw it in ProRes and on an external recorder. No post in this thread confirms a fix.',
 src:[['Blackmagic Forum, 2012 and 2013','https://forum.blackmagicdesign.com/viewtopic.php?p=13978'],['Blackmagic Forum, July 2014','https://forum.blackmagicdesign.com/viewtopic.php?p=159822']]},
{id:'dark-line',n:'Horizontal line in very dark scenes',m:['cc','ccpl'],who:'several',now:'open',
 what:'Two owners described a horizontal line across the picture in low light at ISO 800 and 1600. One of them saw a different texture above and below the line.',
 src:[['Blackmagic Forum, July and October 2014','https://forum.blackmagicdesign.com/viewtopic.php?p=159822']]},
{id:'banding',n:'Vertical bands in dark parts of the picture',m:['pc','pcpl'],who:'several',now:'design',
 what:'Users described vertical bands and a fixed noise pattern, mostly in dark areas and at higher ISO settings. A Blackmagic employee replied in February 2014 that this is expected at ASA 800, or when you underexpose and brighten the picture later.',
 fix:'Expose properly at ISO 400, the native setting of the camera. Users in 2017 still gave the same advice.',
 src:[['Blackmagic Forum, 2014 to 2017','https://forum.blackmagicdesign.com/viewtopic.php?p=119359']]}
]});

/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'interlaced',n:'1080i output does not look interlaced',m:['hd'],who:'maker',now:'soon',ver:'April 2014',
 what:'Movement in 1080i50 stuttered as if it were 25 pictures a second. Blackmagic staff said they had found the fault and would fix it in an update.',
 src:[['Blackmagic Forum, April 2014','https://forum.blackmagicdesign.com/viewtopic.php?p=136262']]},
{id:'audio-dies',n:'External sound goes dead until a restart',m:['hd'],who:'single',now:'part',ver:'April 2014',
 what:'With line level on the external inputs the sound could stop completely. Blackmagic staff said the camera has no overload protection.',
 fix:'Restarting the camera brought the sound back.',
 src:[['Blackmagic Forum, April 2014','https://forum.blackmagicdesign.com/viewtopic.php?p=135950']]},
{id:'phantom',n:'No phantom power for some microphones',m:['hd'],who:'maker',now:'open',ver:'April 2014',
 what:'A Neumann KM184 got no power from the camera. Blackmagic staff wrote that they believed it was a bug.',
 src:[['Blackmagic Forum, April 2014','https://forum.blackmagicdesign.com/viewtopic.php?p=135950']]},
{id:'moire',n:'Moiré on fine patterns',m:['hd'],who:'single',now:'open',
 what:'One owner reports that some textures shimmer or show patterns, also in the recording.',
 src:[['Blackmagic Forum, April 2014','https://forum.blackmagicdesign.com/viewtopic.php?p=136262']]}
]});

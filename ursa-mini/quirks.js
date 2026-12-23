/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'magenta',n:'Magenta tint towards the edges',m:['u46'],who:'maker',now:'part',ver:'2016, before and after firmware 3.3',
 what:'Early cameras showed a magenta cast, best seen on an evenly lit white wall. Blackmagic staff wrote in July 2016 that many owners saw a clear improvement with firmware 3.3, and that version 4.0 would add tint control. One user still saw a little magenta after that.',
 src:[['Blackmagic Forum, 2016','https://forum.blackmagicdesign.com/viewtopic.php?p=289383']]},
{id:'burnt-lines',n:'Vertical lines and purple edges in the picture',m:['m46'],who:'several',now:'open',
 what:'About four users got lines in every recording, even with the lens cap on. Restarting or calibrating the sensor helped only for a while. A forum expert calls it a hardware fault that needs repair.',
 src:[['Blackmagic Forum, 2020 to 2025','https://forum.blackmagicdesign.com/viewtopic.php?p=605368']]},
{id:'g2-glitches',n:'Single bad frames and torn frames',m:['m46g2'],who:'several',now:'open',ver:'2019 to 2020, one user names 6.5.1',
 what:'About nine users list problems: torn frames in ProRes after some 20 minutes, coloured blocks in one frame when running on battery, and glitches at the end of off-speed clips. Blackmagic staff answered on the off-speed clips only.',
 src:[['Blackmagic Forum, 2019 to 2020','https://forum.blackmagicdesign.com/viewtopic.php?p=518539']]},
{id:'stops-seconds',n:'Recording stops after a few seconds',m:['m46g2'],who:'several',now:'part',
 what:'The record button shows an exclamation mark, the sign for dropped frames, and recording ends.',
 fix:'One user connected the drive straight to the USB port instead of through the Mini Recorder. That worked.',
 src:[['Blackmagic Forum, 2024','https://forum.blackmagicdesign.com/viewtopic.php?p=1016590']]},
{id:'converter-db25',n:'Tally and intercom through the fiber converter with other brands',m:['studio'],who:'several',now:'part',ver:'At launch in 2018, improved from 5.0.2',
 what:'The 25-pin connector did nothing with third-party equipment at first. Updates in 2018 switched on tally and part of the intercom.',
 fix:'Users report that tally needs a DC voltage on the right pins and that Return 1 must have a valid picture.',
 src:[['Blackmagic Forum, 2018 to 2021','https://forum.blackmagicdesign.com/viewtopic.php?p=416307']]},
{id:'12k-green',n:'Green vertical lines on the left of the picture',m:['12k'],who:'several',now:'part',ver:'2022',
 what:'Three users had strong green lines in their recordings now and then. The lines are in the footage, not only on the screen.',
 fix:'A later post says it was a firmware problem that has been solved, without naming the version.',
 src:[['Blackmagic Forum, 2022 to 2025','https://forum.blackmagicdesign.com/viewtopic.php?p=860585']]}
]});

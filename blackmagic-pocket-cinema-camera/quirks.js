/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'mount-play',n:'Lens mount feels loose',m:['4k'],who:'several',now:'part',
 what:'About seven users have play in the mount. Some lenses lose contact when the camera moves. Phone support first told a user that this was normal.',
 fix:'Support heavy lenses from below. One user bent the tabs that hold the lens.',
 src:[['Blackmagic Forum, 2018 to 2020','https://forum.blackmagicdesign.com/viewtopic.php?p=561859']]},
{id:'ssd-start',n:'USB drive is not seen at start',m:['4k'],who:'maker',now:'part',
 what:'A Samsung T5 or SanDisk drive may not appear when the camera starts, or the camera hangs. Blackmagic staff said in 2019 that an update fixed it, but users saw it again in 2024.',
 fix:'For one user in 2019 and one in 2024, another USB cable solved it.',
 src:[['Blackmagic Forum, 2019 to 2024','https://forum.blackmagicdesign.com/viewtopic.php?p=1083835']]},
{id:'6kpro-ssd',n:'USB drive drops out and recordings are lost',m:['6kpro'],who:'several',now:'part',ver:'Firmware 8.6',
 what:'Two users describe drives that are not found, dropped frames and a freeze at the end of a recording. One long take was saved for only 20 minutes. Older firmware did not help.',
 fix:'Forum advice is to record to CFast and to set the camera to stop when it drops frames.',
 src:[['Blackmagic Forum, December 2024','https://forum.blackmagicdesign.com/viewtopic.php?p=1105097']]},
{id:'6kpro-freeze',n:'Screen freezes while the picture carries on',m:['6kpro'],who:'several',now:'open',ver:'Reported on 8.1, 9.0 and 9.1',
 what:'In separate threads users report that the controls stop responding, one of them about 10 minutes after every start. In one case the fan had stopped and the camera was overheating.',
 src:[['Blackmagic Forum, 2024','https://forum.blackmagicdesign.com/viewtopic.php?p=1086417'],['Blackmagic Forum, 2023 to 2024','https://forum.blackmagicdesign.com/viewtopic.php?p=1036448']]},
{id:'battery',n:'Short battery life on the internal battery',m:['4k'],who:'several',now:'part',
 what:'An article gives about 35 to 40 minutes on one LP-E6 battery.',
 fix:'The article advises to carry many spare batteries.',
 src:[['4K Shooters, January 2019','https://4kshooters.net/2019/01/28/7-problems-with-the-bmpcc-4k-and-how-to-fix-them']]}
]});
